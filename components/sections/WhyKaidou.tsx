"use client";

import { useTranslations } from "next-intl";
import {
  GraduationCap,
  Building2,
  Plane,
  Users,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FadeIn from "@/components/animations/FadeIn";

const features = [
  {
    key: "language",
    icon: GraduationCap,
  },
  {
    key: "partner",
    icon: Building2,
  },
  {
    key: "visa",
    icon: Plane,
  },
  {
    key: "alumni",
    icon: Users,
  },
];

export default function WhyKaidou() {
  const t = useTranslations("whyKaidou");

  return (
    <section
      id="why-kaidou"
      aria-labelledby="why-kaidou-title"
      className="py-24"
    >
      <Container>
        <SectionTitle
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <FadeIn key={feature.key}>
                <article className="rounded-2xl border bg-background p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50">
                    <Icon
                      aria-hidden="true"
                      className="h-7 w-7 text-red-600"
                    />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold">
                    {t(`${feature.key}.title`)}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t(`${feature.key}.description`)}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}