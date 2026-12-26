import Link from "next/link";
import PageShell from "../components/pageshell";
import { projectsFor } from "../projects/localizedProjects";
import { notesFor } from "../projects/notes";
import { copy, localPath, type Locale } from "../locale";
import ProjectLinks from "../projects/ProjectLinks";

export default function ProjectsPage({ locale }: { locale: Locale }) {
  const notes = notesFor(locale);
  const all = projectsFor(locale);
  const featured = new Map(notes.map((n) => [n.slug, n]));
  const order = [
    ...featured.keys(),
    ...all.filter((p) => !featured.has(p.slug)).map((p) => p.slug),
  ];
  return (
    <PageShell
      locale={locale}
      path="/projects"
      title={copy(locale, "All projects", "全部项目")}
      intro={copy(
        locale,
        "Personal projects, coursework and collaborations.",
        "我自己做的小工具、课程项目，以及和团队一起完成的作品。",
      )}
    >
      <div className="archive">
        {order.map((slug) => {
          const project = all.find((p) => p.slug === slug);
          if (!project) return null;
          const note = featured.get(slug);
          return (
            <article key={slug}>
              <div>
                <small className="kicker">{note?.tech || project.tag}</small>
                <h2>
                  <Link href={localPath(locale, "/projects/" + slug)}>{project.title}</Link>
                </h2>
              </div>
              <div>
                <p>{project.desc}</p>
                <ProjectLinks project={project} locale={locale} />
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
