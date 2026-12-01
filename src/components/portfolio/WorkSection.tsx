import { Sparkles } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionIndex } from "./SectionIndex";

export function WorkSection() {
  return (
    <section
      id="work"
      data-section="work"
      className="relative flex h-full min-h-full snap-start snap-always flex-col justify-center px-[clamp(28px,8.4vw,138px)] pb-[clamp(34px,6vh,76px)] pt-[clamp(32px,5vh,60px)] opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none max-[900px]:px-[6vw] max-[620px]:h-auto max-[620px]:justify-start max-[620px]:px-6 max-[620px]:pb-[60px] max-[620px]:pt-[8vh] [@media(max-height:700px)_and_(min-width:621px)]:pb-[45px] [@media(max-height:700px)_and_(min-width:621px)]:pt-[25px]"
      data-revealed="true"
      aria-labelledby="work-title"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-[clamp(20px,4vh,38px)] flex items-end justify-between max-[620px]:mb-5 max-[620px]:block [@media(max-height:700px)_and_(min-width:621px)]:mb-[18px]">
          <h2
            id="work-title"
            className="m-0 font-heading text-[clamp(43px,6vw,78px)] leading-[0.98] tracking-[-0.04em] max-[620px]:text-[clamp(45px,12vw,62px)] min-[621px]:max-[900px]:text-[clamp(43px,5.4vw,69px)]"
          >
            Selected <em className="font-normal text-pine">work.</em>
          </h2>
          <p className="mb-1 ml-[20px] mr-[1vw] max-w-[240px] text-[14px] font-medium leading-[1.6] text-foreground/85 max-[900px]:max-w-[190px] max-[620px]:hidden">
            <span className="mb-2 block text-[11px] font-semibold tracking-[0.06em] text-foreground/80">
              A FEW RECENT THINGS
            </span>
            A small collection of collaborations, experiments, and ideas made
            real.
            <span className="mt-[10px] block text-[11px] font-semibold tracking-[0.06em] text-foreground/80">
              2022 — 2025
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[clamp(14px,2.5vw,38px)] max-[620px]:grid-cols-1 max-[620px]:gap-[14px]">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <p className="absolute bottom-[clamp(28px,4.8vh,48px)] right-[clamp(28px,8.4vw,138px)] m-0 flex items-center text-[10px] font-semibold tracking-[0.04em] text-foreground/80 max-[900px]:right-[6vw] max-[620px]:bottom-6 max-[620px]:left-6 max-[620px]:right-6 max-[620px]:text-[9px]">
          <Sparkles aria-hidden="true" size={12} className="text-pine" />
          <span className="ml-[6px]">
            SAMPLE PROJECTS — DETAILS AND LINKS TO BE REPLACED
          </span>
        </p>
      </div>
      <SectionIndex number="02" className="max-[620px]:bottom-[41px]" />
    </section>
  );
}
