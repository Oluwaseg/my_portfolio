import { Suspense } from "react";
import { connection } from "next/server";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioFrame } from "@/components/portfolio/PortfolioFrame";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { PortfolioStage } from "@/components/portfolio/PortfolioStage";
import { getProjects } from "@/data/projects";
import type { Project } from "@/types/project";

async function ProjectsContent() {
  await connection();

  let projects: Project[] = [];
  let projectsLoadError = false;

  try {
    projects = (await getProjects()).filter(
      (project) => project.featured === true,
    );
  } catch (error) {
    console.error("Failed to load portfolio projects.", error);
    projectsLoadError = true;
  }

  return (
    <>
      <PortfolioHeader projectCount={projects.length} />
      <PortfolioStage
        projects={projects}
        projectsLoadError={projectsLoadError}
      />
    </>
  );
}

function ProjectsFallback() {
  return (
    <>
      <PortfolioHeader projectCount={0} />
      <PortfolioStage projects={[]} projectsLoadError={false} projectsLoading />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <a
        href="#home"
        className="fixed left-2 top-2 z-20 -translate-y-[150%] bg-foreground px-4 py-3 text-background transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-4 focus:outline-pine"
      >
        Skip to portfolio content
      </a>
      <PortfolioFrame>
        <Suspense fallback={<ProjectsFallback />}>
          <ProjectsContent />
        </Suspense>
        <PortfolioFooter />
      </PortfolioFrame>
    </>
  );
}
