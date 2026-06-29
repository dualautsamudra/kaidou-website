"use client";

import Image from "next/image";
import { Building2, CheckCircle2, GraduationCap, Users } from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FadeIn from "../animations/FadeIn";

import { advantages } from "@/lib/about";

export default function AboutSection() {
  const t = useTranslations("about");
  const stats = useTranslations("stats");

  return (
    <Container id="about" className="bg-muted/30 py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/gallery/about.jpeg"
              alt="About SO Kaidou Gakuin"
              width={700}
              height={800}
              quality={90}
              sizes="(max-width:1024px)100vw,50vw"
              className="h-full w-full object-cover"
            />
          </div>
        </FadeIn>

        <div>
          <SectionTitle
            align="left"
            badge={t("badge")}
            title={t("title")}
            description={t("description")}
          />

          <div className="mt-10 grid grid-cols-3 gap-5">
            <div className="rounded-2xl border bg-background p-5 text-center shadow-sm">
              <Users className="mx-auto mb-3 h-8 w-8 text-red-600" />
              <h3 className="text-3xl font-bold">500+</h3>
              <p className="text-sm text-muted-foreground">{stats("alumni")}</p>
            </div>

            <div className="rounded-2xl border bg-background p-5 text-center shadow-sm">
              <Building2 className="mx-auto mb-3 h-8 w-8 text-red-600" />
              <h3 className="text-3xl font-bold">10+</h3>
              <p className="text-sm text-muted-foreground">
                {stats("partner")}
              </p>
            </div>

            <div className="rounded-2xl border bg-background p-5 text-center shadow-sm">
              <GraduationCap className="mx-auto mb-3 h-8 w-8 text-red-600" />
              <h3 className="text-3xl font-bold">2016</h3>
              <p className="text-sm text-muted-foreground">{stats("since")}</p>
            </div>
          </div>

          <FadeIn>
            <div className="mt-10 grid gap-4">
              {advantages.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-red-600" />

                  <span>{t(`advantages.${item.key}`)}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </Container>
  );
}
