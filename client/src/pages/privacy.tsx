import { PageLayout } from "@/components/PageLayout";

export default function Privacy() {
  return (
    <PageLayout title="Privacy Policy">
      <div className="space-y-6 text-muted-foreground">
        <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        
        <p className="text-lg">
          At BLADE & CROWN, we respect your privacy and are committed to protecting your personal 
          information. This policy explains how we collect, use, and safeguard your data.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Information We Collect</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Contact information (name, email, phone number)</li>
          <li>Appointment history and preferences</li>
          <li>Payment information (processed securely through third-party providers)</li>
          <li>Communication records (emails, messages)</li>
        </ul>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">How We Use Your Information</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>To schedule and manage your appointments</li>
          <li>To send appointment reminders and confirmations</li>
          <li>To process payments for services</li>
          <li>To improve our services and customer experience</li>
          <li>To send promotional offers (with your consent)</li>
        </ul>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Data Protection</h2>
        <p>
          We implement appropriate security measures to protect your personal information against 
          unauthorized access, alteration, disclosure, or destruction. Your data is stored securely 
          and accessed only by authorized personnel.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Third-Party Sharing</h2>
        <p>
          We do not sell, trade, or rent your personal information to third parties. We may share 
          data with trusted service providers who assist us in operating our business, subject to 
          confidentiality agreements.
        </p>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Your Rights</h2>
        <p>You have the right to:</p>
        <ul className="list-disc list-inside space-y-2">
          <li>Access your personal information</li>
          <li>Request corrections to your data</li>
          <li>Request deletion of your data</li>
          <li>Opt out of marketing communications</li>
        </ul>

        <h2 className="font-serif text-2xl font-bold text-foreground mt-8">Contact Us</h2>
        <p>
          If you have questions about this privacy policy or your personal data, please contact us 
          at privacy@bladeandcrown.com.
        </p>
      </div>
    </PageLayout>
  );
}
