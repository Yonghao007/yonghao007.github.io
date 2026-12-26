import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "李用昊 · 软件工程师",
  description: "李用昊的个人网站，记录我做过的 Web、AI 和数据库项目。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
