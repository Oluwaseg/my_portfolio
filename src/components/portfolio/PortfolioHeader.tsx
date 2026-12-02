import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const getLinks = (projectCount: number) => [
  { href: "#about", label: "About" },
  {
    href: "#work",
    label: "Work",
    count: String(projectCount).padStart(2, "0"),
  },
  { href: "#contact", label: "Let’s talk", contact: true },
];

export function PortfolioHeader({
  projectCount,
}: {
  projectCount: number;
}) {
  const links = getLinks(projectCount);

  return (
    <header className="relative z-10 grid h-[78px] grid-cols-[1fr_1fr_1fr] items-center border-b border-border bg-background px-[clamp(22px,4.2vw,68px)] max-[900px]:grid-cols-[1fr_auto] max-[620px]:h-[62px] max-[620px]:grid-cols-[auto_1fr] max-[620px]:px-[17px]">
      <a
        href="#home"
        aria-label="Samuel Oluwasegun, home"
        className="flex w-fit items-center gap-3 whitespace-nowrap max-[620px]:gap-1.5"
      >
        <Image
          src="/logo.png"
          alt=""
          width={40}
          height={40}
          priority
          className="size-10 shrink-0 object-contain max-[620px]:size-[30px]"
        />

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
  className={`group relative inline-flex items-center gap-1 whitespace-nowrap font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine ${
    link.contact
      ? "rounded-[1px] border border-border px-[14px] py-[10px] hover:border-pine hover:text-pine aria-[current=location]:border-pine aria-[current=location]:bg-citron/40 aria-[current=location]:text-pine max-[620px]:px-2 max-[620px]:py-2"
      : "px-2 py-2 after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-pine after:transition-transform after:duration-200 hover:text-pine hover:after:scale-x-100 aria-[current=location]:bg-citron/30 aria-[current=location]:font-bold aria-[current=location]:text-pine aria-[current=location]:after:scale-x-100"
  }`}
>
  {link.label}

  {link.count && (
    <span className="ml-[3px] text-[11px] font-semibold text-foreground/60 max-[620px]:hidden">
      {link.count}
    </span>
  )}

  {link.contact && (
    <ArrowUpRight
      aria-hidden="true"
      size={13}
      strokeWidth={1.8}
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