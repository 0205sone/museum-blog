// src/app/api/admin/posts/[id]/route.ts
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

// ■ 記事を更新する (PUT)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json(); // 変更したい内容を受け取る

    // データベースを更新する
    const updatedPost = await prisma.post.update({
      where: { id: Number(id) },
      data: {
        title: body.title,
        content: body.content,
        image: body.image,
        categoryId: body.categoryId ? Number(body.categoryId) : null,
      },
    });

    return NextResponse.json(updatedPost);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

// ■ 記事を削除する (DELETE)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // データベースから削除する
    const deletedPost = await prisma.post.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json(deletedPost);
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}