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
  return (
    <Container
      id="faq"
      className="bg-muted/30 py-24"
    >
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          badge="FAQ"
          title="Pertanyaan yang Sering Ditanyakan"
          description="Temukan jawaban dari pertanyaan yang paling sering diajukan oleh calon peserta SO Kaidou Gakuin."
        />

        <Accordion
          type="single"
          collapsible
          className="w-full"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
            >
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="leading-7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Container>
  );
}