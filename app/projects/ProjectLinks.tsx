import { copy, type Locale } from "../locale";
import type { Project } from "./projectData";

export default function ProjectLinks({
  project,
  locale,
  variant = "text",
}: {
  project: Project;
  locale: Locale;
  variant?: "text" | "buttons";
}) {
  const links = [
    { href: project.githubUrl?.trim(), label: copy(locale, "View on GitHub", "在 GitHub 查看") },
    { href: project.reportUrl?.trim(), label: copy(locale, "Read Report (PDF)", "阅读报告（PDF）") },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: ${link.label} ${copy(locale, "(opens in a new tab)", "（在新标签页打开）")}`}
          className={
            variant === "buttons"
              ? "inline-flex items-center gap-2 rounded-full bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-600"
              : "inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-500"
          }
        >
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
