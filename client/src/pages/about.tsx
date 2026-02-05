import { PageLayout } from "@/components/PageLayout";

export default function About() {
  return (
    <PageLayout title="About Us">
      <div className="space-y-6 text-muted-foreground">
        <p className="text-lg">
          Welcome to <span className="text-foreground font-semibold">BLADE & CROWN</span> — where timeless 
          craftsmanship meets modern style. We are a premium barber shop dedicated to providing an 
          exceptional grooming experience for the discerning gentleman.
        </p>
        
        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Our Story</h2>
        <p>
          Founded with a passion for the art of barbering, BLADE & CROWN was born from the belief that 
          every man deserves to look and feel his best. Our skilled barbers combine classic techniques 
          with contemporary trends to deliver cuts that are both timeless and on-trend.
        </p>
        
        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Our Philosophy</h2>
        <p>
          We believe that a visit to the barber should be more than just a haircut — it should be an 
          experience. From the moment you step through our doors, you'll be greeted with premium service, 
          attention to detail, and a relaxing atmosphere designed to help you unwind.
        </p>
        
        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">What Sets Us Apart</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Expert barbers with years of experience</li>
          <li>Premium grooming products</li>
          <li>Relaxing, upscale environment</li>
          <li>Personalized consultations for every client</li>
          <li>Hot towel treatments and complimentary beverages</li>
        </ul>
        
        <p className="mt-8">
          Visit us today and experience the BLADE & CROWN difference.
        </p>
      </div>
    </PageLayout>
  );
}
