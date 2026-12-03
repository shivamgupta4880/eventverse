import Reveal from "./Reveal";

interface Props {
  eyebrow: string;
  /** Plain white. Pass `accent` to colour one word cyan; gradients are reserved for the hero H1. */
  title: string;
  accent?: string;
  description?: string;
  id?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ eyebrow, title, accent, description, id, align = "center" }: Props) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  const parts = accent ? title.split(accent) : [title];
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="font-display text-[28px] font-bold leading-[1.1] tracking-tight text-white sm:text-[40px]">
        {accent ? (
          <>
            {parts[0]}
            <span className="text-neon-cyan">{accent}</span>
            {parts.slice(1).join(accent)}
          </>
        ) : (
          title
        )}
      </h2>
      {description && <p className="text-base leading-relaxed text-white/70">{description}</p>}
    </Reveal>
  );
}
