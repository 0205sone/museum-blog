// src/app/admin/categories/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Category = {
  id: number;
  name: string;
};

export default function AdminCategoryListPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  // ★編集中の状態を管理する変数
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');

  const fetchCategories = async () => {
    const res = await fetch('http://localhost:3000/api/categories');
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName) return;
    await fetch('http://localhost:3000/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newCategoryName }),
    });
    setNewCategoryName('');
    fetchCategories();
  };

  // ★編集モードを開始する
  const startEditing = (category: Category) => {
    setEditingId(category.id);
    setEditName(category.name);
  };

  // ★編集を保存する
  const saveEditing = async () => {
    if (!editName) return;
    await fetch('http://localhost:3000/api/categories', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editingId, name: editName }),
    });
    setEditingId(null);
    setEditName('');
    fetchCategories();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('本当に削除しますか？このカテゴリの記事設定も解除されます。')) return;
    await fetch('http://localhost:3000/api/categories', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchCategories();
  };

  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ 
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', 
        marginBottom: '30px', gap: '20px', borderBottom: '2px solid #eee', paddingBottom: '20px' 
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>管理者ページ：カテゴリ一覧</h1>
        
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '10px', flex: '1 1 300px' }}>
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="新しいカテゴリ名"
            style={{ flex: 1, padding: '8px' }}
            required
          />
          <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap' }}>
            ＋ 新規作成
          </button>
        </form>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {categories.map((category) => (
          <li key={category.id} style={{ 
            borderBottom: '1px solid #eee', padding: '15px 0', 
            display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '15px' 
          }}>
            
            {/* ★ここがポイント：編集中なら入力欄、そうじゃなければ文字を表示 */}
            {editingId === category.id ? (
              <input 
                type="text" 
                value={editName} 
                onChange={(e) => setEditName(e.target.value)}
                style={{ flex: '1', padding: '8px', fontSize: '1.1rem', marginRight: '10px' }}
              />
            ) : (
              <h3 style={{ margin: 0, flex: '1 1 auto' }}>{category.name}</h3>
            )}
            
            <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
              {editingId === category.id ? (
                // 編集中は「保存」と「キャンセル」を表示
                <>
                  <button onClick={saveEditing} style={{ padding: '8px 15px', backgroundColor: '#4caf50', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    保存
                  </button>
                  <button onClick={() => setEditingId(null)} style={{ padding: '8px 15px', backgroundColor: '#999', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    中止
                  </button>
                </>
              ) : (
                // 通常時は「編集」と「削除」を表示
                <>
                  <button onClick={() => startEditing(category)} style={{ padding: '8px 15px', backgroundColor: '#666', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    編集
                  </button>
                  <button onClick={() => handleDelete(category.id)} style={{ padding: '8px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    削除
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '30px' }}>
        <Link href="/admin/posts" style={{ textDecoration: 'underline' }}>
          ← 記事管理に戻る
        </Link>
      </div>
    </main>
  );
}