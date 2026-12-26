import { copy, type Locale } from "../locale";
import type { Project } from "./projectData";

export default function ProjectLinks({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <>
      {project.githubUrl && (
        <a href={project.githubUrl} className="line-link">
          {copy(locale, "View on GitHub", "在 GitHub 查看")}
        </a>
      )}
      {project.reportUrl && (
        <a className="line-link" href={project.reportUrl} target="_blank" rel="noopener noreferrer">
          {copy(locale, "Read the team report (PDF)", "阅读团队报告（PDF）")}
        </a>
      )}
    </>
  );
}
