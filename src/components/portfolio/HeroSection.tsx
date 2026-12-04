"use client";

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
import { type PointerEvent, useRef } from "react";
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
  const sceneRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;

    scene.style.setProperty("--tilt-x", `${rotateY.toFixed(2)}deg`);
    scene.style.setProperty("--tilt-y", `${rotateX.toFixed(2)}deg`);
    scene.style.setProperty("--spot-x", `${(x * 100).toFixed(2)}%`);
    scene.style.setProperty("--spot-y", `${(y * 100).toFixed(2)}%`);
  };

  const handlePointerLeave = () => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.style.setProperty("--tilt-x", "0deg");
    scene.style.setProperty("--tilt-y", "0deg");
    scene.style.setProperty("--spot-x", "50%");
    scene.style.setProperty("--spot-y", "35%");
  };

  return (
    <section
      id="home"
      data-section="home"
      data-revealed="true"
      aria-labelledby="hero-title"
      className="relative grid h-full min-h-full snap-start snap-always grid-cols-1 items-center gap-8 overflow-hidden px-6 pb-16 pt-[8vh] md:grid-cols-[1.05fr_0.95fr] md:gap-x-[4vw] md:px-[clamp(28px,8.4vw,138px)] md:pb-[clamp(56px,9vh,100px)] md:pt-[clamp(34px,6vh,76px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-16 size-72 rounded-full border border-pine/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[12%] hidden h-40 w-40 rotate-12 border border-pine/10 bg-citron/10 md:block"
        style={{
          transform: "perspective(800px) rotateX(55deg) rotateZ(18deg)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[42%] hidden h-24 w-24 rounded-full bg-pine/[0.04] blur-2xl md:block"
      />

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
        data-animate
        style={{ ["--reveal-delay" as string]: "180ms" }}
        className="relative mx-auto w-full max-w-[33rem]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-8 hidden h-32 w-32 md:block"
        >
          <div className="hero-orbit absolute inset-0 rounded-full border border-pine/15" />
          <div className="hero-orbit hero-orbit-reverse absolute inset-4 rounded-full border border-dashed border-foreground/10" />
          <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-citron shadow-[0_0_0_5px_rgba(212,230,162,0.22)]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -left-8 hidden h-24 w-24 rounded-full border border-citron/70 bg-citron/15 md:block"
        />
        <div
          aria-hidden="true"
          className="hero-perspective-grid pointer-events-none absolute -bottom-10 left-6 right-6 hidden h-28 md:block"
        />

        <div
          ref={sceneRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="hero-3d-scene relative"
          style={{
            ["--tilt-x" as string]: "0deg",
            ["--tilt-y" as string]: "0deg",
            ["--spot-x" as string]: "50%",
            ["--spot-y" as string]: "35%",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 top-14 hidden h-28 w-28 md:block"
          >
            <div className="hero-orbit-slow absolute inset-0 rounded-full border border-pine/10" />
            <div className="absolute inset-[22px] rounded-full border border-foreground/10 bg-background/35 backdrop-blur-[1px]" />
            <div className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pine/60" />
          </div>

          <div
            role="img"
            aria-label="An illustrative diagram showing the layers of a web product: interface, application, and data"
            className="hero-3d-card relative bg-frame p-4 sm:p-6"
          >
            <div
              aria-hidden="true"
              className="hero-3d-spotlight pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-pine/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-10 hidden h-24 w-24 border border-pine/10 bg-background/15 md:block"
              style={{ transform: "translateZ(72px)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 bottom-20 hidden h-16 w-16 border border-citron/60 bg-citron/10 md:block"
              style={{ transform: "translateZ(90px) rotate(10deg)" }}
            />

            <div className="relative">
              <div className="mb-4 flex items-center justify-between border-b border-foreground/10 pb-3">
                <span className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.15em] text-foreground/55">
                  <span className="pulse-dot size-1.5 rounded-full bg-pine" />A
                  PRODUCT, END TO END
                </span>
                <span className="font-mono text-[9px] text-pine">01 — 03</span>
              </div>

              {/* Illustrative product window */}
              <div className="hero-product-window hero-3d-window border border-foreground/15 bg-background shadow-[0_20px_50px_rgba(32,39,32,0.12)]">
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
                      <div className="h-7 border border-pine/20 bg-citron/20" />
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
                      {[
                        { id: "a", height: 28 },
                        { id: "b", height: 45 },
                        { id: "c", height: 35 },
                        { id: "d", height: 62 },
                        { id: "e", height: 48 },
                        { id: "f", height: 78 },
                        { id: "g", height: 57 },
                        { id: "h", height: 92 },
                        { id: "i", height: 70 },
                        { id: "j", height: 100 },
                        { id: "k", height: 76 },
                        { id: "l", height: 88 },
                      ].map((bar, index) => (
                        <span
                          key={bar.id}
                          className="hero-chart-bar flex-1 bg-pine/70"
                          style={{
                            height: `${bar.height}%`,
                            animationDelay: `${index * 90}ms`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {layers.map(({ label, detail, icon: Icon }, index) => (
                  <div
                    key={label}
                    data-animate
                    style={{
                      ["--reveal-delay" as string]: `${260 + index * 90}ms`,
                    }}
                    className="hero-layer-card border border-foreground/10 bg-background/75 p-3 backdrop-blur-[1px] transition-all duration-300 hover:border-pine/30 hover:bg-background"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <Icon
                        aria-hidden="true"
                        size={14}
                        className="text-pine"
                      />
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
                <span className="text-pine/80">BUILT LAYER BY LAYER</span>
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hero-float-badge pointer-events-none absolute -right-4 top-8 hidden border border-border bg-background/92 px-3 py-2 shadow-[0_14px_30px_rgba(32,39,32,0.1)] md:block"
          >
            <p className="font-mono text-[8px] tracking-[0.12em] text-foreground/45">
              STACK
            </p>
            <p className="mt-1 text-[10px] font-semibold text-pine">
              UI + API + DATA
            </p>
          </div>

          <div
            aria-hidden="true"
            className="float-soft pointer-events-none absolute -left-2 bottom-8 hidden border border-border bg-background/92 px-3 py-2 shadow-[0_10px_24px_rgba(32,39,32,0.08)] md:block"
            style={{ animationDelay: "700ms" }}
          >
            <p className="font-mono text-[8px] tracking-[0.12em] text-foreground/45">
              DELIVERY
            </p>
            <p className="mt-1 text-[10px] font-semibold text-foreground/75">
              Design → Ship
            </p>
          </div>
        </div>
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
