import Image from "next/image";
import Link from "next/link";

import ContactForm from "@/components/contact-form";
import GalleryStrip from "@/components/gallery-strip";
import HeroSlideshow from "@/components/hero-slideshow";
import {
  ArrowRightIcon,
  ClockIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons";
import SectionHeading from "@/components/section-heading";
import {
  aboutStory,
  deliveryPartners,
  galleryImages,
  heroSlides,
  menuHighlights,
  siteMeta,
  specialItems,
  visitCards,
} from "@/data/site-content";

export const metadata = {
  title: "Home",
};

function HighlightAction({ item }) {
  const className =
    "mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-ember transition hover:text-ink";

  if (item.external) {
    return (
      <a
        href={item.actionHref}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {item.actionLabel}
        <ArrowRightIcon className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link href={item.actionHref} className={className}>
      {item.actionLabel}
      <ArrowRightIcon className="h-4 w-4" />
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSlideshow images={heroSlides}>
        <div className="grid gap-10 lg:grid-cols-[1.15fr,0.85fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="font-accent text-3xl text-gold sm:text-4xl">WokiWok</p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-paper text-shadow-soft sm:text-6xl lg:text-7xl">
              Asian cuisine in Paralimni, built for flavor, comfort, and fast
              takeaway.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/[0.78]">
              Order directly, pick up in store, or get your favorite dishes
              delivered through Foody and Wolt. WokiWok brings classic Asian
              comfort food and house favorites together under one roof.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4">
              <Link
                href="/wok-menu"
                className="inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-paper transition hover:bg-paper hover:text-ink"
              >
                View wok menu
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/sushi-menu"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-paper"
              >
                View sushi menu
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={siteMeta.phoneLink}
                className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-paper transition hover:bg-paper hover:text-ink"
              >
                <PhoneIcon className="h-4 w-4" />
                Call to order
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:max-w-xl sm:grid-cols-2">
              {deliveryPartners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center rounded-[1.75rem] border border-paper/[0.15] bg-white/10 p-5 backdrop-blur transition hover:border-gold/40 hover:bg-white/[0.15]"
                >
                  <div className="relative h-10 w-32">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain"
                      sizes="128px"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-paper/[0.15] bg-ink/[0.45] p-6 shadow-panel backdrop-blur sm:p-8">
            <div className="relative mb-6 h-20 w-20 overflow-hidden rounded-3xl border border-paper/10 bg-white/10">
              <Image
                src="/image/wokiwok-logo.jpg"
                alt="WokiWok"
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/50">
              Visit WokiWok
            </p>
            <div className="mt-6 space-y-5">
              <div className="flex gap-4">
                <LocationIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-paper/[0.45]">
                    Address
                  </p>
                  <p className="mt-2 text-paper/[0.78]">{siteMeta.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-paper/[0.45]">
                    Opening hours
                  </p>
                  <p className="mt-2 text-paper/[0.78]">{siteMeta.hours}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MailIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-paper/[0.45]">
                    Orders
                  </p>
                  <a
                    href={siteMeta.phoneLink}
                    className="mt-2 block text-paper/[0.78] transition hover:text-gold"
                  >
                    {siteMeta.phoneLabel}
                  </a>
                  <a
                    href={siteMeta.emailLink}
                    className="mt-1 block text-paper/[0.78] transition hover:text-gold"
                  >
                    {siteMeta.emailLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </HeroSlideshow>

      <section id="about" className="py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-[0.95fr,1.05fr] lg:items-center">
          <div className="relative left-1/2 w-screen -translate-x-1/2 sm:left-auto sm:w-auto sm:translate-x-0">
            <div className="absolute -left-6 -top-8 hidden h-28 w-28 rounded-full bg-gold/20 blur-2xl sm:block" />
            <div className="absolute -right-6 bottom-8 hidden h-24 w-24 rounded-full bg-ember/10 blur-2xl sm:block" />
            <div className="relative overflow-hidden sm:rounded-[2rem] sm:w-full">
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/5] sm:rounded-[1.5rem]">
                <Image
                  src={aboutStory.image}
                  alt="WokiWok interior and food styling"
                  fill
                  className="object-cover"
                  sizes="w-full"
                />
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={aboutStory.eyebrow}
              title={aboutStory.title}
              description={aboutStory.description}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/[0.45]">
                  Delivery ready
                </p>
                <p className="mt-3 text-sm leading-6 text-ink/70">
                  Order from Foody or Wolt, or call us directly for takeaway.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/[0.45]">
                  House favorites
                </p>
                <p className="mt-3 text-sm leading-6 text-ink/70">
                  Korean chicken, nigiri, pad thai, curries, and wok classics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark-radial py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Menu"
            center
            dark
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {menuHighlights.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-[2rem] border border-paper/10 bg-white/[0.08] backdrop-blur"
              >
                <div className="grid gap-0 md:grid-cols-[0.95fr,1.05fr]">
                  <div className="relative min-h-72">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 28vw"
                    />
                  </div>
                  <div className="p-7">
                    
                    <h3 className="mt-3 font-display text-4xl text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-paper/70">
                      {item.description}
                    </p>
                    <HighlightAction item={item} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Special items"
            title="A few dishes the original homepage already put front and center."
            description="Instead of carrying over the old Bootstrap cards, these are rebuilt as reusable content cards with cleaner spacing and stronger image treatment."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {specialItems.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl text-ink">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-ink/70">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GalleryStrip images={galleryImages} /> */}

      <section id="contact" className="py-20 sm:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.95fr,1.05fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Contact us"
                />
              <div className="mt-8 overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft">
                <iframe
                  title="WokiWok map"
                  src={siteMeta.mapEmbed}
                  className="h-[24rem] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div>
              <ContactForm email={siteMeta.emailLabel} />
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {visitCards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-[1.75rem] border border-ink/10 bg-white/80 p-6 shadow-soft"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/[0.45]">
                  {card.title}
                </p>
                {index === 2 ? (
                  <div className="mt-3 text-base leading-7 text-ink/75">
                    <a
                      href={siteMeta.phoneLink}
                      className="transition hover:text-ember"
                    >
                      {siteMeta.phoneLabel}
                    </a>
                    <span className="text-ink/35"> | </span>
                    <a
                      href={siteMeta.emailLink}
                      className="transition hover:text-ember"
                    >
                      {siteMeta.emailLabel}
                    </a>
                  </div>
                ) : (
                  <p className="mt-3 text-base leading-7 text-ink/75">
                    {card.value}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}


