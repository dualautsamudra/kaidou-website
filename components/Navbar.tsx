import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Menu } from "lucide-react";

const menus = [
  "Home",
  "Program",
  "Gallery",
  "About",
  "FAQ",
  "Contact",
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/gallery/logo-kaidou.png"
            alt="SO Kaidou Gakuin"
            width={180}
            height={90}
            className="h-14 w-auto"
            priority
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {menus.map((menu) => (
            <a
              key={menu}
              href="#"
              className="text-sm font-medium tracking-wide transition-colors hover:text-red-600"
            >
              {menu}
            </a>
          ))}
        </div>

        {/* Desktop Action */}
        <div className="hidden md:flex items-center gap-4">

          {/* Language Switch */}
          <button
            className="
              rounded-md
              border
              px-3
              py-1.5
              text-sm
              font-medium
              hover:bg-muted
            "
          >
            ID | JP
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="flex items-center justify-center">
              <Menu className="h-6 w-6" />
            </SheetTrigger>

            <SheetContent side="right">
              <div className="mt-10 flex flex-col gap-6">

                {menus.map((menu) => (
                  <a
                    key={menu}
                    href="#"
                    className="text-base font-medium"
                  >
                    {menu}
                  </a>
                ))}

                <div className="border-t pt-6">

                  <button
                    className="
                      mb-4
                      w-full
                      rounded-md
                      border
                      px-3
                      py-2
                      text-left
                    "
                  >
                    Bahasa: ID
                  </button>

                  <ThemeToggle />

                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </nav>
  );
}   