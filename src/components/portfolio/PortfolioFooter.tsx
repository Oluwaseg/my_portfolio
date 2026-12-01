import { ArrowUp } from "lucide-react";
import { LocalTime } from "./LocalTime";

export function PortfolioFooter() {
  return (
    <footer className="grid grid-cols-[1fr_auto_1fr] items-center border-t border-border bg-background px-[clamp(22px,4.2vw,68px)] text-[10px] font-semibold tracking-[0.08em] text-foreground/75 max-[620px]:grid-cols-[1fr_auto] max-[620px]:px-[14px] max-[620px]:text-[8px]">
      <span>
        © 2025 SAMUEL OLUWASEGUN
        <span className="px-[5px] text-pine">·</span>
        PORTFOLIO CONCEPT
      </span>
      <a
        href="#home"
        className="justify-self-center font-bold text-foreground transition-colors hover:text-pine max-[620px]:justify-self-end"
      >
        BACK TO TOP
        <ArrowUp
          aria-hidden="true"
          size={12}
          className="ml-[5px] inline text-pine"
        />
      </a>
      <span className="inline-flex items-center justify-self-end gap-1.5 text-right max-[620px]:hidden">
        MADE WITH INTENTION
        <span className="text-pine">·</span>
        <LocalTime />
      </span>
    </footer>
  );
}
