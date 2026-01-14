// src/app/api/posts/[id]/route.ts
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

// URLの「[id]」の部分が params に入ってきます
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // 1. URLからIDを取り出す（Next.js 15/16のルールで await します）
  const { id } = await params;
  
  // 2. IDは文字なので、数字に変換する
  const postId = Number(id);

  // 3. データベースから1件だけ探す
  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  // もし見つからなかったら 404 エラーを返す
  if (!post) {
    return NextResponse.json({ error: 'Not Found' }, { status: 404 });
  }

  // 見つかったらデータを返す
  return NextResponse.json(post);
}