// src/app/admin/posts/page.tsx
import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
};

export default async function AdminPostListPage() {
  const response = await fetch('http://localhost:3000/api/posts', {
    cache: 'no-store',
  });
  const posts: Post[] = await response.json();

  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>管理者ページ：記事一覧</h1>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* ★ 追加：カテゴリ管理へのリンク */}
          <Link href="/admin/categories">
            <button style={{ padding: '10px 15px', backgroundColor: '#666', color: 'white', border: 'none', cursor: 'pointer' }}>
              📁 カテゴリ管理へ
            </button>
          </Link>

          {/* 新規作成ボタン */}
          <Link href="/admin/posts/new">
            <button style={{ padding: '10px 15px', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer' }}>
              ＋ 記事を作成
            </button>
          </Link>
        </div>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ borderBottom: '1px solid #eee', padding: '15px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>{post.title}</h3>
              <small style={{ color: '#888' }}>ID: {post.id} | {new Date(post.createdAt).toLocaleDateString()}</small>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link href={`/admin/posts/${post.id}`}>
                <button style={{ padding: '5px 10px', backgroundColor: '#4caf50', color: 'white', border: 'none', cursor: 'pointer' }}>
                  編集
                </button>
              </Link>
              <button style={{ padding: '5px 10px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}>
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>
      
      {/* サイト確認用リンク */}
      <div style={{ marginTop: '30px' }}>
        <Link href="/" target="_blank" style={{ textDecoration: 'underline' }}>
          → 実際のサイトを確認する（別タブで開く）
        </Link>
      </div>
    </main>
  );
}