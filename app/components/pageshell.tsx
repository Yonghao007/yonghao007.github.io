import type { ReactNode } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { type Locale } from "../locale";

export default function PageShell({
  locale,
  path,
  title,
  intro,
  children,
  eyebrow,
}: {
  locale: Locale;
  path: string;
  title: string;
  intro?: string;
  children: ReactNode;
  eyebrow?: ReactNode;
}) {
  return (
    <>
      <div className="night inner-heading">
        <Navbar locale={locale} path={path} />
        <div className="wrap banner" id="content">
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </div>
      </div>
      <main className="sky-content">
        <div className="wrap inside">{children}</div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
