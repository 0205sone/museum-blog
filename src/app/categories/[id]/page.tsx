// src/app/categories/[id]/page.tsx
import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
  categoryId?: number;
  category?: { id: number; name: string };
};

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const targetCategoryId = Number(id);

  // 全部の記事を取得
  const response = await fetch('http://localhost:3000/api/posts', { cache: 'no-store' });
  const allPosts: Post[] = await response.json();

  // ★ここで「このカテゴリIDの記事」だけに絞り込み（フィルター）します
  const filteredPosts = allPosts.filter((post) => post.categoryId === targetCategoryId);

  // カテゴリ名を取得（記事が1つでもあればそこから名前を借ります）
  const categoryName = filteredPosts.length > 0 && filteredPosts[0].category 
    ? filteredPosts[0].category.name 
    : "カテゴリ";

  return (
    <main style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>📂 カテゴリ：{categoryName}</h1>
      
      {filteredPosts.length === 0 ? (
        <p>このカテゴリの記事はまだありません。</p>
      ) : (
        <ul style={{ padding: 0, listStyle: 'none' }}>
          {filteredPosts.map((post) => (
            <li key={post.id} style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
              <Link href={`/posts/${post.id}`}>
                {post.image && (
                  <div style={{ marginBottom: '15px' }}>
                    <img src={post.image} alt={post.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />
                  </div>
                )}
                <h2>{post.title}</h2>
                <p style={{ color: '#666' }}>{post.content.substring(0, 50)}...</p>
                <small style={{ color: '#999' }}>{new Date(post.createdAt).toLocaleDateString()}</small>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: '50px', textAlign: 'center' }}>
        <Link href="/">
          <button style={{ background: '#333', color: '#fff', padding: '10px 20px', border: 'none', cursor: 'pointer' }}>
            ← トップページに戻る
          </button>
        </Link>
      </div>
    </main>
  );
}