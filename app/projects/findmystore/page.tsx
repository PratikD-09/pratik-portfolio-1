import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/project-detail";
import { projects } from "@/data/projects";

const project = projects.find((p) => p.slug === "findmystore");

export const metadata: Metadata = {
  title: project?.name,
  description: project?.description,
  alternates: { canonical: "/projects/findmystore" },
};

export default function Page() {
  if (!project) return notFound();
  return <ProjectDetail project={project} />;
}
