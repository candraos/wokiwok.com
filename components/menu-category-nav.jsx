export default function MenuCategoryNav({ sections }) {
  return (
    <div className="sticky top-[4.5rem] z-30 border-y border-gold/[0.15] bg-paper/[0.85] py-4 backdrop-blur">
      <div className="container overflow-x-auto">
        <div className="flex min-w-max gap-3">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-gold hover:text-ember"
            >
              {section.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

