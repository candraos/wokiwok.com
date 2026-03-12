import Image from "next/image";

import MenuCategoryNav from "@/components/menu-category-nav";
import PageHero from "@/components/page-hero";
import SectionHeading from "@/components/section-heading";
import { siteMeta } from "@/data/site-content";

function SushiMenuItem({ item }) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-radial">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover opacity-90"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-3xl text-paper">{item.name}</h3>
            {item.spicy ? (
              <span className="rounded-full bg-ember px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-paper">
                Spicy
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          {item.prices.map((price) => (
            <span
              key={`${item.name}-${price}`}
              className="rounded-full bg-paper px-3 py-1 text-sm font-semibold text-ember"
            >
              {price}
            </span>
          ))}
        </div>
        <div className="space-y-3 text-sm leading-6 text-ink/75">
          {item.descriptions.map((description) => (
            <p key={`${item.name}-${description}`}>{description}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

function SushiSection({ section }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 rounded-[2rem] border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8"
    >
      <SectionHeading title={section.title} />
      {"groups" in section && section.groups ? (
        <div className="mt-10 space-y-10">
          {section.groups.map((group) => (
            <div key={`${section.id}-${group.title}`}>
              <h3 className="font-display text-3xl text-ink">{group.title}</h3>
              <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {group.items.map((item) => (
                  <SushiMenuItem key={`${group.title}-${item.name}`} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {section.items.map((item) => (
            <SushiMenuItem key={`${section.id}-${item.name}`} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function SushiMenuPage({ sections }) {
  const totalItems = sections.reduce((count, section) => {
    if ("groups" in section && section.groups) {
      return (
        count +
        section.groups.reduce((groupCount, group) => groupCount + group.items.length, 0)
      );
    }

    return count + section.items.length;
  }, 0);

  return (
    <>
      {/* <PageHero
        eyebrow="Sushi menu"
        title="The full WokiWok sushi menu."
        image="/image/sushi/sushi/sushi%20photos%202025-18-min.png"
      /> */}

     

      <MenuCategoryNav sections={sections} />

      <section className="py-8 sm:py-10">
        <div className="container space-y-8">
          {sections.map((section) => (
            <SushiSection key={section.id} section={section} />
          ))}
        </div>
      </section>
    </>
  );
}
