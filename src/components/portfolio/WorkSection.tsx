import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";
import { SectionIndex } from "./SectionIndex";

function ProjectSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="border border-border/70 bg-background/70 p-3 motion-safe:animate-pulse sm:p-4"
    >
      <div className="aspect-video bg-frame" />
      <div className="mt-5 h-3 w-28 bg-frame" />
      <div className="mt-3 h-6 w-3/4 bg-frame" />
      <div className="mt-3 h-3 w-full bg-frame" />
      <div className="mt-2 h-3 w-4/5 bg-frame" />
      <div className="mt-5 flex gap-2">
        <div className="h-6 w-16 bg-frame" />
        <div className="h-6 w-20 bg-frame" />
        <div className="h-6 w-14 bg-frame" />
      </div>
    </div>
  );
}

export function WorkSection({
  projects,
  projectsLoadError,
  projectsLoading = false,
}: {
  projects: Project[];
  projectsLoadError: boolean;
  projectsLoading?: boolean;
}) {
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = featuredProject
    ? projects.filter((project) => project._id !== featuredProject._id)
    : projects;

  return (
    <section
      id="work"
      data-section="work"
      data-revealed="true"
      aria-labelledby="work-title"
      aria-busy={projectsLoading}
      className="relative min-h-full snap-start px-6 pb-24 pt-10 opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none md:px-[clamp(28px,8.4vw,138px)] md:pb-28 md:pt-[clamp(36px,6vh,72px)]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-border/70 pb-5 md:mb-10 md:pb-6">
          <div>
            <p
              data-animate
              className="mb-3 flex items-center gap-3 text-[10px] font-bold tracking-[0.16em] text-muted-text"
            >
              <span data-animate="line" className="h-px w-6 bg-pine" />
              WORK / BUILT &amp; SHIPPED
            </p>

            <h2
              id="work-title"
              data-animate
              className="m-0 font-heading text-[clamp(43px,6vw,78px)] leading-[0.98] tracking-[-0.04em]"
            >
              Selected <em className="font-normal text-pine">work.</em>
            </h2>
          </div>

          <div data-animate className="flex items-center gap-4">
            <p className="mb-1 hidden max-w-56 text-sm leading-relaxed text-muted-text md:block">
              A selection of projects built across the stack.
            </p>

            <div className="grid h-12 min-w-14 place-items-center border border-border bg-background px-3 font-mono text-sm text-pine transition-colors duration-300 hover:border-pine/35">
              <span className="sr-only">
                {projectsLoading && projects.length === 0
                  ? "Loading projects"
                  : `${projects.length} ${
                      projects.length === 1 ? "project" : "projects"
                    }`}
              </span>
              <span aria-hidden="true">
                {projectsLoading && projects.length === 0
                  ? "…"
                  : String(projects.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </header>

        {projects.length > 0 ? (
          <div className="space-y-8 md:space-y-10">
            {projectsLoadError && (
              <output className="block border border-border bg-background px-4 py-3 text-sm text-muted-text">
                Some project details couldn’t be refreshed. Showing the projects
                already available.
              </output>
            )}

            {featuredProject && (
              <ProjectCard
                project={featuredProject}
                index={projects.indexOf(featuredProject)}
                variant="featured"
              />
            )}

            {otherProjects.length > 0 && (
              <div>
                {featuredProject && (
                  <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3">
                    <h3 className="m-0 text-[10px] font-bold tracking-[0.15em] text-muted-text">
                      MORE PROJECTS
                    </h3>

                    <span className="font-mono text-[10px] text-muted-text">
                      {String(otherProjects.length).padStart(2, "0")} ITEMS
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                  {otherProjects.map((project) => (
                    <ProjectCard
                      key={project._id}
                      project={project}
                      index={projects.indexOf(project)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : projectsLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <ProjectSkeleton />
            <ProjectSkeleton />
          </div>
        ) : projectsLoadError ? (
          <div
            role="alert"
            className="flex min-h-56 flex-col items-start justify-center border border-dashed border-border bg-background/50 px-6"
          >
            <p className="mb-2 text-sm font-semibold">
              Projects couldn’t be loaded.
            </p>
            <p className="m-0 text-sm text-muted-text">
              Please try again later.
            </p>
          </div>
        ) : (
          <div className="grid min-h-56 place-items-center border border-dashed border-border bg-background/50 text-sm text-muted-text">
            No projects available.
          </div>
        )}

        <div
          data-animate
          className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4"
        >
          <p className="m-0 flex items-center gap-2 text-[10px] font-semibold tracking-[0.08em] text-muted-text">
            <Sparkles aria-hidden="true" size={13} className="text-pine" />A
            SELECTION OF BUILT WORK
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-muted-text transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            Have a project in mind?
            <ArrowUpRight
              aria-hidden="true"
              size={14}
              className="text-pine transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      <SectionIndex
        number="03"
        className="bottom-6 left-6 md:left-[clamp(28px,8.4vw,138px)]"
      />
    </section>
  );
}
