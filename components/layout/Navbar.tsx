"use client";

import Image from "next/image";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import LanguageToggle from "../LanguageToggle";
import ThemeToggle from "../ThemeToggle";
import Container from "@/components/common/Container";
import { navigation } from "@/lib/navigation";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
  const t = useTranslations("navbar");

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        border-b
        border-border
        bg-background/90
        backdrop-blur-xl
        shadow-sm
        supports-[backdrop-filter]:bg-background/70
      "
    >
      <Container className="flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center"
        >
          <Image
            src="/gallery/logo-kaidou.png"
            alt="SO Kaidou Gakuin"
            width={180}
            height={90}
            priority
            className="h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="
                text-sm
                font-medium
                text-foreground
                transition-colors
                duration-300
                hover:text-red-600
              "
            >
              {t(item.key)}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
<LanguageToggle />

          <ThemeToggle />
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              className="
                inline-flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                border
                border-border
                bg-background
                transition
                hover:bg-muted
              "
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-background text-foreground"
            >
              <div className="mt-10 flex flex-col gap-6">
                {navigation.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    className="
                      text-base
                      font-medium
                      text-foreground
                      transition-colors
                      hover:text-red-600
                    "
                  >
                    {t(item.key)}
                  </a>
                ))}

                <div className="border-t border-border pt-6">
<LanguageToggle />

                  <ThemeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </nav>
  );
}