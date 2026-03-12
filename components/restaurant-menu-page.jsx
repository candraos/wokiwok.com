import PageHero from "@/components/page-hero";
import MenuCategoryNav from "@/components/menu-category-nav";
import MenuSectionCard from "@/components/menu-section-card";
import { deliveryPartners, siteMeta } from "@/data/site-content";

export default function RestaurantMenuPage({
  eyebrow,
  title,
  description,
  image,
  sections,
  sourceLabel = "asian_menu.html",
}) {
  const totalItems = sections.reduce(
    (count, section) => count + section.items.length,
    0,
  );

  return (
    <>
      {/* <PageHero
        eyebrow={eyebrow}
        title={title}
        image={image}
      /> */}

      

      <MenuCategoryNav sections={sections} />

      <section className="py-8 sm:py-10">
        <div className="container space-y-8">
          {sections.map((section, index) => (
            <MenuSectionCard
              key={section.id}
              section={section}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </section>
    </>
  );
}
