"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    question: "Quem pode participar?",
    answer:
      "Creators maiores de 18 anos, com conteúdo alinhado ao nosso estilo 'rotina real'. Valorizamos autenticidade e conexão genuína com a audiência.",
  },
  {
    question: "Recebo briefing e produto?",
    answer: "Sim! Enviamos diretrizes simples e produto elegível para você criar conteúdo autêntico.",
  },
  {
    question: "Exclusividade?",
    answer: "Caso a caso. Informamos no convite se há necessidade de exclusividade na categoria de suplementos.",
  },
  {
    question: "Pagamentos e condições?",
    answer: "Variam por escopo e métricas. Combinamos tudo por e-mail após a seleção, com transparência total.",
  },
  {
    question: "Prazos?",
    answer: "Ajustamos no briefing de cada campanha. Trabalhamos sem correria, respeitando sua rotina de criação.",
  },
  {
    question: "Como é a seleção?",
    answer:
      "Avaliamos fit de conteúdo, métricas básicas e alinhamento com os valores da marca. Buscamos creators que acreditam em rotina real.",
  },
]

export function FAQSection() {
  return (
    <section className="pt-12 md:pt-16 pb-20 md:pb-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground text-center mb-12">
            Perguntas frequentes
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 bg-card"
              >
                <AccordionTrigger className="text-left text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
