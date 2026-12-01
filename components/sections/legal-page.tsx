import { Container } from "@/components/ui/container";
import type { LegalDictionary } from "@/content/types";

export function LegalPage({ legal }: { legal: LegalDictionary }) {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">{legal.updated}</p>
        <h1 className="mt-4 font-display text-4xl text-ink">{legal.title}</h1>
        <div className="mt-10 flex flex-col gap-10">
          {legal.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl text-ink">{section.heading}</h2>
              <div className="mt-3 flex flex-col gap-2 leading-relaxed text-ink/75">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
