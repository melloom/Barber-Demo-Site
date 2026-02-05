import { useState } from "react";
import { Scissors } from "lucide-react";
import { SiInstagram, SiFacebook, SiX } from "react-icons/si";
import { Link } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const footerLinks = {
  services: [
    { name: "Haircuts", href: "#services", isAnchor: true },
    { name: "Beard Grooming", href: "#services", isAnchor: true },
    { name: "Hot Towel Shave", href: "#services", isAnchor: true },
    { name: "Hair Styling", href: "#services", isAnchor: true },
  ],
  company: [
    { name: "About Us", href: "/about", isAnchor: false },
    { name: "Our Team", href: "#team", isAnchor: true },
    { name: "Gallery", href: "#gallery", isAnchor: true },
    { name: "Contact", href: "#contact", isAnchor: true },
  ],
  support: [
    { name: "Book Appointment", href: "#booking", isAnchor: true },
    { name: "FAQ", href: "/faq", isAnchor: false },
    { name: "Gift Cards", href: "/gift-cards", isAnchor: false },
    { name: "Cancellation Policy", href: "/cancellation", isAnchor: false },
  ],
};

const socialLinks = [
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiFacebook, href: "#", label: "Facebook" },
  { icon: SiX, href: "#", label: "X" },
];

export function Footer() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const scrollToSection = (href: string) => {
    if (href === "#") return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border safe-bottom safe-x">
      <Dialog open={showDemoModal} onOpenChange={setShowDemoModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Demo Website</DialogTitle>
            <DialogDescription className="text-center pt-2">
              This is a demo website. Social media links are not connected to real accounts.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button onClick={() => setShowDemoModal(false)} data-testid="button-demo-modal-close">
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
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
                <button
                  key={idx}
                  onClick={() => setShowDemoModal(true)}
                  className="w-9 h-9 bg-muted rounded-md flex items-center justify-center hover-elevate"
                  aria-label={social.label}
                  data-testid={`link-footer-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </button>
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
                  {link.isAnchor ? (
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground text-sm"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-muted-foreground text-sm"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.name}
                    </Link>
                  )}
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
                  {link.isAnchor ? (
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground text-sm"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-muted-foreground text-sm"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.name}
                    </Link>
                  )}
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
                  {link.isAnchor ? (
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground text-sm"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-muted-foreground text-sm"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.name}
                    </Link>
                  )}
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
            <Link href="/privacy" data-testid="link-footer-privacy">
              Privacy Policy
            </Link>
            <Link href="/terms" data-testid="link-footer-terms">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
