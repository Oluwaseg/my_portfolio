"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/types/project";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { WorkSection } from "./WorkSection";

export function PortfolioStage({
  projects,
  projectsLoadError,
  projectsLoading = false,
}: {
  projects: Project[];
  projectsLoadError: boolean;
  projectsLoading?: boolean;
}) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    stage.dataset.revealReady = "true";

    const panels = stage.querySelectorAll<HTMLElement>("[data-section]");
    const navLinks = document.querySelectorAll<HTMLAnchorElement>("[data-nav]");

    const updateCurrentSection = () => {
      const activationPoint =
        stage.getBoundingClientRect().top + stage.clientHeight / 2;
      const activePanel = Array.from(panels).find((panel) => {
        const bounds = panel.getBoundingClientRect();
        return bounds.top <= activationPoint && bounds.bottom > activationPoint;
      });
      const currentSection = activePanel?.dataset.section;

      if (!currentSection) return;

      for (const link of navLinks) {
        if (link.dataset.nav === currentSection) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    };

    const revealPanel = (panel: HTMLElement) => {
      if (panel.dataset.revealed === "true") return;
      panel.dataset.revealed = "true";

      const items = panel.querySelectorAll<HTMLElement>("[data-animate]");
      items.forEach((item, index) => {
        if (!item.style.getPropertyValue("--reveal-delay")) {
          item.style.setProperty("--reveal-delay", `${index * 70}ms`);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) {
            continue;
          }

          revealPanel(entry.target);
        }
      },
      {
        root: stage,
        threshold: 0.18,
      },
    );

    const stageBounds = stage.getBoundingClientRect();
    panels.forEach((panel) => {
      const panelBounds = panel.getBoundingClientRect();
      const initiallyVisible =
        panelBounds.top < stageBounds.bottom &&
        panelBounds.bottom > stageBounds.top;

      panel.dataset.revealed = "false";
      if (initiallyVisible) {
        revealPanel(panel);
      } else {
        observer.observe(panel);
      }
    });

    stage.addEventListener("scroll", updateCurrentSection, { passive: true });
    updateCurrentSection();

    const internalLinks =
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    const handleInternalNavigation = (event: MouseEvent) => {
      const link = event.currentTarget;
      if (!(link instanceof HTMLAnchorElement)) return;

      const target = document.getElementById(link.hash.slice(1));
      if (!target || !stage.contains(target)) return;

      event.preventDefault();
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
        ? "instant"
        : "smooth";

      target.scrollIntoView({ behavior, block: "start" });
    };

    internalLinks.forEach((link) => {
      link.addEventListener("click", handleInternalNavigation);
    });

    return () => {
      observer.disconnect();
      stage.removeEventListener("scroll", updateCurrentSection);
      panels.forEach((panel) => {
        delete panel.dataset.revealed;
      });
      navLinks.forEach((link) => {
        link.removeAttribute("aria-current");
      });
      internalLinks.forEach((link) => {
        link.removeEventListener("click", handleInternalNavigation);
      });
    };
  }, []);

  return (
    <main
      ref={stageRef}
      id="portfolio-stage"
      aria-label="Portfolio sections"
      className="min-h-0 snap-y snap-mandatory scroll-smooth overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
    >
      <HeroSection />
      <AboutSection />
      <WorkSection
        projects={projects}
        projectsLoadError={projectsLoadError}
        projectsLoading={projectsLoading}
      />
      <ContactSection />
    </main>
  );
}
