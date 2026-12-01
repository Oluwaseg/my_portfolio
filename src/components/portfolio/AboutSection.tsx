import { ArrowUpRight } from "lucide-react";
import { SectionIndex } from "./SectionIndex";

export function AboutSection() {
  return (
    <section
      id="about"
      data-section="about"
      className="relative flex h-full min-h-full snap-start snap-always flex-col justify-center bg-frame px-[clamp(28px,8.4vw,138px)] pb-[clamp(34px,6vh,76px)] pt-[clamp(34px,6vh,76px)] opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none max-[900px]:px-[6vw] max-[620px]:h-auto max-[620px]:justify-center max-[620px]:px-6 max-[620px]:pb-[60px] max-[620px]:pt-[31px]"
      data-revealed="true"
      aria-labelledby="about-title"
    >
      <div className="absolute left-[clamp(28px,8.4vw,138px)] right-[clamp(28px,8.4vw,138px)] top-[clamp(38px,7vh,70px)] flex items-center justify-between max-[900px]:left-[6vw] max-[900px]:right-[6vw] max-[620px]:left-6 max-[620px]:right-6 max-[620px]:top-[6vh]">
        <span className="text-[9px] font-semibold tracking-[0.1em] text-foreground/75 max-[620px]:text-[8px]">
          40°41&apos; N — 73°59&apos; W
        </span>
      </div>

      <div className="grid grid-cols-[1.2fr_0.8fr] items-center gap-[7vw] max-[900px]:gap-[4vw] max-[620px]:mt-[14vh] max-[620px]:block">
        <h2
          id="about-title"
          className="m-0 font-heading text-[clamp(43px,6.3vw,83px)] leading-[0.98] tracking-[-0.04em] max-[620px]:mb-6 max-[620px]:text-[clamp(45px,12vw,62px)] min-[621px]:max-[900px]:text-[clamp(43px,5.4vw,69px)] [@media(max-height:700px)_and_(min-width:621px)]:text-[clamp(43px,5.4vw,69px)]"
        >
          Curious by nature.
          <br />
          <em className="font-normal text-pine">Intentional by design.</em>
        </h2>
        <div className="max-w-[330px] max-[620px]:max-w-none">
          <p className="mb-[18px] mt-0 font-heading text-[22px] leading-[1.25] text-pine max-[620px]:mb-3 max-[620px]:text-[20px]">
            The best work starts with paying attention.
          </p>
          <p className="mb-3 mt-0 text-[10px] font-semibold tracking-[0.1em] text-foreground/75">
            A NOTE ON THE WORK
          </p>
          <p className="mb-[14px] mt-0 text-[14px] font-medium leading-[1.7] text-foreground/80 max-[620px]:mb-[10px] max-[620px]:text-[12px] max-[620px]:leading-[1.7]">
            I like the in-between — where a good question meets a clear point of
            view. Over the past few years I’ve helped small teams find their
            voice, shape their story, and bring thoughtful ideas into the world.
          </p>
          <p className="mb-2 mt-0 text-[9px] font-bold tracking-[0.08em] text-pine">
            SAMPLE PROFILE — REPLACE BEFORE LAUNCH
          </p>
          <p className="mb-[14px] mt-0 text-[14px] font-medium leading-[1.7] text-foreground/80 max-[620px]:mb-[10px] max-[620px]:text-[12px] max-[620px]:leading-[1.7]">
            This is a placeholder for your real story, the way you work, and the
            details that make your practice yours.
          </p>
          <a
            href="#contact"
            className="mt-[10px] inline-flex items-center gap-[18px] border-b border-border pb-2 text-[10px] font-bold transition-[gap,color] duration-200 hover:gap-6 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            More about my approach
            <ArrowUpRight aria-hidden="true" size={14} className="text-pine" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-[clamp(29px,5vh,52px)] left-[clamp(28px,8.4vw,138px)] right-[clamp(28px,8.4vw,138px)] flex justify-between border-t border-border pt-[13px] text-[9px] font-semibold tracking-[0.08em] text-foreground/75 max-[900px]:left-[6vw] max-[900px]:right-[6vw] max-[620px]:bottom-[27px] max-[620px]:left-6 max-[620px]:right-6 max-[620px]:text-[8px]">
        <span>GOOD QUESTIONS, BETTER COMPANY.</span>
        <span>INDEPENDENT BY CHOICE.</span>
      </div>
      <SectionIndex
        number="03"
        className="bottom-[calc(clamp(26px,5vh,52px)+22px)] max-[620px]:bottom-[52px]"
      />
    </section>
  );
}
