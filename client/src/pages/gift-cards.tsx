import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, CreditCard, Mail } from "lucide-react";

const giftCardOptions = [
  { amount: 50, popular: false },
  { amount: 75, popular: false },
  { amount: 100, popular: true },
  { amount: 150, popular: false },
];

export default function GiftCards() {
  return (
    <PageLayout title="Gift Cards">
      <div className="space-y-8">
        <p className="text-lg text-muted-foreground">
          Give the gift of a premium grooming experience. BLADE & CROWN gift cards are the perfect 
          present for any occasion — birthdays, holidays, or just because.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {giftCardOptions.map((option) => (
            <Card 
              key={option.amount} 
              className={`p-6 text-center relative ${option.popular ? 'border-primary' : ''}`}
              data-testid={`gift-card-${option.amount}`}
            >
              {option.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <Gift className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-serif text-3xl font-bold">${option.amount}</p>
              <Button className="w-full mt-4" variant={option.popular ? "default" : "outline"}>
                Select
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-12 space-y-6">
          <h2 className="font-serif text-2xl font-bold text-foreground">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">1. Choose Amount</h3>
                <p className="text-sm text-muted-foreground">Select from our preset amounts or enter a custom value.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">2. Personalize</h3>
                <p className="text-sm text-muted-foreground">Add a personal message for the recipient.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Gift className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">3. Send or Print</h3>
                <p className="text-sm text-muted-foreground">Email directly or print at home for gifting.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 bg-card rounded-md border border-border">
          <p className="text-muted-foreground text-sm">
            <span className="font-semibold text-foreground">Note:</span> Gift cards never expire and can be 
            used for any service at BLADE & CROWN. For purchases, please visit us in store or call to order.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
