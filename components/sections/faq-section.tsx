import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/content/types";

export function FaqSection({ dict }: { dict: Dictionary }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-20 bg-cream py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading eyebrow={dict.faq.eyebrow} heading={dict.faq.heading} />
        </Reveal>
        <div className="mt-10 border-t border-ink/15">
          {dict.faq.items.map((item) => (
            <details key={item.question} className="group border-b border-ink/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-2xl leading-none text-clay transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-ink/75">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
