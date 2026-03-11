import Image from "next/image";

export default function GalleryStrip({ images }) {
  const allImages = [...images, ...images];

  return (
    <section className="overflow-hidden border-y border-gold/[0.15] bg-ink py-6">
      <div className="flex min-w-max gap-4 animate-marquee pr-4">
        {allImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="relative h-40 w-[16rem] shrink-0 overflow-hidden rounded-[1.75rem] border border-paper/10 sm:h-52 sm:w-[22rem]"
          >
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 256px, 352px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

