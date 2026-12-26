"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import NoteFigure from "../components/note-figure";
import Planet, { Orbits, projectPosition } from "../components/planet";
import { Icon, github, linkedin } from "../components/brand";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { copy, localPath, type Locale } from "../locale";
import { notesFor } from "../projects/notes";

const preference = "(prefers-reduced-motion: reduce)";
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(preference);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

const watchHistory = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
};
const readProject = () => new URLSearchParams(window.location.search).get("project");

export default function HomePage({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  const notes = notesFor(locale);
  const query = useSyncExternalStore(watchHistory, readProject, () => null);
  const [picked, setPicked] = useState<number>();
  const selected =
    picked ??
    Math.max(
      0,
      notes.findIndex((n) => n.key === query),
    );
  const [expanded, setExpanded] = useState(true);
  const reduceMotion = useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => true,
  );
  const [manualPause, setPause] = useState<boolean>();
  const paused = manualPause ?? reduceMotion;
  const current = notes[selected];
  const path = (slug: string) => localPath(locale, "/projects/" + slug);
  function select(index: number) {
    const location = new URL(window.location.href);
    if (index === 0) location.searchParams.delete("project");
    else location.searchParams.set("project", notes[index].key);
    window.history.replaceState(null, "", location);
    setPicked(index);
    setExpanded(true);
  }
  return (
    <>
      <main className={"scene-" + current.key}>
        <section
          className={paused ? "night space paused" : "night space"}
          aria-label={t("Featured projects", "精选项目")}
        >
          <div className="meteor" aria-hidden="true" />
          <Navbar locale={locale} path="/" selection={selected ? current.key : undefined} />
          <div className="universe wrap" id="content">
            <div className="identity">
              <div className="availability">
                {t("Open to software engineering roles", "正在寻找软件开发机会")}
              </div>
              <h1>{t("Yonghao Li", "李用昊")}</h1>
              <p className="role">{t("Software Engineer", "软件工程师")}</p>
              <p className="degree">
                {t("M.S. in Computer Science · Brown University", "布朗大学 · 计算机科学硕士")}
              </p>
              <div className="shortcuts">
                <Link href={localPath(locale, "/resume")}>
                  <Icon name="resume" />
                  {t("Résumé", "简历")}
                </Link>
                <a href={github}>
                  <Icon name="github" />
                  GitHub
                </a>
                <a href={linkedin}>
                  <Icon name="linkedin" />
                  LinkedIn
                </a>
              </div>
            </div>
            <div
              className="starfield"
              role="group"
              aria-label={t("Choose a featured project", "选择精选项目")}
            >
              <div className="aura" aria-hidden="true" />
              <Orbits />
              <Planet stopped={paused} />
              <Orbits front />
              <div className="sun" aria-hidden="true" />
              {notes.map((item, i) => (
                <button
                  key={item.key}
                  className={"sat sat-" + item.key}
                  style={projectPosition(item.key)}
                  onClick={() => select(i)}
                  aria-pressed={selected === i}
                  aria-controls="project-caption"
                >
                  <i aria-hidden="true" />
                  <span>{item.title}</span>
                </button>
              ))}
              <button
                aria-label={paused ? t("Play motion", "开启动画") : t("Pause motion", "暂停动画")}
                className="motion"
                onClick={() => setPause(!paused)}
              >
                <Icon name={paused ? "play" : "pause"} />
              </button>
            </div>
          </div>
          <div className="summary wrap" id="project-caption">
            <div className="mini-orbit" aria-hidden="true">
              <span className="orbit-index">
                {String(selected + 1).padStart(2, "0")} <span>/ 03</span>
              </span>
              <span className="progress">
                {notes.map((n, i) => (
                  <i key={n.key} className={i === selected ? "active" : ""} />
                ))}
              </span>
            </div>
            <div aria-atomic="true" aria-live="polite">
              <div key={current.key} className="caption">
                <h2>{current.title}</h2>
                <p>{current.line}</p>
              </div>
            </div>
            <Link href={path(current.slug)} className="pill outline">
              {t("View project", "查看项目")}
            </Link>
          </div>
        </section>
        <div className="sky-content" id="notes">
          <section className="wrap journal">
            <div className="section-heading">
              <h2>
                {t("Engineering", "工程")}
                <em>{t(" notes", "手记")}</em>
              </h2>
              <Link className="line-link" href={localPath(locale, "/projects")}>
                {t("All projects", "全部项目")}
              </Link>
            </div>
            <div className="journal-body">
              <NoteFigure note={current} />
              <div className="entries">
                {notes.map((note, i) => {
                  const isOpen = expanded && i === selected;
                  return (
                    <article key={note.key}>
                      <h3>
                        <button
                          aria-expanded={isOpen}
                          aria-controls={"answer-" + note.key}
                          onClick={() => (isOpen ? setExpanded(false) : select(i))}
                        >
                          <span>
                            <small>{note.title}</small>
                            {note.question}
                          </span>
                          <i aria-hidden="true" />
                        </button>
                      </h3>
                      <div id={"answer-" + note.key} hidden={!isOpen}>
                        <p>{note.answer}</p>
                        <Link className="line-link" href={path(note.slug)}>
                          {t("Explore the project", "查看项目详情")}
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
