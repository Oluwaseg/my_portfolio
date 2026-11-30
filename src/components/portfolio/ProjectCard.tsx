import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

function OndaArtwork() {
  return (
    <div
      role="img"
      aria-label="Synthetic Onda identity artwork. Replace with the real project."
      className="relative h-[clamp(190px,33vh,310px)] overflow-hidden bg-[#d5d8be] transition-transform duration-300 group-hover:-translate-y-1 max-[620px]:h-[clamp(145px,24vh,220px)] [@media(max-height:700px)_and_(min-width:621px)]:h-[31vh] [@media(max-height:700px)_and_(min-width:621px)]:min-h-[170px]"
    >
      <div
        aria-hidden="true"
        className="absolute left-[54%] top-[12%] aspect-square w-[29%] rounded-full bg-[#e59972]"
      />
      <span className="absolute left-[15px] top-[14px] z-10 text-[6px] tracking-[0.18em] text-[#5e654f]">
        IDENTITY / 2025
      </span>
      <span className="absolute left-[13%] top-[32%] z-10 font-heading text-[clamp(38px,6vw,78px)] leading-none tracking-[-0.07em] text-[#353d2c]">
        onda
        <span className="align-top font-sans text-[9px] tracking-normal">
          ®
        </span>
      </span>
      <div
        aria-hidden="true"
        className="absolute bottom-[-20%] left-[-10%] h-[53%] w-[150%] rotate-[-8deg] rounded-[50%_50%_0_0] bg-[#a5a983]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-38%] left-[-10%] h-[53%] w-[150%] rotate-[9deg] rounded-[50%_50%_0_0] bg-[#737c5a] opacity-[0.82]"
      />
    </div>
  );
}

function FieldnotesArtwork() {
  return (
    <div
      role="img"
      aria-label="Synthetic Fieldnotes digital experience artwork. Replace with the real project."
      className="relative flex h-[clamp(190px,33vh,310px)] items-center justify-center overflow-hidden bg-[#d4b6a1] transition-transform duration-300 group-hover:-translate-y-1 max-[620px]:h-[clamp(145px,24vh,220px)] [@media(max-height:700px)_and_(min-width:621px)]:h-[31vh] [@media(max-height:700px)_and_(min-width:621px)]:min-h-[170px]"
    >
      <span className="absolute left-[7%] top-[7%] font-heading text-[clamp(13px,2vw,24px)] leading-[0.9] tracking-[0.03em] text-[#f5eee3]">
        FIELD
        <br />
        NOTES
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-[-38%] right-[-14%] aspect-square w-[75%] rounded-full border border-[#f3e4d3]/65"
      />
      <div className="relative z-[1] flex h-[79%] w-[43%] rotate-[4deg] flex-col justify-between bg-[#f4ecdf] p-[clamp(12px,2vw,24px)] shadow-[0_13px_28px_#57433626]">
        <span className="text-[6px] tracking-[0.14em] text-[#8d6957]">
          VOL. 08 — SPRING
        </span>
        <span className="font-heading text-[clamp(18px,2.8vw,34px)] leading-[0.96] text-[#465343]">
          THE ART
          <br />
          OF NOTICING
        </span>
        <span className="font-heading text-[9px] italic text-[#9b6957]">
          Take the long way.
        </span>
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-[-19%] left-[-4%] aspect-square w-[60%] rounded-full border border-[#f3e4d3]/65"
      />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href="#contact"
      aria-label={`Project ${project.number}, ${project.name}, ${project.category}. Sample project; replace with a project link.`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
    >
      {project.artwork === "onda" ? <OndaArtwork /> : <FieldnotesArtwork />}
      <div className="flex items-center justify-between gap-3 px-px pt-3 text-[10px] font-semibold max-[620px]:pt-2 max-[620px]:text-[9px]">
        <span className="font-medium">
          <span className="mr-[5px] text-[8px] text-clay">
            {project.number} /
          </span>
          {project.name}
          <ArrowUpRight
            aria-hidden="true"
            size={14}
            className="ml-1 inline-block text-clay transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
        <span className="text-[8px] font-normal text-[#8a847b] max-[620px]:text-[7px]">
          {project.category}
        </span>
      </div>
    </a>
  );
}
