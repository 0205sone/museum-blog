// src/app/admin/posts/[id]/page.tsx
'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [categoryId, setCategoryId] = useState(''); // ★カテゴリID用
  const [categories, setCategories] = useState([]); // ★カテゴリ一覧用
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. カテゴリ一覧を取得
        const catRes = await fetch('http://localhost:3000/api/categories');
        const catData = await catRes.json();
        setCategories(catData);

        // 2. 記事データを取得
        const postRes = await fetch(`http://localhost:3000/api/posts/${id}`);
        const postData = await postRes.json();
        
        setTitle(postData.title || '');
        setContent(postData.content || '');
        setImage(postData.image || '');
        // 保存されていたカテゴリIDをセット（なければ空文字）
        setCategoryId(postData.categoryId || ''); 
      } catch (e) {
        console.error("データの取得に失敗しました", e);
      }
    };
    fetchData();
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`http://localhost:3000/api/admin/posts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, image, categoryId }), // ★カテゴリIDも更新
    });
    router.push('/admin/posts');
    router.refresh();
  };

  const handleDelete = async () => {
    const isConfirmed = confirm('本当に削除しますか？');
    if (isConfirmed) {
      await fetch(`http://localhost:3000/api/admin/posts/${id}`, {
        method: 'DELETE',
      });
      router.push('/admin/posts');
      router.refresh();
    }
  };

  return (
    <main style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>記事の編集・削除</h1>
      
      <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>タイトル</label>
          <input
            type="text"
            value={title || ''}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>

        {/* ★ カテゴリ選択エリア */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>カテゴリ</label>
          <select 
            value={categoryId} 
            onChange={(e) => setCategoryId(e.target.value)}
            style={{ width: '100%', padding: '8px', background: 'white' }}
          >
            <option value="">選択してください</option>
            {categories.map((cat: any) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* 画像選択エリア */}
        <div style={{ border: '1px solid #ddd', padding: '15px', background: '#f9f9f9' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>画像の設定</label>
          
          <div style={{ marginBottom: '10px' }}>
            <span style={{ fontSize: '0.9rem' }}>📁 PC/スマホから選ぶ：</span><br/>
            <input type="file" accept="image/*" onChange={handleImageChange} style={{ marginTop: '5px' }} />
          </div>

          <p style={{ textAlign: 'center', margin: '5px 0', color: '#999' }}>--- または ---</p>

          <div style={{ marginBottom: '10px' }}>
            <span style={{ fontSize: '0.9rem' }}>🔗 ネットの画像を貼る：</span><br/>
            <input
              type="text"
              value={image || ''}
              onChange={(e) => setImage(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
              placeholder="https://..."
            />
          </div>

          {image && (
            <div style={{ marginTop: '10px', textAlign: 'center' }}>
              <p style={{ fontSize: '0.8rem', color: '#666' }}>現在の画像：</p>
              <img src={image} alt="プレビュー" style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'contain' }} />
            </div>
          )}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>内容</label>
          <textarea
            value={content || ''}
            onChange={(e) => setContent(e.target.value)}
            style={{ width: '100%', height: '150px', padding: '8px' }}
            required
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button type="submit" style={{ flex: 1, padding: '10px', backgroundColor: '#4caf50', color: 'white', border: 'none', cursor: 'pointer' }}>更新して保存</button>
          <button type="button" onClick={handleDelete} style={{ padding: '10px 20px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}>削除</button>
        </div>
      </form>
    </main>
  );
}