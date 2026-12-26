import Link from "next/link";
import { copy, localPath, type Locale } from "../locale";

export const email = "yonghaoli007@outlook.com";
export const phone = "+1 (720) 271-2922";
export const github = "https://github.com/Yonghao007";
export const linkedin = "https://www.linkedin.com/in/yonghaoli007";

export function Brand({ locale }: { locale: Locale }) {
  return (
    <Link
      className="brand"
      href={localPath(locale, "/")}
      aria-label={copy(locale, "Yonghao Li · Home", "李用昊 · 主页")}
    >
      <i aria-hidden="true" />
      YL
    </Link>
  );
}

const shapes = {
  resume: (
    <>
      <path d="M14 2.8H6a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h6" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.6" />
      <rect x="14" y="3" width="7" height="7" rx="1.6" />
      <rect x="3" y="14" width="7" height="7" rx="1.6" />
      <rect x="14" y="14" width="7" height="7" rx="1.6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
      <path d="M2.5 12h19" />
    </>
  ),
  menu: <path d="M2 8h20M2 16h20" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  pause: <path d="M8.5 5v14m7-14v14" strokeWidth="3" />,
  play: <path d="M6 4v16l13-8z" fill="currentColor" />,
  mail: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
      <path d="m3 6.5 8 6a1.7 1.7 0 0 0 2 0l8-6" />
    </>
  ),
  phone: (
    <path d="M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18.5 18.5 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3a1.5 1.5 0 0 0-1.2-1.5l-3.4-.8a1.5 1.5 0 0 0-1.4.4l-1.6 1.6a14.1 14.1 0 0 1-5.6-5.6L9.4 9a1.5 1.5 0 0 0 .4-1.4L9 4.2A1.5 1.5 0 0 0 7.5 3Z" />
  ),
  linkedin: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      stroke="none"
      d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM6.5 4.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 1 0 0-3.4ZM5 9.5h3V19H5zM10 9.5h2.88v1.3h.04a3.15 3.15 0 0 1 2.85-1.55c3.04 0 3.6 2 3.6 4.6V19h-3v-4.58c0-1.1-.02-2.53-1.55-2.53-1.56 0-1.8 1.2-1.8 2.45V19H10z"
    />
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.49v-1.71c-2.78.62-3.37-1.18-3.37-1.18-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.67.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.44-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.45 9.45 0 0 1 5.01 0c1.91-1.33 2.75-1.05 2.75-1.05.54 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.56 5.07.36.32.68.94.68 1.9v2.56c0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
    />
  ),
};
export function Icon({ name }: { name: keyof typeof shapes }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[name]}
    </svg>
  );
}
