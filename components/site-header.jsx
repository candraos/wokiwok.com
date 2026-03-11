"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navigationLinks, siteMeta } from "@/data/site-content";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/icons";

function isActiveLink(pathname, href) {
  if (href.includes("#")) {
    return false;
  }

  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/[0.15] bg-paper/90 backdrop-blur">
      <div className="container flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
            <Image
              src="/image/wokiwok-logo.jpg"
              alt="WokiWok logo"
              fill
              className="object-cover"
              sizes="56px"
              priority
            />
          </div>
          <div>
            <p className="font-display text-2xl text-ink">{siteMeta.name}</p>
            <p className="text-xs uppercase tracking-[0.26em] text-ink/[0.45]">
              Asian Food Paralimni
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navigationLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-ink text-paper"
                    : "text-ink/75 hover:bg-white hover:text-ember"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a
            href={siteMeta.phoneLink}
            className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-paper transition hover:bg-ink"
          >
            <PhoneIcon className="h-4 w-4" />
            Call to order
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-white text-ink lg:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-ink/10 bg-paper/95 lg:hidden">
          <div className="container flex flex-col gap-2 py-4">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-ink transition hover:text-ember"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={siteMeta.phoneLink}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-ember px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-paper"
            >
              <PhoneIcon className="h-4 w-4" />
              Call to order
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
