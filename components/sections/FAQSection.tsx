"use client";

import { useTranslations } from "next-intl";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordian";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

import { faqs } from "@/lib/faq";

export default function FAQSection() {
  const t = useTranslations("faq");

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-muted/30 py-24"
    >
      <Container>
        <div className="mx-auto max-w-4xl">
          <SectionTitle
            badge={t("badge")}
            title={t("title")}
            description={t("description")}
          />

          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.key}
                value={`item-${index}`}
              >
                <AccordionTrigger className="text-left">
                  {t(`${faq.key}.question`)}
                </AccordionTrigger>

                <AccordionContent className="leading-7 text-muted-foreground">
                  {t(`${faq.key}.answer`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}