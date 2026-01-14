// src/app/posts/[id]/page.tsx
import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
};

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await fetch(`http://localhost:3000/api/posts/${id}`, { cache: 'no-store' });
  
  if (!response.ok) return <div>記事が見つかりませんでした</div>;
  const post: Post = await response.json();

  return (
    <main style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>{post.title}</h1>
      
      {/* ↓ ここを修正しました（謎の </small> を削除） */}
      <p style={{ color: '#999', marginBottom: '20px' }}>
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {/* 画像があるときだけドーンと表示 */}
      {post.image && (
        <div style={{ margin: '30px 0' }}>
          <img src={post.image} alt={post.title} style={{ width: '100%', height: 'auto', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} />
        </div>
      )}
      
      <div style={{ lineHeight: '2', fontSize: '1.1rem' }}>
        {post.content}
      </div>

      <div style={{ marginTop: '50px' }}>
        <Link href="/">← ギャラリーに戻る</Link>
      </div>
    </main>
  );
}