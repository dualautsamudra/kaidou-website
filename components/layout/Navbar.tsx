import Image from "next/image";
import { Menu } from "lucide-react";

import ThemeToggle from "../ThemeToggle";
import Container from "@/components/common/Container";

import { navigation } from "@/lib/navigation";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
  return (
    <nav
      className="
        sticky
        top-0
        z-50
        border-b
        border-border
        bg-background/90
        text-foreground
        shadow-sm
        backdrop-blur-xl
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
              key={item.label}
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
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Action */}
        <div className="hidden items-center gap-4 md:flex">

          {/* Translation */}
          <button
            className="
              rounded-lg
              border
              border-border
              bg-background
              px-3
              py-2
              text-sm
              font-medium
              text-foreground
              transition-all
              duration-300
              hover:bg-muted
            "
          >
            ID | JP
          </button>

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
                text-foreground
                transition-all
                duration-300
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
                    key={item.label}
                    href={item.href}
                    className="
                      text-base
                      font-medium
                      text-foreground
                      transition-colors
                      duration-300
                      hover:text-red-600
                    "
                  >
                    {item.label}
                  </a>
                ))}

                <div className="border-t border-border pt-6">

                  <button
                    className="
                      mb-4
                      w-full
                      rounded-lg
                      border
                      border-border
                      bg-background
                      px-3
                      py-2
                      text-left
                      text-sm
                      font-medium
                      text-foreground
                      transition-all
                      duration-300
                      hover:bg-muted
                    "
                  >
                    Bahasa : ID
                  </button>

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