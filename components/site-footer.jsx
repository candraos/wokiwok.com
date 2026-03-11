import Link from "next/link";

import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LocationIcon,
  PhoneIcon,
} from "@/components/icons";
import { siteMeta } from "@/data/site-content";

export default function SiteFooter() {
  return (
    <footer className="border-t border-gold/[0.15] bg-ink text-paper">
      <div className="container grid gap-10 py-12 lg:grid-cols-[1.15fr,0.85fr]">
        <div>
          <p className="font-accent text-2xl text-gold">WokiWok</p>
          <h2 className="mt-3 font-display text-4xl">Asian food, made to order.</h2>
          <p className="mt-4 max-w-2xl text-paper/70">
            Visit us in Paralimni, call for takeaway, or order online through
            Foody and Wolt.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={siteMeta.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/[0.15] text-paper transition hover:border-gold hover:text-gold"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={siteMeta.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/[0.15] text-paper transition hover:border-gold hover:text-gold"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-paper/10 bg-white/5 p-5">
            <div className="flex items-center gap-3 text-gold">
              <LocationIcon className="h-5 w-5" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-paper/[0.55]">
                Location
              </p>
            </div>
            <p className="mt-3 text-sm leading-6 text-paper/75">{siteMeta.address}</p>
          </div>
          <div className="rounded-[1.5rem] border border-paper/10 bg-white/5 p-5">
            <div className="flex items-center gap-3 text-gold">
              <PhoneIcon className="h-5 w-5" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-paper/[0.55]">
                Orders
              </p>
            </div>
            <a
              href={siteMeta.phoneLink}
              className="mt-3 block text-sm text-paper/75 transition hover:text-gold"
            >
              {siteMeta.phoneLabel}
            </a>
            <a
              href={siteMeta.emailLink}
              className="mt-2 block text-sm text-paper/75 transition hover:text-gold"
            >
              {siteMeta.emailLabel}
            </a>
          </div>
          <div className="rounded-[1.5rem] border border-paper/10 bg-white/5 p-5 sm:col-span-2">
            <div className="flex items-center gap-3 text-gold">
              <ClockIcon className="h-5 w-5" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-paper/[0.55]">
                Hours
              </p>
            </div>
            <p className="mt-3 text-sm leading-6 text-paper/75">{siteMeta.hours}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container flex flex-col gap-3 py-5 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} WokiWok Paralimni.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="transition hover:text-gold">
              Privacy Policy
            </Link>
            <a href={siteMeta.foody} className="transition hover:text-gold">
              Foody
            </a>
            <a href={siteMeta.wolt} className="transition hover:text-gold">
              Wolt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}



