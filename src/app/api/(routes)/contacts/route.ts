import { NextRequest, NextResponse } from 'next/server'

import { sendMail } from '../../../../services/mail'

export const POST = async (request: NextRequest) => {
  try {
    const { data, emailHTMLString } = await request.json()

    if (!data?.email || !data.message || !data.privacyPolicyAccepted) {
      return NextResponse.json({ error: 'Invalid contact' }, { status: 400 })
    }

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
