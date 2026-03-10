import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET all products
export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(products)
  } catch (error) {
    console.error('Get products error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data produk' },
      { status: 500 }
    )
  }
}

// UPDATE product
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data

    if (!id) {
      return NextResponse.json(
        { error: 'ID produk harus diisi' },
        { status: 400 }
      )
    }

    const product = await db.product.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Update product error:', error)
    return NextResponse.json(
      { error: 'Gagal mengupdate produk' },
      { status: 500 }
    )
  }
}

// CREATE product
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const product = await db.product.create({
      data: {
        name: data.name,
        price: data.price,
        category: data.category,
        iconName: data.iconName || 'Package',
        bgColor: data.bgColor || '#f1f5f9',
        iconColor: data.iconColor || '#64748b',
        order: data.order || 0,
        isActive: data.isActive ?? true,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Create product error:', error)
    return NextResponse.json(
      { error: 'Gagal membuat produk baru' },
      { status: 500 }
    )
  }
}

// DELETE product
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID produk harus diisi' },
        { status: 400 }
      )
    }

    await db.product.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete product error:', error)
    return NextResponse.json(
      { error: 'Gagal menghapus produk' },
      { status: 500 }
    )
  }
}
