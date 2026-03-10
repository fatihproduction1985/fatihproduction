import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET all services
export async function GET() {
  try {
    const services = await db.service.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(services)
  } catch (error) {
    console.error('Get services error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data layanan' },
      { status: 500 }
    )
  }
}

// UPDATE service
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data

    if (!id) {
      return NextResponse.json(
        { error: 'ID layanan harus diisi' },
        { status: 400 }
      )
    }

    const service = await db.service.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error('Update service error:', error)
    return NextResponse.json(
      { error: 'Gagal mengupdate layanan' },
      { status: 500 }
    )
  }
}

// CREATE service
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const service = await db.service.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        iconName: data.iconName || 'FileText',
        colorFrom: data.colorFrom || '#2563eb',
        colorTo: data.colorTo || '#1d4ed8',
        order: data.order || 0,
        isActive: data.isActive ?? true,
      },
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error('Create service error:', error)
    return NextResponse.json(
      { error: 'Gagal membuat layanan baru' },
      { status: 500 }
    )
  }
}

// DELETE service
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID layanan harus diisi' },
        { status: 400 }
      )
    }

    await db.service.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete service error:', error)
    return NextResponse.json(
      { error: 'Gagal menghapus layanan' },
      { status: 500 }
    )
  }
}
