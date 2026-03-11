export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  dark = false,
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p
          className={`font-accent text-2xl ${
            dark ? "text-gold" : "text-ember"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 font-display text-4xl leading-tight sm:text-5xl ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 flex items-center gap-4 ${
          center ? "justify-center" : "justify-start"
        }`}
      >
        <span
          className={`h-px w-16 ${
            dark ? "bg-paper/30" : "bg-ink/[0.15]"
          }`}
        />
        <span className="h-2 w-2 rounded-full bg-gold" />
        <span
          className={`h-px w-16 ${
            dark ? "bg-paper/30" : "bg-ink/[0.15]"
          }`}
        />
      </div>
      {description ? (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg ${
            dark ? "text-paper/[0.72]" : "text-ink/70"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

