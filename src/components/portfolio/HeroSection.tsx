import { ArrowDown } from "lucide-react";
import { SectionIndex } from "./SectionIndex";

export function HeroSection() {
  return (
    <section
      id="home"
      data-section="home"
      className="relative grid h-full min-h-full snap-start snap-always grid-cols-[1.05fr_0.95fr] items-center gap-x-[4vw] px-[clamp(28px,8.4vw,138px)] pb-[clamp(56px,9vh,100px)] pt-[clamp(34px,6vh,76px)] opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none max-[900px]:gap-x-[3vw] max-[900px]:px-[6vw] max-[620px]:flex max-[620px]:h-auto max-[620px]:min-h-full max-[620px]:flex-col max-[620px]:items-start max-[620px]:justify-center max-[620px]:gap-6 max-[620px]:px-6 max-[620px]:pb-[60px] max-[620px]:pt-[8vh] [@media(max-height:700px)_and_(min-width:621px)]:pb-[45px] [@media(max-height:700px)_and_(min-width:621px)]:pt-[25px]"
      data-revealed="true"
      aria-labelledby="hero-title"
    >
      <div className="relative z-[1] pt-8">
        <h1
          id="hero-title"
          className="m-0 mb-[27px] font-heading text-[clamp(54px,7.4vw,108px)] leading-[0.98] tracking-[-0.045em] max-[620px]:mb-[18px] max-[620px]:text-[clamp(56px,15vw,78px)] min-[621px]:max-[900px]:text-[clamp(50px,6vw,82px)] [@media(max-height:700px)_and_(min-width:621px)]:text-[clamp(50px,6vw,82px)]"
        >
          Making room
          <br />
          for <em className="font-normal text-clay">good ideas.</em>
        </h1>
        <p className="m-0 mb-[30px] max-w-[410px] text-[clamp(12px,1vw,14px)] leading-[1.9] text-[#706c64] max-[620px]:mb-[19px] max-[620px]:max-w-[360px] max-[620px]:text-[12px] max-[620px]:leading-[1.75]">
          I’m Samuel — an independent designer partnering with thoughtful people
          to build identities, digital experiences, and things that feel a
          little more human.
        </p>
        <a
          href="#work"
          className="inline-flex items-center gap-[18px] border-b border-[#b8aa9c] pb-2 text-[10px] font-bold transition-[gap,color] duration-200 hover:gap-6 hover:text-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
        >
          A little of what I do
          <ArrowDown aria-hidden="true" size={14} className="text-clay" />
        </a>
      </div>

      <div
        role="img"
        aria-label="Abstract paper-cut shapes in warm colors"
        className="relative mx-auto h-[min(52vh,460px)] min-h-[280px] max-h-[460px] w-full max-w-[31rem] overflow-hidden bg-[#e8ddd0] max-[620px]:h-[30vh] max-[620px]:min-h-[180px] max-[620px]:max-h-[250px] [@media(max-height:700px)_and_(min-width:621px)]:h-[46vh] [@media(max-height:700px)_and_(min-width:621px)]:min-h-[220px]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.13),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[12%] top-[7%] aspect-square w-[74%] rounded-full border border-[rgba(101,89,75,0.28)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[2%] top-[-2%] aspect-square w-[93%] rounded-full border border-[rgba(101,89,75,0.16)]"
        />
        <div
          aria-hidden="true"
          className="absolute right-[12%] top-[14%] aspect-square w-[37%] rounded-full bg-[#c9795b] shadow-[0_12px_35px_#a6635033]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[21%] left-[44%] h-[40%] w-[36%] rotate-[22deg] [clip-path:polygon(0_14%,100%_0,83%_100%,16%_82%)] bg-[#ddaa8d] mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[10%] left-[56%] h-[30%] w-[18%] rotate-[13deg] [clip-path:polygon(50%_0,100%_100%,0_84%)] bg-[#b86b51] opacity-90"
        />
        <div className="absolute bottom-[11%] right-[9%] z-[1] flex h-[48%] w-[32%] flex-col justify-between bg-[#f5f1eae8] p-[17px_15px] shadow-[0_12px_38px_#634f3c1a] max-[620px]:w-[31%] max-[620px]:p-[11px]">
          <span className="font-heading text-[clamp(12px,1.5vw,20px)] leading-[1.14] tracking-[0.035em] max-[620px]:text-[12px]">
            FORM
            <br />
            FOLLOWS
            <br />
            FEELING.
          </span>
          <span className="font-sans text-[6px] tracking-[0.15em] text-[#8c8174]">
            STUDY Nº 01
          </span>
        </div>
        <div className="absolute inset-x-[15px] bottom-[13px] z-[2] flex justify-between text-[6px] tracking-[0.13em] text-[#73695c]">
          <span>FIG. 01</span>
          <span>A PRACTICE IN PROGRESS</span>
        </div>
      </div>

      <SectionIndex number="01" />
      <p className="absolute bottom-[clamp(31px,5.2vh,58px)] right-[clamp(28px,8.4vw,138px)] hidden items-center gap-2 text-[7px] tracking-[0.14em] text-[#91897e] min-[621px]:flex max-[900px]:right-[6vw] max-[620px]:right-6 max-[620px]:bottom-[27px] max-[620px]:text-[6px]">
        SCROLL TO EXPLORE
        <ArrowDown aria-hidden="true" size={12} className="text-clay" />
      </p>
    </section>
  );
}
