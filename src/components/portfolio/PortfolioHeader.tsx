import { ArrowUpRight } from "lucide-react";

const getLinks = (projectCount: number) => [
  {
    href: "#work",
    label: "Work",
    count: String(projectCount).padStart(2, "0"),
  },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Let’s talk", contact: true },
];

export function PortfolioHeader({ projectCount }: { projectCount: number }) {
  const links = getLinks(projectCount);

  return (
    <header className="relative z-10 grid h-[78px] grid-cols-[1fr_1fr_1fr] items-center border-b border-border bg-background px-[clamp(22px,4.2vw,68px)] max-[900px]:grid-cols-[1fr_auto] max-[620px]:h-[62px] max-[620px]:grid-cols-[auto_1fr] max-[620px]:px-[17px]">
      <a
        href="#home"
        aria-label="Samuel Oluwasegun, home"
        className="flex w-fit items-center gap-3 whitespace-nowrap max-[620px]:gap-1.5"
      >
        <span className="font-heading text-[32px] italic leading-none tracking-[-0.08em] max-[620px]:text-[28px]">
          a<span className="text-pine">.</span>
        </span>
        <span className="text-[13px] font-bold tracking-[0.12em] max-[620px]:text-[10px]">
          SAMUEL OLUWASEGUN
        </span>
        <span className="sr-only">, home</span>
      </a>

      <p className="flex items-center justify-self-center whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] text-foreground/75 max-[900px]:hidden">
        <span
          aria-hidden="true"
          className="mr-[7px] size-[6px] rounded-full bg-citron"
        />
        FULLSTACK DEVELOPER
        <span className="px-[7px] text-foreground/75">/</span>
        OGUN, NIGERIA
      </p>

      <nav aria-label="Main navigation" className="justify-self-end">
        <ul className="flex items-center gap-[clamp(16px,2.6vw,40px)] text-[13px] font-semibold max-[620px]:gap-[10px] max-[620px]:text-[11px]">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-nav={link.href.slice(1)}
                aria-label={
                  link.count
                    ? `${link.label}, ${link.count} projects`
                    : undefined
                }
                className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine aria-[current=location]:text-pine ${
                  link.contact
                    ? "rounded-[1px] border border-border px-[14px] py-[10px] max-[620px]:px-2 max-[620px]:py-2"
                    : ""
                }`}
              >
                {link.label}
                {link.count && (
                  <span className="ml-[3px] text-[11px] font-semibold text-foreground/75 max-[620px]:hidden">
                    {link.count}
                  </span>
                )}
                {link.contact && (
                  <ArrowUpRight
                    aria-hidden="true"
                    size={13}
                    strokeWidth={1.6}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
