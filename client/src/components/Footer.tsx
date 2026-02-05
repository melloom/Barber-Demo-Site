import { Scissors } from "lucide-react";
import { SiInstagram, SiFacebook, SiX } from "react-icons/si";

const footerLinks = {
  services: [
    { name: "Haircuts", href: "#services" },
    { name: "Beard Grooming", href: "#services" },
    { name: "Hot Towel Shave", href: "#services" },
    { name: "Hair Styling", href: "#services" },
  ],
  company: [
    { name: "About Us", href: "#team" },
    { name: "Our Team", href: "#team" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ],
  support: [
    { name: "Book Appointment", href: "#booking" },
    { name: "FAQ", href: "#" },
    { name: "Gift Cards", href: "#" },
    { name: "Cancellation Policy", href: "#" },
  ],
};

const socialLinks = [
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiFacebook, href: "#", label: "Facebook" },
  { icon: SiX, href: "#", label: "X" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href === "#") return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <a
              href="#"
              className="flex items-center gap-2 mb-4"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              data-testid="link-footer-home"
            >
              <Scissors className="w-6 h-6 text-primary" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-wider">
                  BLADE & CROWN
                </span>
              </div>
            </a>
            <p className="text-muted-foreground text-sm mb-6">
              Premium grooming experience with expert barbers. Where timeless
              craftsmanship meets modern style.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-9 h-9 bg-muted rounded-md flex items-center justify-center hover-elevate"
                  aria-label={social.label}
                  data-testid={`link-footer-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground text-sm"
                    data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground text-sm"
                    data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground text-sm"
                    data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Blade & Crown. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <button data-testid="link-footer-privacy">
              Privacy Policy
            </button>
            <button data-testid="link-footer-terms">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
