import Image from "next/image";

export default function MenuSectionCard({ section, reverse = false }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 rounded-[2rem]  bg-white/80 p-5 shadow-soft backdrop-blur pt-0"
    >
      <div
        className={`grid gap-x-8 gap-y-0 lg:grid-cols-[0.9fr,1.1fr] lg:items-start ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative -mx-5 overflow-hidden rounded-t-[1.75rem] sm:mx-0 sm:rounded-[1.75rem]">
          <div className="absolute inset-0 bg-gradient-to-t  via-transparent to-transparent" />
          <div className="relative aspect-[7/5] md:aspect-[4/5]">
            <Image
              src={section.image}
              alt={section.title}
              fill
              className="object-cover w-full max-sm:max-h-64"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
         
        </div>

        <div>
          <div className="mb-5">
            <h2 className="font-display text-4xl text-ink sm:text-center">{section.title}</h2>
          </div>
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-ink/10" />
            <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-ember">
              {section.items.length} items
            </span>
            <span className="h-px flex-1 bg-ink/10" />
          </div>
          <div className="grid gap-4 sm:p-8">
            {section.items.map((item) => (
              <article
                key={`${section.id}-${item.name}`}
                className="rounded-[1.5rem] border border-ink/[0.08] bg-paper/[0.55] p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-2xl">
                    <h3 className="font-display text-2xl text-ink">{item.name}</h3>
                    {item.description.length ? (
                      <div className="mt-2 space-y-2 text-sm leading-6 text-ink/70">
                        {item.description.map((line) => (
                          <p key={`${item.name}-${line}`}>{line}</p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  {item.price ? (
                    <p className="shrink-0 text-lg font-semibold text-ember">
                      {item.price}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


