// src/app/api/admin/categories/route.ts
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // カテゴリを保存する（項目は name だけ！）
    const category = await prisma.category.create({
      data: {
        name: body.name,
      },
    });
    
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}