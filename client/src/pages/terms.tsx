import { PageLayout } from "@/components/PageLayout";

export default function Terms() {
  return (
    <PageLayout title="Terms of Service">
      <div className="space-y-6 text-muted-foreground">
        <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        
        <p className="text-lg">
          Welcome to BLADE & CROWN. By using our services, you agree to these terms. Please read 
          them carefully.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Services</h2>
        <p>
          BLADE & CROWN provides professional barbering and grooming services. All services are 
          subject to availability and our standard operating procedures.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Appointments</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Appointments can be booked online or by phone</li>
          <li>A valid contact method is required for booking</li>
          <li>We reserve the right to refuse service at our discretion</li>
          <li>Cancellation policies apply as outlined in our Cancellation Policy</li>
        </ul>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Payment</h2>
        <p>
          Payment is due at the time of service unless otherwise arranged. We accept major credit 
          cards, debit cards, and cash. Prices are subject to change without notice.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Gift Cards</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Gift cards are non-refundable</li>
          <li>Gift cards have no expiration date</li>
          <li>Lost or stolen gift cards cannot be replaced</li>
          <li>Gift cards can be used for any service or product</li>
        </ul>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Conduct</h2>
        <p>
          We strive to maintain a welcoming environment for all clients. We reserve the right to 
          refuse service to anyone who behaves inappropriately or creates an uncomfortable atmosphere 
          for other clients or staff.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Liability</h2>
        <p>
          BLADE & CROWN is not responsible for any allergic reactions or adverse effects from products 
          used during services. Please inform your barber of any known allergies or sensitivities 
          before your appointment.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Changes to Terms</h2>
        <p>
          We may update these terms from time to time. Continued use of our services constitutes 
          acceptance of any changes.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Contact</h2>
        <p>
          For questions about these terms, please contact us at info@bladeandcrown.com.
        </p>
      </div>
    </PageLayout>
  );
}
