import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yonghao Li",
  description: "Yonghao Li 的个人网站：软件开发、人工智能与数据库项目",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
