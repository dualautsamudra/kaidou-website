"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";

import Container from "@/components/common/Container";

import { navigation } from "@/lib/navigation";

const ThemeToggle = dynamic(
  () => import("@/components/ThemeToggle"),
  {
    ssr: false,
  }
);

const LanguageToggle = dynamic(
  () => import("@/components/LanguageToggle"),
  {
    ssr: false,
  }
);

export default function Navbar() {
  const t = useTranslations("navbar");

  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="#home"
          className="flex items-center"
        >
          <Image
            src="/gallery/logo-kaidou.png"
            alt="SO Kaidou Gakuin"
            width={180}
            height={80}
            priority
            quality={75}
            className="h-14 w-auto"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-current={
                item.href === "#home"
                  ? "page"
                  : undefined
              }
              className="text-sm font-medium transition-colors hover:text-red-600"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border p-2 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <X
              aria-hidden="true"
              className="h-5 w-5"
            />
          ) : (
            <Menu
              aria-hidden="true"
              className="h-5 w-5"
            />
          )}
        </button>
      </Container>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t bg-background md:hidden"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <Container className="flex flex-col gap-6 py-6">
            {navigation.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={
                  item.href === "#home"
                    ? "page"
                    : undefined
                }
                className="font-medium transition hover:text-red-600"
              >
                {t(item.key)}
              </a>
            ))}

            <div className="flex items-center gap-3 border-t pt-5">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}