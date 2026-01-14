// src/app/admin/categories/[id]/page.tsx
'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';

export default function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [name, setName] = useState('');
  const router = useRouter();

  // 画面が開いたときに、今のカテゴリ名を取ってくる
  useEffect(() => {
    const fetchCategory = async () => {
      const response = await fetch(`http://localhost:3000/api/categories`);
      const categories = await response.json();
      // IDが一致するものを探す（簡易的な方法）
      const found = categories.find((c: any) => c.id === Number(id));
      if (found) {
        setName(found.name);
      }
    };
    fetchCategory();
  }, [id]);

  // 更新ボタンを押したとき
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`http://localhost:3000/api/admin/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    router.push('/admin/categories');
    router.refresh();
  };

  // 削除ボタンを押したとき
  const handleDelete = async () => {
    const isConfirmed = confirm('本当に削除しますか？');
    if (isConfirmed) {
      await fetch(`http://localhost:3000/api/admin/categories/${id}`, {
        method: 'DELETE',
      });
      router.push('/admin/categories');
      router.refresh();
    }
  };

  return (
    <main style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>カテゴリの編集・削除</h1>
      
      <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>カテゴリ名</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: '100%', padding: '8px', fontSize: '16px' }}
            required
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          {/* 更新ボタン */}
          <button
            type="submit"
            style={{ flex: 1, padding: '10px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            更新して保存
          </button>

          {/* 削除ボタン */}
          <button
            type="button"
            onClick={handleDelete}
            style={{ padding: '10px 20px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            削除
          </button>
        </div>
      </form>
    </main>
  );
}