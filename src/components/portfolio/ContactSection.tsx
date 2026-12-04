import {
  faGithub,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { type BrandIcon, BrandMark } from "./BrandMark";
import { SectionIndex } from "./SectionIndex";

type ContactLink = {
  label: string;
  detail: string;
  href: string;
  external?: boolean;
} & (
  | { icon: BrandIcon; iconType: "brand" }
  | { icon: LucideIcon; iconType: "lucide" }
);

const contactLinks = [
  {
    label: "GitHub",
    detail: "@oluwaseg",
    href: "https://github.com/oluwaseg",
    icon: faGithub,
    iconType: "brand",
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "Samuel Oluwasegun",
    href: "https://www.linkedin.com/in/samuel-oluwasegun-39ab37253",
    icon: faLinkedin,
    iconType: "brand",
    external: true,
  },
  {
    label: "X",
    detail: "@SamuelOluw10759",
    href: "https://x.com/SamuelOluw10759",
    icon: faXTwitter,
    iconType: "brand",
    external: true,
  },
  {
    label: "Phone",
    detail: "+234 904 809 5407",
    href: "tel:+2349048095407",
    icon: Phone,
    iconType: "lucide",
  },
] satisfies ContactLink[];

function ContactIcon({ link }: { link: ContactLink }) {
  if (link.iconType === "brand") {
    return <BrandMark icon={link.icon} size={18} />;
  }

  const Icon = link.icon;
  return <Icon aria-hidden="true" size={18} strokeWidth={1.7} />;
}

export function ContactSection() {
  return (
    <section
      id="contact"
      data-section="contact"
      data-revealed="true"
      aria-labelledby="contact-title"
      className="relative flex min-h-full snap-start snap-always flex-col justify-center overflow-hidden bg-frame px-6 pb-24 pt-12 opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none md:px-[clamp(28px,8.4vw,138px)] md:pb-28 md:pt-[clamp(40px,7vh,84px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden size-[30rem] -translate-y-1/2 rounded-full border border-pine/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 hidden size-[22rem] -translate-y-1/2 rounded-full border border-pine/10 lg:block"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <p
            data-animate
            className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.16em] text-muted-text"
          >
            <span data-animate="line" className="h-px w-6 bg-pine" />
            CONTACT / SAY HELLO
          </p>

          <h2
            id="contact-title"
            data-animate
            className="mb-6 max-w-3xl font-heading text-[clamp(52px,8vw,108px)] leading-[0.94] tracking-[-0.045em]"
          >
            Have a good
            <br />
            idea? Let’s
            <br />
            <em className="font-normal text-pine">talk about it.</em>
          </h2>

          <p
            data-animate
            className="mb-8 max-w-xl text-[15px] leading-[1.8] text-foreground/75 sm:text-base"
          >
            Have a project, an idea, or a technical challenge? Send me a note.
            I’d be glad to hear what you’re building.
          </p>

          <a
            href="mailto:oluwasegunsam56@gmail.com"
            data-animate
            className="group inline-flex min-h-14 items-center justify-between gap-8 border border-pine bg-pine px-5 py-3 text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:shadow-[0_16px_34px_rgba(32,39,32,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine sm:min-w-[min(100%,400px)] sm:px-6"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Mail aria-hidden="true" size={18} className="shrink-0" />
              <span className="truncate text-sm font-semibold sm:text-base">
                oluwasegunsam56@gmail.com
              </span>
            </span>

            <ArrowUpRight
              aria-hidden="true"
              size={18}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <p data-animate className="mb-0 mt-3 text-xs text-muted-text">
            Email is the best way to reach me.
          </p>
        </div>

        <aside
          data-animate
          style={{ ["--reveal-delay" as string]: "140ms" }}
          className="relative border border-border/80 bg-background/80 p-5 shadow-[0_20px_60px_rgba(32,39,32,0.06)] sm:p-7"
        >
          <div className="mb-6 flex items-start justify-between gap-4 border-b border-border/80 pb-5">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.14em] text-muted-text">
                ELSEWHERE
              </p>
              <h3 className="m-0 font-heading text-2xl leading-tight sm:text-3xl">
                Find me online.
              </h3>
            </div>

            <span className="grid size-10 shrink-0 place-items-center border border-pine/20 bg-citron/35 text-pine">
              <ArrowDownRight aria-hidden="true" size={18} />
            </span>
          </div>

          <nav aria-label="Contact links">
            <ul className="m-0 list-none p-0">
              {contactLinks.map((link, index) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={`${link.label}: ${link.detail}`}
                    {...(link.external
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                    className="group flex items-center gap-4 border-b border-border/70 py-4 transition-all duration-300 last:border-b-0 hover:translate-x-1 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    <span className="grid size-11 shrink-0 place-items-center border border-border bg-background text-pine transition-all duration-300 group-hover:border-pine/40 group-hover:bg-citron/25 group-hover:shadow-[0_8px_18px_rgba(32,39,32,0.05)]">
                      <ContactIcon link={link} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">
                        {link.label}
                      </span>
                      <span className="mt-1 block truncate text-xs text-muted-text">
                        {link.detail}
                      </span>
                    </span>

                    <span className="font-mono text-[10px] text-muted-text">
                      0{index + 1}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      className="shrink-0 text-pine transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-5 flex items-center gap-2 border-t border-border/70 pt-4 text-xs text-muted-text">
            <span className="size-2 rounded-full bg-pine" />
            <span>Based in Nigeria · Working worldwide</span>
          </div>
        </aside>
      </div>

      <div className="relative mx-auto mt-12 flex w-full max-w-6xl items-center justify-between border-t border-border/80 pt-4 text-[9px] font-semibold tracking-[0.12em] text-muted-text sm:mt-16 sm:text-[10px]">
        <span>THANK YOU FOR MAKING IT THIS FAR.</span>
        <a
          href="#home"
          className="inline-flex items-center gap-2 transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
        >
          BACK TO TOP
          <ArrowUpRight aria-hidden="true" size={13} className="text-pine" />
        </a>
      </div>

      <SectionIndex
        number="04"
        className="bottom-6 left-6 md:left-[clamp(28px,8.4vw,138px)]"
      />
    </section>
  );
}
