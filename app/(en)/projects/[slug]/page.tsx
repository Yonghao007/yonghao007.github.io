import ProjectDetail from "../../../_views/project-detail";
import { projects } from "../../../projects/projectData";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProjectDetail locale="en" slug={(await params).slug} />;
}
