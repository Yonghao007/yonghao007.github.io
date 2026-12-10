import ProjectLinks from "../projects/ProjectLinks";
import Link from "next/link";
import PageShell from "../components/pageshell";
import { projectsFor } from "../projects/localizedProjects";
import { copy, localPath, type Locale } from "../locale";

export default function ProjectsPage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} path="/projects"
      title={copy(locale, "Project Highlights", "项目作品")}
      intro={copy(locale, "What I've built across web development, AI, and software systems.", "我在 Web 开发、AI 和软件系统方面做过的项目。")}
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projectsFor(locale).map((project) => (
          <article
            key={project.title}
            className="rounded-[1.75rem] border border-sky-200/70 bg-white/75 p-6 shadow-lg shadow-sky-100 transition duration-300 hover:-translate-y-1 hover:border-sky-400/60"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
              {project.tag}
            </p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-slate-900">
              <Link
                href={localPath(locale, `/projects/${project.slug}`)}
                className="transition-colors hover:text-sky-600"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-600">{project.desc}</p>
            <ProjectLinks project={project} locale={locale} />
            <div className="mt-6 h-px w-full bg-gradient-to-r from-sky-400/60 to-transparent" />
          </article>
        ))}
      </div>
    </PageShell>
  );
}
