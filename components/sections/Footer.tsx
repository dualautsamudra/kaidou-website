import Image from "next/image";
import Link from "next/link";

import Container from "@/components/common/Container";
import { contact } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="border-t bg-zinc-950 text-white">
      <Container className="py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}
          <div>

            <Image
              src="/gallery/logo-kaidou.png"
              alt="SO Kaidou Gakuin"
              width={170}
              height={70}
              className="mb-5 h-auto w-auto"
            />

            <p className="leading-7 text-zinc-400">
              SO Kaidou Gakuin merupakan LPK yang berfokus pada
              Program Magang dan Tokutei Ginou Jepang sejak tahun 2016.
            </p>

          </div>

          {/* Menu */}
          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Menu
            </h3>

            <ul className="space-y-3 text-zinc-400">

              <li>
                <Link href="#home" className="hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link href="#program" className="hover:text-white">
                  Program
                </Link>
              </li>

              <li>
                <Link href="#gallery" className="hover:text-white">
                  Gallery
                </Link>
              </li>

              <li>
                <Link href="#about" className="hover:text-white">
                  About
                </Link>
              </li>

              <li>
                <Link href="#faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>

              <li>
                <Link href="#contact" className="hover:text-white">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Program */}
          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Program
            </h3>

            <ul className="space-y-3 text-zinc-400">

              <li>Program Magang Jepang</li>

              <li>Tokutei Ginou (SSW)</li>

              <li>Pelatihan Bahasa Jepang</li>

              <li>Persiapan Mensetsu</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Kontak
            </h3>

            <div className="space-y-4 text-zinc-400">

              <p>{contact.address}</p>

              <p>
                WhatsApp : +{contact.whatsapp}
              </p>

              <p>{contact.email}</p>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-12 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">

          © {new Date().getFullYear()} SO Kaidou Gakuin. All Rights Reserved.

        </div>

      </Container>
    </footer>
  );
}