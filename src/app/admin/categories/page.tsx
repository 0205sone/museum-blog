// src/app/admin/categories/page.tsx
import Link from 'next/link';

type Category = {
  id: number;
  name: string;
};

export default async function AdminCategoryListPage() {
  // APIからカテゴリ一覧を取得
  const response = await fetch('http://localhost:3000/api/categories', {
    cache: 'no-store',
  });
  const categories: Category[] = await response.json();

  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>管理者ページ：カテゴリ一覧</h1>
        
        {/* 新規作成ページへのリンク */}
        <Link href="/admin/categories/new">
          <button style={{ padding: '10px 20px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            ＋ 新規作成
          </button>
        </Link>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {categories.map((category) => (
          <li key={category.id} style={{ borderBottom: '1px solid #eee', padding: '15px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* カテゴリ名 */}
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{category.name}</span>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              {/* 編集ボタン */}
              <Link href={`/admin/categories/${category.id}`}>
                <button style={{ padding: '5px 10px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  編集
                </button>
              </Link>

              {/* 削除ボタン（見た目だけ） */}
              <button style={{ padding: '5px 10px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '30px' }}>
        <Link href="/admin/posts" style={{ textDecoration: 'underline', color: 'blue' }}>
          ← 記事管理に戻る
        </Link>
      </div>
    </main>
  );
}