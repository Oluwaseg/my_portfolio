import { ArrowUpRight } from "lucide-react";
import { SectionIndex } from "./SectionIndex";

export function ContactSection() {
  return (
    <section
      id="contact"
      data-section="contact"
      className="relative flex h-full min-h-full snap-start snap-always flex-col items-start justify-center bg-frame px-[clamp(28px,8.4vw,138px)] pb-[clamp(34px,6vh,76px)] pt-[clamp(34px,6vh,76px)] opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none max-[900px]:px-[6vw] max-[620px]:h-auto max-[620px]:min-h-full max-[620px]:px-6 max-[620px]:pb-[60px] max-[620px]:pt-[15vh]"
      data-revealed="true"
      aria-labelledby="contact-title"
    >
      <div className="max-w-4xl">
        <h2
          id="contact-title"
          className="m-0 mb-[25px] font-heading text-[clamp(58px,8vw,112px)] leading-[0.98] tracking-[-0.045em] max-[620px]:text-[clamp(61px,15vw,88px)] min-[621px]:max-[900px]:text-[clamp(60px,7vw,90px)] [@media(max-height:700px)_and_(min-width:621px)]:text-[clamp(60px,7vw,90px)]"
        >
          Let’s make
          <br />
          something <em className="font-normal text-pine">matter.</em>
        </h2>
        <p className="mb-1 mt-0 text-[12px] font-semibold tracking-[0.08em] text-foreground/80">
          HAVE SOMETHING IN MIND?
        </p>
        <a
          href="mailto:hello@example.com"
          className="inline-flex items-center gap-4 border-b border-border pb-[9px] text-[clamp(12px,1.4vw,17px)] transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
        >
          hello@example.com
          <ArrowUpRight aria-hidden="true" size={16} className="text-pine" />
        </a>
      </div>

      <div className="absolute right-[clamp(34px,10vw,170px)] top-[clamp(48px,10vh,105px)] flex size-[110px] rotate-[9deg] flex-col items-center justify-center rounded-full border border-pine text-center text-[9px] font-semibold leading-[1.5] tracking-[0.08em] text-pine max-[900px]:right-[8vw] max-[620px]:right-[22px] max-[620px]:top-[35px] max-[620px]:size-[76px] max-[620px]:text-[7px]">
        OPEN FOR
        <br />
        SELECT PROJECTS
        <br />
        <span className="text-[8px] max-[620px]:text-[7px]">— 2025 / 26</span>
      </div>

      <div className="absolute bottom-[clamp(34px,6vh,62px)] left-[clamp(28px,8.4vw,138px)] right-[clamp(28px,8.4vw,138px)] flex items-end justify-between border-t border-border pt-4 text-[9px] font-semibold tracking-[0.08em] text-foreground/75 max-[900px]:left-[6vw] max-[900px]:right-[6vw] max-[620px]:bottom-6 max-[620px]:left-6 max-[620px]:right-6 max-[620px]:pt-3 max-[620px]:text-[8px]">
        <span className="max-w-[110px]">OR FIND ME IN THE USUAL PLACES</span>
        <div className="flex gap-[18px] max-[620px]:gap-[10px]">
          <a
            href="#contact"
            aria-label="Instagram placeholder; replace before launch"
            className="text-[10px] font-semibold tracking-normal text-foreground transition-colors hover:text-pine max-[620px]:text-[9px]"
          >
            Instagram <ArrowUpRight aria-hidden="true" size={11} />
          </a>
          <a
            href="#contact"
            aria-label="LinkedIn placeholder; replace before launch"
            className="text-[10px] font-semibold tracking-normal text-foreground transition-colors hover:text-pine max-[620px]:text-[9px]"
          >
            LinkedIn <ArrowUpRight aria-hidden="true" size={11} />
          </a>
        </div>
      </div>

      <p className="absolute right-[clamp(28px,8.4vw,138px)] top-[clamp(28px,5vh,50px)] m-0 text-[8px] font-semibold tracking-[0.08em] text-foreground/75 max-[900px]:right-[6vw] max-[620px]:bottom-[64px] max-[620px]:right-6 max-[620px]:top-auto max-[620px]:text-[7px]">
        DEMO DETAILS — REPLACE BEFORE LAUNCH
      </p>
      <SectionIndex number="04" className="max-[620px]:bottom-[92px]" />
    </section>
  );
}
