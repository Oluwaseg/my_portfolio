import type { ReactNode } from "react";

export function PortfolioFrame({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-[clamp(10px,1.6vw,24px)] grid grid-rows-[62px_minmax(0,1fr)_36px] overflow-hidden border border-[#c9c1b5] bg-background text-foreground selection:bg-clay selection:text-foreground max-[620px]:inset-2 min-[621px]:grid-rows-[78px_minmax(0,1fr)_43px]">
      {children}
    </div>
  );
}
