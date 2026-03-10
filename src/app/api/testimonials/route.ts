import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET all testimonials
export async function GET() {
  try {
    const testimonials = await db.testimonial.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(testimonials)
  } catch (error) {
    console.error('Get testimonials error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data testimoni' },
      { status: 500 }
    )
  }
}

// UPDATE testimonial
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data

    if (!id) {
      return NextResponse.json(
        { error: 'ID testimoni harus diisi' },
        { status: 400 }
      )
    }

    const testimonial = await db.testimonial.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(testimonial)
  } catch (error) {
    console.error('Update testimonial error:', error)
    return NextResponse.json(
      { error: 'Gagal mengupdate testimoni' },
      { status: 500 }
    )
  }
}

// CREATE testimonial
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const testimonial = await db.testimonial.create({
      data: {
        name: data.name,
        role: data.role,
        avatar: data.avatar,
        text: data.text,
        rating: data.rating || 5,
        order: data.order || 0,
        isActive: data.isActive ?? true,
      },
    })

    return NextResponse.json(testimonial)
  } catch (error) {
    console.error('Create testimonial error:', error)
    return NextResponse.json(
      { error: 'Gagal membuat testimoni baru' },
      { status: 500 }
    )
  }
}

// DELETE testimonial
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID testimoni harus diisi' },
        { status: 400 }
      )
    }

    await db.testimonial.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete testimonial error:', error)
    return NextResponse.json(
      { error: 'Gagal menghapus testimoni' },
      { status: 500 }
    )
  }
}
