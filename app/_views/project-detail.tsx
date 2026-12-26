import NoteFigure from "../components/note-figure";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../components/pageshell";
import Example from "../components/example";
import ProjectLinks from "../projects/ProjectLinks";
import { projectsFor } from "../projects/localizedProjects";
import { notesFor } from "../projects/notes";
import { copy, localPath, type Locale } from "../locale";

export default function ProjectDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  const project = projectsFor(locale).find((item) => item.slug === slug);
  if (!project) notFound();
  const note = notesFor(locale).find((item) => item.slug === slug);
  const index = localPath(locale, "/projects");
  return (
    <PageShell
      locale={locale}
      path={"/projects/" + slug}
      title={project.title}
      intro={note ? note.tech : project.tag}
      eyebrow={<Link href={index}>{t("All projects", "全部项目")}</Link>}
    >
      <div className={note ? "story scene-" + note.key : "story"}>
        <aside>
          {note && <NoteFigure note={note} />}
          <h2 className="kicker">{t("Tools & techniques", "技术与方法")}</h2>
          <p>{project.highlights.join(" · ")}</p>
          <ProjectLinks project={project} locale={locale} />
        </aside>
        <article className="reading">
          {note ? (
            <>
              <span className="kicker">{t("Engineering notes", "工程手记")}</span>
              <h2>{note.question}</h2>
              <p>{note.answer}</p>
              <p>{note.tradeoff}</p>
              <Example name={note.key} locale={locale} />
            </>
          ) : (
            <>
              <h2>{t("About the project", "项目介绍")}</h2>
              <p>{project.overview}</p>
            </>
          )}
          <h2>{t("What I built", "我的工作")}</h2>
          <ul>
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <Link className="line-link" href={index}>
            {t("Browse all projects", "浏览全部项目")}
          </Link>
        </article>
      </div>
    </PageShell>
  );
}
