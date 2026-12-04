import {
  faGithub,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Database,
  Mail,
  Phone,
} from "lucide-react";
import { type BrandIcon, BrandMark } from "./BrandMark";
import { HeroIntro } from "./HeroIntro";
import { SectionIndex } from "./SectionIndex";

type SocialLink =
  | {
      label: string;
      href: string;
      username: string;
      icon: BrandIcon;
      iconType: "brand";
      external: true;
    }
  | {
      label: string;
      href: string;
      username: string;
      icon: typeof Mail | typeof Phone;
      iconType: "lucide";
    };

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/oluwaseg",
    username: "@oluwaseg",
    icon: faGithub,
    iconType: "brand",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/samuel-oluwasegun-39ab37253",
    username: "Samuel Oluwasegun",
    icon: faLinkedin,
    iconType: "brand",
    external: true,
  },
  {
    label: "X",
    href: "https://x.com/SamuelOluw10759",
    username: "@SamuelOluw10759",
    icon: faXTwitter,
    iconType: "brand",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:oluwasegunsam56@gmail.com",
    username: "oluwasegunsam56@gmail.com",
    icon: Mail,
    iconType: "lucide",
  },
  {
    label: "Phone",
    href: "tel:+2349048095407",
    username: "+234 904 809 5407",
    icon: Phone,
    iconType: "lucide",
  },
] satisfies SocialLink[];

function SocialIcon({ link }: { link: SocialLink }) {
  if (link.iconType === "brand") {
    return <BrandMark icon={link.icon} />;
  }

  const Icon = link.icon;
  return <Icon aria-hidden="true" size={15} strokeWidth={1.7} />;
}

const layers = [
  { label: "INTERFACE", detail: "What people use", icon: Code2 },
  { label: "APPLICATION", detail: "How it works", icon: ArrowRight },
  { label: "DATA", detail: "What it remembers", icon: Database },
];

export function HeroSection() {
  return (
    <section
      id="home"
      data-section="home"
      data-revealed="true"
      aria-labelledby="hero-title"
      className="relative grid h-full min-h-full snap-start snap-always grid-cols-1 items-center gap-8 px-6 pb-16 pt-[8vh] md:grid-cols-[1.05fr_0.95fr] md:gap-x-[4vw] md:px-[clamp(28px,8.4vw,138px)] md:pb-[clamp(56px,9vh,100px)] md:pt-[clamp(34px,6vh,76px)]"
    >
      <div className="relative z-10">
        <p
          data-animate
          style={{ ["--reveal-delay" as string]: "40ms" }}
          className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.17em] text-foreground/65"
        >
          <span
            data-animate="line"
            style={{ ["--reveal-delay" as string]: "120ms" }}
            className="h-px w-6 bg-pine"
          />
          FULL-STACK DEVELOPMENT
          <span className="text-foreground/30">/</span>
          FROM INTERFACE TO DATA
        </p>

        <h1
          id="hero-title"
          data-animate
          style={{ ["--reveal-delay" as string]: "120ms" }}
          className="mb-6 font-heading text-[clamp(49px,6.5vw,92px)] leading-[0.98] tracking-[-0.045em]"
        >
          I build the whole
          <br />
          product<span className="text-pine">.</span>
        </h1>

        <div data-animate style={{ ["--reveal-delay" as string]: "220ms" }}>
          <HeroIntro />
        </div>

        <a
          href="#work"
          data-animate
          style={{ ["--reveal-delay" as string]: "320ms" }}
          className="group inline-flex items-center gap-4 border-b border-border pb-2 text-[12px] font-semibold transition-colors hover:border-pine hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
        >
          A little about what I do
          <ArrowDown
            aria-hidden="true"
            size={15}
            className="text-pine transition-transform duration-300 group-hover:translate-y-1"
          />
        </a>

        <nav
          aria-label="Contact and professional profiles"
          data-animate
          style={{ ["--reveal-delay" as string]: "400ms" }}
          className="mt-9 flex flex-wrap gap-2"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={`${link.label}: ${link.username}`}
              title={`${link.label}: ${link.username}`}
              {...(link.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="inline-flex h-10 items-center gap-2 border border-border/80 px-3 text-[11px] font-medium text-foreground/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-pine/50 hover:bg-pine/5 hover:text-pine hover:shadow-[0_8px_20px_rgba(32,39,32,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              <SocialIcon link={link} />
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div
        role="img"
        aria-label="An illustrative diagram showing the layers of a web product: interface, application, and data"
        data-animate
        style={{ ["--reveal-delay" as string]: "180ms" }}
        className="relative mx-auto w-full max-w-[31rem] bg-frame p-4 sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between border-b border-foreground/10 pb-3">
          <span className="text-[9px] font-semibold tracking-[0.15em] text-foreground/55">
            A PRODUCT, END TO END
          </span>
          <span className="font-mono text-[9px] text-pine">01 — 03</span>
        </div>

        {/* Illustrative product window */}
        <div className="hero-product-window border border-foreground/15 bg-background shadow-[0_16px_40px_rgba(32,39,32,0.08)]">
          <div className="flex h-9 items-center gap-1.5 border-b border-foreground/10 px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
            <span className="ml-3 h-4 w-2/5 border border-foreground/10 bg-frame/70" />
            <span className="ml-auto text-[8px] tracking-wide text-foreground/45">
              PRODUCT VIEW
            </span>
          </div>

          <div className="grid min-h-[170px] grid-cols-[0.8fr_1.2fr] gap-4 p-4 sm:min-h-[190px] sm:p-5">
            <div className="space-y-3 border-r border-foreground/10 pr-4">
              <div className="h-2 w-4/5 bg-foreground/15" />
              <div className="h-2 w-3/5 bg-foreground/10" />
              <div className="mt-7 space-y-2">
                <div className="h-7 border border-foreground/10 bg-frame/60" />
                <div className="h-7 border border-foreground/10" />
                <div className="h-7 border border-foreground/10" />
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="mb-2 text-[9px] tracking-[0.1em] text-foreground/50">
                  THE WORK, UNDER THE SURFACE
                </p>
                <p className="max-w-[190px] font-heading text-[clamp(19px,2.2vw,28px)] leading-tight">
                  Clear to use.
                  <br />
                  <span className="text-pine">Built to hold up.</span>
                </p>
              </div>
              <div className="flex h-12 items-end gap-1.5 border-b border-foreground/10 pb-2">
                {[28, 45, 35, 62, 48, 78, 57, 92, 70, 100, 76, 88].map(
                  (height, index) => (
                    <span
                      key={index}
                      className="hero-chart-bar flex-1 bg-pine/70"
                      style={{
                        height: `${height}%`,
                        animationDelay: `${index * 90}ms`,
                      }}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        {/* The three layers connect visually to the product window above. */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {layers.map(({ label, detail, icon: Icon }, index) => (
            <div
              key={label}
              data-animate
              style={{ ["--reveal-delay" as string]: `${260 + index * 90}ms` }}
              className="border border-foreground/10 bg-background/70 p-3 transition-colors duration-300 hover:border-pine/30 hover:bg-background"
            >
              <div className="mb-3 flex items-center justify-between">
                <Icon aria-hidden="true" size={14} className="text-pine" />
                <span className="font-mono text-[8px] text-foreground/40">
                  0{index + 1}
                </span>
              </div>
              <p className="mb-1 text-[8px] font-bold tracking-[0.1em]">
                {label}
              </p>
              <p className="text-[8px] text-foreground/55">{detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center justify-between text-[8px] font-semibold tracking-[0.1em] text-foreground/50">
          <span>THOUGHTFUL BY DESIGN</span>
          <span>BUILT LAYER BY LAYER</span>
        </p>
      </div>

      <SectionIndex number="01" />

      <p className="absolute bottom-[clamp(31px,5.2vh,58px)] right-[clamp(28px,8.4vw,138px)] hidden items-center gap-2 text-[10px] font-semibold tracking-[0.08em] text-foreground/65 md:flex">
        SCROLL TO EXPLORE
        <ArrowDown
          aria-hidden="true"
          size={12}
          className="scroll-nudge text-pine"
        />
      </p>
    </section>
  );
}
