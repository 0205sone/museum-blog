// src/app/layout.tsx
import './globals.css';
export const metadata = {
  title: 'Next.js Blog',
  description: '冬休みの課題で作ったブログです',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}