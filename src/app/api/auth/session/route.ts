import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.cookies.get('admin_session')?.value

    if (!sessionId) {
      return NextResponse.json({ authenticated: false })
    }

    const admin = await db.admin.findUnique({
      where: { id: sessionId },
      select: { id: true, email: true, name: true },
    })

    if (!admin) {
      return NextResponse.json({ authenticated: false })
    }

    return NextResponse.json({
      authenticated: true,
      admin,
    })
  } catch (error) {
    console.error('Session error:', error)
    return NextResponse.json({ authenticated: false })
  }
}
