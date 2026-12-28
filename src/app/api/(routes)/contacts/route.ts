import { NextRequest, NextResponse } from 'next/server'

import { sendMail } from '../../../../services/mail'
import connectMongoDB from '../../config/mongodb'
import Contact from '../../models/Contact'

export const POST = async (request: NextRequest) => {
  try {
    const [body] = await Promise.all([request.json(), connectMongoDB()])

    const { data, emailHTMLString } = body

    await Contact.create({
      email: data.email,
      message: data.message,
      privacyPolicyAccepted: data.privacyPolicyAccepted
    })

    await sendMail(emailHTMLString, data.email)

    return NextResponse.json({ status: 200 })
  } catch (error) {
    console.error('[contacts] Error:', error)

    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
