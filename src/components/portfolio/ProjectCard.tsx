"use client";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Images,
  Play,
  X,
} from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  index?: number;
  variant?: "default" | "featured";
};

type ProjectMediaItem =
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "video";
      src: string;
      poster?: string;
      alt: string;
    };

function ProjectVisual({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const images = (project.images ?? []).filter(Boolean);

  const media: ProjectMediaItem[] = [
    ...images.map((src, index) => ({
      type: "image" as const,
      src,
      alt: `${project.title} screenshot ${index + 1}`,
    })),
    ...(project.video
      ? [
          {
            type: "video" as const,
            src: project.video,
            poster: images[0],
            alt: `${project.title} project video`,
          },
        ]
      : []),
  ];

  const thumbnails = images.slice(0, 4);
  const currentMedia = media[activeIndex];

  function moveGallery(direction: -1 | 1) {
    setActiveIndex(
      (current) => (current + direction + media.length) % media.length,
    );
  }

  if (media.length === 0) {
    const isCli = project.category.toLowerCase().includes("cli");

    return (
      <div
        role="img"
        aria-label={`${project.title}, ${project.category} project`}
        className="relative grid aspect-video place-items-center overflow-hidden bg-frame/70"
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-dashed border-foreground/20 sm:inset-6"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-12 size-52 rounded-full border border-pine/20"
        />

        <div className="relative flex max-w-[80%] flex-col items-center gap-3 text-center">
          <Code2
            aria-hidden="true"
            size={26}
            strokeWidth={1.5}
            className={isCli ? "text-pine" : "text-pine/75"}
          />
          <span className="font-heading text-xl text-foreground/80 sm:text-2xl">
            {project.title}
          </span>
          <span className="text-[10px] font-bold tracking-[0.12em] text-muted-text">
            {project.category.toUpperCase()}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(nextOpen) => {
        setIsOpen(nextOpen);
        if (nextOpen) setActiveIndex(0);
      }}
    >
      <DialogTrigger
        type="button"
        aria-label={`Open project gallery for ${project.title}, ${media.length} ${
          media.length === 1 ? "item" : "items"
        }`}
        className="group/media relative block aspect-video w-full overflow-hidden bg-frame text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(32,39,32,0.18),transparent_45%)] opacity-0 transition-opacity duration-300 group-hover/media:opacity-100"
        />
        {thumbnails.length > 0 ? (
          <div
            className={`grid h-full w-full gap-1 ${
              thumbnails.length === 2
                ? "grid-cols-2"
                : "grid-cols-2 grid-rows-2"
            }`}
          >
            {thumbnails.map((src, imageIndex) => {
              const isOnlyImage = thumbnails.length === 1;
              const firstOfThree = thumbnails.length === 3 && imageIndex === 0;
              const isLastThumbnail = imageIndex === thumbnails.length - 1;

              return (
                <div
                  key={`${project._id}-thumbnail-${imageIndex}`}
                  className={[
                    "relative min-h-0 min-w-0 overflow-hidden",
                    isOnlyImage ? "col-span-2 row-span-2" : "",
                    firstOfThree ? "row-span-2" : "",
                  ].join(" ")}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/media:scale-[1.035] motion-reduce:transition-none"
                  />

                  {isLastThumbnail && media.length > 1 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/30 bg-background/95 px-2.5 py-1.5 text-[10px] font-bold text-foreground shadow-sm">
                      {project.video && <Play aria-hidden="true" size={11} />}
                      <Images aria-hidden="true" size={12} />
                      VIEW {media.length} ITEMS
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative grid h-full place-items-center overflow-hidden bg-pine text-background">
            <div
              aria-hidden="true"
              className="absolute inset-5 border border-background/25"
            />
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-20 size-64 rounded-full border border-citron/35"
            />
            <span className="relative grid size-14 place-items-center rounded-full border border-citron/55 bg-background/10">
              <Play
                aria-hidden="true"
                size={20}
                fill="currentColor"
                className="translate-x-0.5"
              />
            </span>
            <span className="absolute bottom-5 text-[10px] font-bold tracking-[0.16em]">
              PLAY PROJECT VIDEO
            </span>
          </div>
        )}

        {media.length === 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/30 bg-background/95 px-2.5 py-1.5 text-[10px] font-bold text-foreground shadow-sm">
            {currentMedia?.type === "video" ? (
              <Play aria-hidden="true" size={11} />
            ) : (
              <Images aria-hidden="true" size={12} />
            )}
            VIEW {currentMedia?.type === "video" ? "VIDEO" : "IMAGE"}
          </span>
        )}
      </DialogTrigger>

      <DialogContent className="flex h-dvh w-screen max-w-none flex-col gap-0 overflow-hidden rounded-none border-0 bg-background p-0 shadow-2xl [&>button:last-child]:hidden sm:h-[94dvh] sm:w-[96vw] sm:max-w-[1600px] sm:rounded-xl sm:border">
        <header className="relative z-10 flex min-h-[68px] shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-4 py-3 sm:min-h-[76px] sm:px-7">
          <div className="min-w-0">
            <DialogTitle className="truncate font-heading text-lg sm:text-2xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs text-muted-text sm:text-sm">
              {currentMedia?.type === "video"
                ? "Project video"
                : currentMedia?.alt}
            </DialogDescription>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-3">
            <span className="font-mono text-xs text-muted-text sm:text-sm">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(media.length).padStart(2, "0")}
            </span>

            <DialogClose
              type="button"
              aria-label="Close project gallery"
              className="grid size-10 shrink-0 place-items-center border border-border bg-background text-foreground transition-colors hover:bg-frame focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:hidden"
            >
              <X aria-hidden="true" size={18} />
            </DialogClose>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-frame/70 p-2 sm:p-6">
          {currentMedia?.type === "video" ? (
            <video
              key={currentMedia.src}
              className="h-full max-h-full w-full bg-black object-contain"
              controls
              playsInline
              preload="metadata"
              poster={currentMedia.poster}
              aria-label={currentMedia.alt}
            >
              <source src={currentMedia.src} />
              Your browser does not support video playback.
            </video>
          ) : currentMedia ? (
            <img
              key={currentMedia.src}
              src={currentMedia.src}
              alt={currentMedia.alt}
              className="h-full max-h-full w-full object-contain"
            />
          ) : null}

          {media.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => moveGallery(-1)}
                aria-label="Previous project media"
                className="absolute left-3 grid size-11 place-items-center border border-border bg-background/95 text-foreground shadow-md transition-colors hover:bg-citron focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:left-6 sm:size-12"
              >
                <ChevronLeft aria-hidden="true" size={22} />
              </button>

              <button
                type="button"
                onClick={() => moveGallery(1)}
                aria-label="Next project media"
                className="absolute right-3 grid size-11 place-items-center border border-border bg-background/95 text-foreground shadow-md transition-colors hover:bg-citron focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:right-6 sm:size-12"
              >
                <ChevronRight aria-hidden="true" size={22} />
              </button>
            </>
          )}
        </div>

        {media.length > 1 && (
          <div className="flex max-h-[88px] shrink-0 snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scrollbar-none border-t border-border bg-background p-3 sm:px-5">
            {media.map((item, mediaIndex) => (
              <button
                key={`${item.type}-${item.src}`}
                type="button"
                onClick={() => setActiveIndex(mediaIndex)}
                aria-label={`Show ${item.type} ${mediaIndex + 1} of ${media.length}`}
                aria-current={activeIndex === mediaIndex ? "true" : undefined}
                className={`relative h-14 w-20 shrink-0 snap-start overflow-hidden border-2 bg-frame sm:h-16 sm:w-24 ${
                  activeIndex === mediaIndex
                    ? "border-pine"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                {item.type === "image" ? (
                  <img
                    src={item.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : item.poster ? (
                  <>
                    <img
                      src={item.poster}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 grid place-items-center bg-foreground/25 text-white">
                      <Play aria-hidden="true" size={15} fill="currentColor" />
                    </span>
                  </>
                ) : (
                  <span className="grid h-full place-items-center bg-pine text-background">
                    <Play aria-hidden="true" size={15} fill="currentColor" />
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function ProjectCard({
  project,
  index = 0,
  variant = "default",
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isFeatured = variant === "featured";
  const technologies = project.technologies ?? [];
  const maxTechnologies = isFeatured ? 8 : 5;
  const visibleTechnologies = technologies.slice(0, maxTechnologies);
  const remainingTechnologies =
    technologies.length - visibleTechnologies.length;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 4.5;
    const rotateX = (0.5 - y) * 4.5;
    card.style.setProperty("--card-tilt-x", `${rotateY.toFixed(2)}deg`);
    card.style.setProperty("--card-tilt-y", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--card-glow-x", `${(x * 100).toFixed(2)}%`);
    card.style.setProperty("--card-glow-y", `${(y * 100).toFixed(2)}%`);
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--card-tilt-x", "0deg");
    card.style.setProperty("--card-tilt-y", "0deg");
    card.style.setProperty("--card-glow-x", "50%");
    card.style.setProperty("--card-glow-y", "35%");
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-animate
      style={{
        ["--reveal-delay" as string]: `${Math.min(index, 6) * 90}ms`,
        ["--card-tilt-x" as string]: "0deg",
        ["--card-tilt-y" as string]: "0deg",
        ["--card-glow-x" as string]: "50%",
        ["--card-glow-y" as string]: "35%",
      }}
      className={`project-3d-card group min-w-0 border border-border/70 bg-background/60 p-3 transition-[transform,border-color,background-color,box-shadow,opacity] duration-500 hover:border-pine/40 hover:bg-background/90 hover:shadow-[0_22px_60px_rgba(32,39,32,0.1)] sm:p-4 ${
        isFeatured ? "lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:gap-6" : ""
      }`}
    >
      <span aria-hidden="true" className="project-3d-glow" />
      <div className={isFeatured ? "lg:flex lg:items-center" : ""}>
        <ProjectVisual project={project} />
      </div>

      <div
        className={
          isFeatured ? "lg:flex lg:flex-col lg:justify-center lg:py-3" : ""
        }
      >
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.featured && (
            <span className="bg-citron/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-pine">
              Featured
            </span>
          )}

          {project.category && (
            <span className="border border-border px-2.5 py-1 text-[10px] font-semibold text-foreground/75">
              {project.category}
            </span>
          )}

          {project.status && (
            <span className="text-[11px] font-medium capitalize text-muted-text">
              {project.status.replace("-", " ")}
            </span>
          )}

          <span className="ml-auto font-mono text-[10px] text-muted-text">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3
          className={`mb-0 mt-3 font-heading leading-tight tracking-[-0.02em] ${
            isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`mb-0 mt-2 text-sm leading-[1.75] text-foreground/75 ${
            isFeatured ? "" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        {technologies.length > 0 && (
          <ul
            aria-label={`${project.title} technologies`}
            className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0"
          >
            {visibleTechnologies.map((technology) => (
              <li
                key={`${project._id}-${technology}`}
                className="border border-border/80 bg-background/70 px-2 py-1.5 text-[11px] font-medium text-foreground/75"
              >
                {technology}
              </li>
            ))}

            {remainingTechnologies > 0 && (
              <li className="px-1 py-1.5 text-[11px] font-semibold text-muted-text">
                +{remainingTechnologies} more
              </li>
            )}
          </ul>
        )}

        {project.tags && project.tags.length > 0 && (
          <p className="mb-0 mt-3 text-xs text-muted-text">
            {project.tags.slice(0, 4).join(" · ")}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-border/70 pt-4">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-pine transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              Live demo
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          )}

          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-foreground/70 transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              Source code
              <ExternalLink aria-hidden="true" size={13} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
