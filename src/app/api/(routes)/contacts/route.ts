import { NextRequest, NextResponse } from 'next/server'

import { sendMail } from '../../../../services/mail'
import connectMongoDB from '../../config/mongodb'
import Contact from '../../models/Contact'

export const POST = async (request: NextRequest) => {
  try {
    const { data, emailHTMLString } = await request.json()

    const contact = new Contact({
      email: data?.email,
      message: data?.message,
      privacyPolicyAccepted: data?.privacyPolicyAccepted
    })

    if (contact.validateSync()) {
      return NextResponse.json({ error: 'Invalid contact' }, { status: 400 })
    }

    // The email goes out whatever happens to the database's copy: Atlas pauses a
    // free cluster after 30 days without connections, and nothing answers there.
    const [email, copy] = await Promise.allSettled([
      sendMail(emailHTMLString, contact.email),
      connectMongoDB().then(() => contact.save())
    ])

    if (copy.status === 'rejected') {
      console.error('[contacts] The database has no copy:', copy.reason)
    }

    if (email.status === 'rejected') throw email.reason

    return NextResponse.json({ status: 200 })
  } catch (error) {
    console.error('[contacts] Error:', error)

    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
