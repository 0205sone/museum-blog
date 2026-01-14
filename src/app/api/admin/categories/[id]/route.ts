// src/app/api/admin/categories/[id]/route.ts
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

// ■ カテゴリを更新する (PUT)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const category = await prisma.category.update({
      where: { id: Number(id) },
      data: { name: body.name },
    });
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

// ■ カテゴリを削除する (DELETE)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const category = await prisma.category.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}