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
      {/* ヘッダー部分 */}
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px', 
        gap: '15px'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', flex: '1 1 auto' }}>管理者ページ：記事一覧</h1>
        
        {/* ボタンエリア：絶対に縮まないように設定 */}
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          <Link href="/admin/categories">
            <button style={{ padding: '10px 15px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              📁 カテゴリ管理へ
            </button>
          </Link>

          <Link href="/admin/posts/new">
            <button style={{ padding: '10px 15px', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              ＋ 記事を作成
            </button>
          </Link>
        </div>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ 
            borderBottom: '1px solid #eee', 
            padding: '15px 0', 
            display: 'flex', 
            flexWrap: 'wrap', // 狭いときは折り返す
            justifyContent: 'space-between', 
            alignItems: 'center',
            gap: '15px' // 上下の隙間
          }}>
            {/* タイトル側：ある程度の幅を確保しつつ、余白を埋める */}
            <div style={{ flex: '1 1 250px', marginRight: '10px' }}>
              <h3 style={{ margin: '0 0 5px 0', wordBreak: 'break-word' }}>{post.title}</h3>
              <small style={{ color: '#888' }}>ID: {post.id} | {new Date(post.createdAt).toLocaleDateString()}</small>
            </div>
            
            {/* ボタン側：絶対に縮まない設定を追加！ */}
            <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
              <Link href={`/admin/posts/${post.id}`}>
                {/* 文字が折り返さないように whiteSpace: 'nowrap' を追加 */}
                <button style={{ padding: '8px 15px', backgroundColor: '#4caf50', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  編集
                </button>
              </Link>
              <button style={{ padding: '8px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>
      
      <div style={{ marginTop: '30px' }}>
        <Link href="/" target="_blank" style={{ textDecoration: 'underline' }}>
          → 実際のサイトを確認する（別タブで開く）
        </Link>
      </div>
    </main>
  );
}