import { PageLayout } from "@/components/PageLayout";

export default function Cancellation() {
  return (
    <PageLayout title="Cancellation Policy">
      <div className="space-y-6 text-muted-foreground">
        <p className="text-lg">
          At BLADE & CROWN, we understand that plans can change. We kindly ask that you review our 
          cancellation policy to help us serve all our clients effectively.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Cancellation Guidelines</h2>
        
        <div className="space-y-4">
          <div className="p-4 bg-card rounded-md border border-border">
            <h3 className="font-semibold text-foreground mb-2">24+ Hours Notice</h3>
            <p>Full refund or free rescheduling. No fees apply.</p>
          </div>
          
          <div className="p-4 bg-card rounded-md border border-border">
            <h3 className="font-semibold text-foreground mb-2">12-24 Hours Notice</h3>
            <p>50% cancellation fee may apply. Free rescheduling available.</p>
          </div>
          
          <div className="p-4 bg-card rounded-md border border-border">
            <h3 className="font-semibold text-foreground mb-2">Less Than 12 Hours / No-Show</h3>
            <p>Full service fee may be charged. We appreciate advance notice when possible.</p>
          </div>
        </div>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">How to Cancel or Reschedule</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Call us directly at (555) 123-4567</li>
          <li>Email us at bookings@bladeandcrown.com</li>
          <li>Use the booking confirmation link in your email</li>
        </ul>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Late Arrivals</h2>
        <p>
          If you arrive more than 15 minutes late, we may need to shorten your service or reschedule 
          to accommodate other clients. Please let us know if you're running late so we can adjust accordingly.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Special Circumstances</h2>
        <p>
          We understand that emergencies happen. If you have extenuating circumstances, please reach out 
          to us and we'll do our best to accommodate your situation.
        </p>

        <div className="mt-8 p-6 bg-primary/10 rounded-md border border-primary/20">
          <p className="text-foreground">
            <span className="font-semibold">Questions?</span> Contact us anytime. We're here to help make 
            your experience as smooth as possible.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
