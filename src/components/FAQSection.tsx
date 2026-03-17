import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { faq } from '@/data/content'

export function FAQSection() {
  return (
    <section className="relative px-6 py-24" id="faq">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
            {faq.titleEn}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {faq.title}
          </p>
        </div>

        <Accordion className="gap-2">
          {faq.items.map((item, i) => (
            <AccordionItem
              key={item.questionEn}
              value={i}
              className="rounded-xl bg-white/5 px-4 ring-1 ring-white/10"
            >
              <AccordionTrigger className="py-4 text-foreground hover:no-underline">
                {item.questionEn}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{item.answerEn}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
