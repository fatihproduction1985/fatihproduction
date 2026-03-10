import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET all settings
export async function GET() {
  try {
    const settings = await db.siteSettings.findMany()
    
    // Convert to object format
    const settingsObj: Record<string, string> = {}
    for (const setting of settings) {
      settingsObj[setting.key] = setting.value
    }
    
    return NextResponse.json(settingsObj)
  } catch (error) {
    console.error('Get settings error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil pengaturan' },
      { status: 500 }
    )
  }
}

// UPDATE settings
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()

    // Update each setting
    for (const [key, value] of Object.entries(data)) {
      await db.siteSettings.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Update settings error:', error)
    return NextResponse.json(
      { error: 'Gagal mengupdate pengaturan' },
      { status: 500 }
    )
  }
}
