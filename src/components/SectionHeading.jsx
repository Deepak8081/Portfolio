import { BlurFade } from "./ui/blur-fade";

export default function SectionHeading({ eyebrow, title }) {
  const cleanLabel = eyebrow
    ? eyebrow.replace(/^\d+\s*[—-]\s*/i, "").trim()
    : "";

  return (
    <BlurFade
      inView
      direction="up"
      offset={12}
      duration={0.5}
      blur="6px"
      className="mb-8 md:mb-10 relative"
    >
      {cleanLabel && (
        <p className="text-[13px] font-medium text-slate-400 mb-2">
          {cleanLabel}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
        {title}
      </h2>
    </BlurFade>
  );
}
