import Image from "next/image";

export default function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-gold/[0.15] bg-dark-radial">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover opacity-20"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
      <div className="container relative py-24 sm:py-28">
        <div className="max-w-3xl">
          <p className="font-accent text-2xl text-gold">{eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-paper sm:text-6xl">
            {title}
          </h1>
         
        </div>
      </div>
    </section>
  );
}

