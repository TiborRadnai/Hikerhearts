interface WatermarkHeadingProps {
  watermark: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function WatermarkHeading({
  watermark,
  title,
  subtitle,
  align = "center",
}: WatermarkHeadingProps) {
  return (
    <div
      className={`relative flex flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      } py-6`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-editorial italic text-5xl sm:text-7xl md:text-8xl text-ink/[0.045] tracking-tight leading-none whitespace-nowrap"
      >
        {watermark}
      </span>

      <h2 className="relative -mt-6 sm:-mt-9 md:-mt-11 font-editorial italic text-3xl sm:text-4xl md:text-[42px] text-ink font-normal tracking-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 max-w-md text-xs sm:text-sm uppercase tracking-[0.2em] text-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}