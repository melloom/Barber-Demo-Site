import { PageLayout } from "@/components/PageLayout";

const faqs = [
  {
    question: "Do I need an appointment?",
    answer: "While we accept walk-ins, we highly recommend booking an appointment to ensure you get your preferred time slot and barber. You can easily book online through our website."
  },
  {
    question: "How long does a typical haircut take?",
    answer: "A classic haircut takes approximately 30-45 minutes. More detailed services like fades or styling may take up to an hour. We never rush — your satisfaction is our priority."
  },
  {
    question: "What forms of payment do you accept?",
    answer: "We accept all major credit cards, debit cards, Apple Pay, Google Pay, and cash. Tips can be added to card payments or given in cash."
  },
  {
    question: "Do you offer services for children?",
    answer: "Yes! We welcome clients of all ages. Children's haircuts are available at a reduced rate. We recommend booking during quieter hours for a more relaxed experience."
  },
  {
    question: "What products do you use?",
    answer: "We use only premium, professional-grade products from trusted brands. All products used during your service are available for purchase to maintain your look at home."
  },
  {
    question: "Can I request a specific barber?",
    answer: "Absolutely! When booking online, you can select your preferred barber. If you're a walk-in, let us know your preference and we'll do our best to accommodate."
  },
  {
    question: "What is your COVID-19 policy?",
    answer: "We maintain strict hygiene protocols including sanitization between clients, fresh capes and towels for each service, and a clean, ventilated environment."
  },
  {
    question: "Do you offer group bookings?",
    answer: "Yes! We can accommodate group bookings for special events like weddings, proms, or corporate events. Please contact us directly to arrange."
  }
];

export default function FAQ() {
  return (
    <PageLayout title="Frequently Asked Questions">
      <div className="space-y-8">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-border pb-6" data-testid={`faq-item-${index}`}>
            <h3 className="font-semibold text-lg text-foreground mb-2">{faq.question}</h3>
            <p className="text-muted-foreground">{faq.answer}</p>
          </div>
        ))}
        
        <div className="mt-8 p-6 bg-card rounded-md border border-border">
          <h3 className="font-semibold text-foreground mb-2">Still have questions?</h3>
          <p className="text-muted-foreground">
            Feel free to contact us directly. We're happy to help with any inquiries you may have.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
