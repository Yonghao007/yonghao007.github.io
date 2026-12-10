import ProjectLinks from "../projects/ProjectLinks";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../components/pageshell";
import { projectsFor } from "../projects/localizedProjects";
import { copy, localPath, type Locale } from "../locale";

export default function ProjectDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const project = projectsFor(locale).find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <PageShell locale={locale} path={`/projects/${slug}`} title={project.title} intro={project.overview}>
      <div className="max-w-4xl">
        <Link
          href={localPath(locale, "/projects")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-500"
        >
          <span aria-hidden="true">←</span>
          {copy(locale, "Back to projects", "返回项目列表")}
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="border-t border-sky-100/80 pt-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
              {copy(locale, "Project Details", "项目详情")}
            </p>
            <ul className="mt-6 space-y-5 text-base leading-8 text-slate-600">
              {project.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="h-fit rounded-[1.75rem] border border-sky-200/70 bg-white/75 p-6 shadow-lg shadow-sky-100">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
              {copy(locale, "Technologies", "技术栈")}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-700"
                >
                  {highlight}
                </span>
              ))}
            </div>
            <ProjectLinks project={project} variant="buttons" locale={locale} />
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
