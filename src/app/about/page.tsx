// src/app/about/page.tsx
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>👤 制作者プロフィール / このサイトについて</h1>

      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h2>自己紹介</h2>
        <p>
          <strong>名前：</strong> 高専 太郎（自分の名前に書き換えてね！）<br />
          <strong>所属：</strong> 情報工学科 3年<br />
          <strong>使用技術：</strong> Next.js, TypeScript, Prisma, SQLite
        </p>
        <p>
          こんにちは！これは冬休みの課題で作成したブログシステムです。<br />
          記事の投稿・編集・削除機能や、カテゴリ管理機能を実装しました。
        </p>
      </div>

      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
        <h2>このサイトの機能</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✅ 記事の閲覧、投稿、編集、削除</li>
          <li>✅ カテゴリの追加、編集、削除</li>
          <li>✅ 管理者用ページの実装</li>
          <li>✅ データベース(SQLite)との連携</li>
        </ul>
      </div>

      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <Link href="/">
          <button style={{ padding: '10px 20px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            トップページに戻る
          </button>
        </Link>
      </div>
    </main>
  );
}