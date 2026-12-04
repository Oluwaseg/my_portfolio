import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Container,
  Database,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { SectionIndex } from "./SectionIndex";

const expertiseAreas: {
  title: string;
  icon: LucideIcon;
  skills: string[];
}[] = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      "React",
      "Next.js",
      "Remix",
      "Tailwind CSS",
      "Angular",
      "shadcn/ui",
      "GSAP",
      "Three.js",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "GraphQL",
      "JWT",
      "OAuth2",
    ],
  },
  {
    title: "Data management",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    title: "Testing & quality",
    icon: BadgeCheck,
    skills: ["Jest", "Supertest", "Cypress", "Postman", "TDD"],
  },
  {
    title: "Delivery & DevOps",
    icon: Container,
    skills: ["Docker", "GitHub Actions", "CI/CD", "DevOps"],
  },
  {
    title: "AI & automation",
    icon: Workflow,
    skills: [
      "n8n",
      "OpenAI API",
      "LLM integrations",
      "AI agents",
      "Workflow automation",
      "Prompt engineering",
    ],
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      data-section="about"
      data-revealed="true"
      aria-labelledby="about-title"
      className="relative flex min-h-full snap-start snap-always flex-col justify-center bg-frame px-6 pb-24 pt-12 opacity-100 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[revealed=false]:translate-y-[15px] data-[revealed=false]:opacity-[0.68] motion-reduce:transition-none md:px-[clamp(28px,8.4vw,138px)] md:pb-[clamp(88px,11vh,120px)] md:pt-[clamp(34px,6vh,76px)]"
    >
      <div className="mb-8 border-b border-border/70 pb-4 md:mb-10">
        <p
          data-animate
          className="m-0 flex items-center gap-3 text-[10px] font-bold tracking-[0.16em] text-foreground/70 sm:text-[11px]"
        >
          <span data-animate="line" className="h-px w-6 bg-pine" />
          ABOUT &amp; EXPERTISE
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-[0.82fr_1.18fr] md:gap-[5vw]">
        <div className="flex flex-col justify-center">
          <p
            data-animate
            className="mb-4 text-[11px] font-bold tracking-[0.12em] text-pine sm:text-xs"
          >
            3+ YEARS IN PRODUCTION
          </p>

          <h2
            id="about-title"
            data-animate
            className="mb-6 max-w-[540px] font-heading text-[clamp(42px,5.2vw,72px)] leading-[1.02] tracking-[-0.04em]"
          >
            From architecture
            <br />
            to <em className="font-normal text-pine">deployment.</em>
          </h2>

          <p
            data-animate
            className="mb-5 max-w-[490px] text-[15px] font-medium leading-[1.8] text-foreground/85 sm:text-base"
          >
            I’m a full-stack engineer with 3+ years of production experience
            shipping complete products for fintech, SaaS, and e-commerce
            clients—from architecture through deployment.
          </p>

          <p
            data-animate
            className="mb-7 max-w-[490px] text-[15px] leading-[1.8] text-foreground/80 sm:text-base"
          >
            My core stack includes React, Next.js, Node.js, Express, NestJS, and
            PostgreSQL. I’m also building deeper experience with AI integrations
            and workflow automation, including OpenAI APIs, LLMs, and n8n.
          </p>

          <div data-animate className="mb-7 flex flex-wrap gap-2">
            {["Fintech", "SaaS", "E-commerce"].map((field) => (
              <span
                key={field}
                className="border border-border/80 px-3 py-1.5 text-[11px] font-semibold text-foreground/75 transition-colors duration-300 hover:border-pine/40 hover:bg-background/70 sm:text-xs"
              >
                {field}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            data-animate
            className="group inline-flex w-fit items-center gap-3 border-b border-border pb-2 text-xs font-bold transition-[gap,color] duration-200 hover:gap-5 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            Let’s talk about a project
            <ArrowUpRight
              aria-hidden="true"
              size={15}
              className="text-pine transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-5" data-animate>
            <p className="mb-2 text-[10px] font-bold tracking-[0.15em] text-foreground/60 sm:text-[11px]">
              AREAS OF EXPERTISE
            </p>
            <p className="m-0 max-w-[440px] text-sm leading-relaxed text-foreground/75">
              A cross-stack toolkit for building, testing, and shipping
              production software.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {expertiseAreas.map(({ title, icon: Icon, skills }, index) => (
              <article
                key={title}
                data-animate
                style={{
                  ["--reveal-delay" as string]: `${120 + index * 70}ms`,
                }}
                className="border border-border/70 bg-background/45 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-pine/35 hover:bg-background/75 hover:shadow-[0_14px_30px_rgba(32,39,32,0.05)]"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0 text-pine"
                    />
                    <h3 className="m-0 text-[13px] font-bold tracking-[0.01em] sm:text-sm">
                      {title}
                    </h3>
                  </div>

                  <span className="font-mono text-[10px] text-foreground/45">
                    0{index + 1}
                  </span>
                </div>

                <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-border/70 px-2 py-1.5 text-[11px] font-medium leading-none text-foreground/80 sm:text-xs"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>

      <SectionIndex
        number="02"
        className="bottom-7 left-6 md:bottom-[clamp(29px,5vh,52px)] md:left-[clamp(28px,8.4vw,138px)]"
      />

      <div
        data-animate
        className="absolute bottom-6 right-6 flex max-w-[calc(100%-9rem)] items-start gap-3 text-right md:bottom-[clamp(29px,5vh,52px)] md:right-[clamp(28px,8.4vw,138px)] md:max-w-[320px]"
      >
        <p className="m-0 text-xs leading-relaxed text-foreground/75 sm:text-sm">
          I’m exploring practical ways to bring AI and automation into the
          products I build.
        </p>
        <span className="grid size-9 shrink-0 place-items-center border border-pine/25 bg-background/50">
          <Sparkles aria-hidden="true" size={16} className="text-pine" />
        </span>
      </div>
    </section>
  );
}
