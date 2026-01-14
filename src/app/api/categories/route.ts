// src/app/api/categories/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET: 一覧取得
export async function GET() {
  const categories = await prisma.category.findMany();
  return NextResponse.json(categories);
}

// POST: 新規作成
export async function POST(request: Request) {
  const body = await request.json();
  const category = await prisma.category.create({
    data: { name: body.name },
  });
  return NextResponse.json(category);
}

// PUT: 編集・更新（★ここを追加しました！）
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const category = await prisma.category.update({
      where: { id: body.id },
      data: { name: body.name },
    });
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

// DELETE: 削除
export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    await prisma.category.delete({
      where: { id: body.id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}