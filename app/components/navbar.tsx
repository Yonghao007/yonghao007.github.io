"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { copy, localPath, type Locale } from "../locale";
import { Brand, Icon } from "./brand";

export default function Navbar({
  locale,
  path,
  selection,
}: {
  locale: Locale;
  path: string;
  selection?: string;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const other = locale === "en" ? "zh" : "en";
  const t = (en: string, zh: string) => copy(locale, en, zh);
  const alternate = localPath(other, path);
  const route = alternate === "/" ? "/" : alternate + "/";
  const entries = [
    ["/projects", t("Projects", "项目")],
    ["/experience", t("Experience", "工作经历")],
    ["/education", t("Education", "教育背景")],
    ["/about", t("About", "关于我")],
    ["#contact", t("Contact", "联系我")],
  ];
  return (
    <header
      className="top wrap"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <a href="#content" className="skip">
        {t("Skip to content", "跳到正文")}
      </a>
      <Brand locale={locale} />
      <a
        href={selection ? route + "?project=" + selection : route}
        hrefLang={other === "zh" ? "zh-CN" : "en"}
        lang={other === "zh" ? "zh-CN" : "en"}
        className="language"
      >
        <Icon name="globe" />
        {t("中文", "English")}
      </a>
      <button
        className="menu"
        ref={toggle}
        aria-controls="site-nav"
        aria-expanded={open}
        aria-label={open ? t("Close menu", "关闭菜单") : t("Open menu", "打开菜单")}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav
        className={open ? "nav-links is-open" : "nav-links"}
        id="site-nav"
        aria-label={t("Main navigation", "主导航")}
      >
        {entries.map(([url, name]) =>
          url[0] === "#" ? (
            <a href={url} key={url} onClick={() => setOpen(false)}>
              {name}
            </a>
          ) : (
            <Link
              href={localPath(locale, url)}
              key={url}
              aria-current={path === url ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ),
        )}
        {path !== "/" && (
          <Link className="menu-cv" href={localPath(locale, "/resume")}>
            {t("Résumé", "简历")}
          </Link>
        )}
      </nav>
    </header>
  );
}
