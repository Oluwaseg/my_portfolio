import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

function OndaArtwork() {
  return (
    <div
      role="img"
      aria-label="Synthetic Onda identity artwork. Replace with the real project."
      className="relative h-[clamp(190px,33vh,310px)] overflow-hidden bg-frame transition-transform duration-300 group-hover:-translate-y-1 max-[620px]:h-[clamp(145px,24vh,220px)] [@media(max-height:700px)_and_(min-width:621px)]:h-[31vh] [@media(max-height:700px)_and_(min-width:621px)]:min-h-[170px]"
    >
      <div
        aria-hidden="true"
        className="absolute left-[54%] top-[12%] aspect-square w-[29%] rounded-full bg-citron"
      />
      <span className="absolute left-[15px] top-[14px] z-10 text-[9px] font-semibold tracking-[0.08em] text-pine">
        IDENTITY / 2025
      </span>
      <span className="absolute left-[13%] top-[32%] z-10 font-heading text-[clamp(38px,6vw,78px)] leading-none tracking-[-0.07em] text-pine">
        onda
        <span className="align-top font-sans text-[9px] tracking-normal">
          ®
        </span>
      </span>
      <div
        aria-hidden="true"
        className="absolute bottom-[-20%] left-[-10%] h-[53%] w-[150%] rotate-[-8deg] rounded-[50%_50%_0_0] bg-pine/35"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-38%] left-[-10%] h-[53%] w-[150%] rotate-[9deg] rounded-[50%_50%_0_0] bg-pine/80"
      />
    </div>
  );
}

function FieldnotesArtwork() {
  return (
    <div
      role="img"
      aria-label="Synthetic Fieldnotes digital experience artwork. Replace with the real project."
      className="relative flex h-[clamp(190px,33vh,310px)] items-center justify-center overflow-hidden bg-citron/50 transition-transform duration-300 group-hover:-translate-y-1 max-[620px]:h-[clamp(145px,24vh,220px)] [@media(max-height:700px)_and_(min-width:621px)]:h-[31vh] [@media(max-height:700px)_and_(min-width:621px)]:min-h-[170px]"
    >
      <span className="absolute left-[7%] top-[7%] font-heading text-[clamp(13px,2vw,24px)] font-medium leading-[0.9] tracking-[0.03em] text-pine">
        FIELD
        <br />
        NOTES
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-[-38%] right-[-14%] aspect-square w-[75%] rounded-full border border-pine/30"
      />
      <div className="relative z-[1] flex h-[79%] w-[43%] rotate-[4deg] flex-col justify-between bg-background p-[clamp(12px,2vw,24px)] shadow-[0_13px_28px_#20272026]">
        <span className="text-[9px] font-semibold tracking-[0.06em] text-foreground/80">
          VOL. 08 — SPRING
        </span>
        <span className="font-heading text-[clamp(18px,2.8vw,34px)] leading-[0.96] text-pine">
          THE ART
          <br />
          OF NOTICING
        </span>
        <span className="font-heading text-[12px] font-medium italic text-foreground/85">
          Take the long way.
        </span>
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-[-19%] left-[-4%] aspect-square w-[60%] rounded-full border border-pine/30"
      />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href="#contact"
      aria-label={`Project ${project.number}, ${project.name}, ${project.category}. Sample project; replace with a project link.`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
    >
      {project.artwork === "onda" ? <OndaArtwork /> : <FieldnotesArtwork />}
      <div className="flex items-center justify-between gap-3 px-px pt-3 text-[13px] font-semibold max-[620px]:pt-2 max-[620px]:text-[12px]">
        <span className="font-medium">
          <span className="mr-[5px] text-[11px] font-semibold text-pine">
            {project.number} /
          </span>
          {project.name}
          <ArrowUpRight
            aria-hidden="true"
            size={14}
            className="ml-1 inline-block text-pine transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
        <span className="text-[11px] font-medium text-foreground/80 max-[620px]:text-[10px]">
          {project.category}
        </span>
      </div>
    </a>
  );
}
