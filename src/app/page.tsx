import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioFrame } from "@/components/portfolio/PortfolioFrame";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { PortfolioStage } from "@/components/portfolio/PortfolioStage";

export default function HomePage() {
  return (
    <>
      <a
        href="#home"
        className="fixed left-2 top-2 z-20 -translate-y-[150%] bg-foreground px-4 py-3 text-background transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-4 focus:outline-pine"
      >
        Skip to portfolio content
      </a>
      <PortfolioFrame>
        <PortfolioHeader />
        <PortfolioStage />
        <PortfolioFooter />
      </PortfolioFrame>
    </>
  );
}
