export function SectionIndex({
  number,
  className = "",
}: {
  number: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute bottom-[clamp(26px,5vh,52px)] left-[clamp(28px,8.4vw,138px)] flex items-center gap-[9px] text-[10px] font-semibold tracking-[0.08em] text-foreground/75 max-[900px]:left-[6vw] max-[620px]:bottom-6 max-[620px]:left-6 ${className}`}
    >
      <span>{number}</span>
      <span className="h-px w-[27px] bg-border" />
      <span>04</span>
    </div>
  );
}
