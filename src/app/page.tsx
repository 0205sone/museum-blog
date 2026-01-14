// src/app/page.tsx
import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
  category?: { id: number; name: string }; // カテゴリ情報
};

export default async function Home() {
  const response = await fetch('http://localhost:3000/api/posts', { cache: 'no-store' });
  const posts: Post[] = await response.json();

  return (
    <main style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>🏛️ 美術館ブログ</h1>
      
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: '40px', position: 'relative' }}>
            
            {/* ★ ここが新機能：カテゴリのタグ（クリックできる！） */}
            {post.category && (
              <div style={{ marginBottom: '10px' }}>
                <Link href={`/categories/${post.category.id}`} style={{ 
                  display: 'inline-block', 
                  backgroundColor: '#333', 
                  color: 'white', 
                  padding: '4px 10px', 
                  fontSize: '0.8rem', 
                  textDecoration: 'none',
                  fontFamily: 'sans-serif'
                }}>
                  {post.category.name}
                </Link>
              </div>
            )}

            <Link href={`/posts/${post.id}`}>
              {post.image && (
                <div style={{ marginBottom: '15px' }}>
                  <img src={post.image} alt={post.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />
                </div>
              )}
              
              <h2>{post.title}</h2>
              <p>{post.content.substring(0, 50)}...</p>
              <small>{new Date(post.createdAt).toLocaleDateString()}</small>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}