import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yonghao Li · Software Engineer",
  description:
    "Projects and engineering notes by Yonghao Li, a software engineer working on web applications, AI and database systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>{children}</body>
    </html>
  );
}
