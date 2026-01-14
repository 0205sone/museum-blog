// src/app/api/admin/posts/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET: 記事一覧（カテゴリ情報も含めて取得する！）
export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: { category: true }, // ★ これでカテゴリの名前も取れるようになる
  });
  return NextResponse.json(posts);
}

// POST: 新規作成（カテゴリIDも保存する！）
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const post = await prisma.post.create({
      data: {
        title: body.title,
        content: body.content,
        image: body.image,
        categoryId: body.categoryId ? Number(body.categoryId) : null, // ★追加
      },
    });
    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}