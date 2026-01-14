// src/app/admin/posts/new/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NewPostPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [categoryId, setCategoryId] = useState(''); // 選んだカテゴリID
  const [categories, setCategories] = useState([]); // カテゴリ一覧のデータ
  const router = useRouter();

  // 画面が開いたらカテゴリ一覧を取ってくる
  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch('http://localhost:3000/api/categories');
      const data = await res.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch('http://localhost:3000/api/admin/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, image, categoryId }), // カテゴリIDも送る
    });

    router.push('/admin/posts');
    router.refresh();
  };

  return (
    <main style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>新規記事の作成</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>タイトル</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '8px' }} required />
        </div>

        {/* ★ カテゴリ選択エリアを追加 */}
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

        <div style={{ border: '1px solid #ddd', padding: '15px', background: '#f9f9f9' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>画像の設定</label>
          <input type="file" accept="image/*" onChange={handleImageChange} style={{ marginBottom: '10px' }} />
          <p style={{ textAlign: 'center', margin: '5px 0', color: '#999' }}>--- または ---</p>
          <input type="text" value={image} onChange={(e) => setImage(e.target.value)} style={{ width: '100%', padding: '8px' }} placeholder="https://..." />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>内容</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} style={{ width: '100%', height: '150px', padding: '8px' }} required />
        </div>

        <button type="submit" style={{ padding: '10px', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer' }}>投稿する</button>
      </form>
    </main>
  );
}