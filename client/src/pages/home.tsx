import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { GallerySection } from "@/components/GallerySection";
import { TeamSection } from "@/components/TeamSection";
import { BookingSection } from "@/components/BookingSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Service, TeamMember } from "@shared/schema";
import { insertBookingSchema, insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";

export default function Home() {
  const { toast } = useToast();

  const { data: services = [], isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const { data: teamMembers = [], isLoading: teamLoading } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertBookingSchema>) => {
      const response = await apiRequest("POST", "/api/bookings", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed!",
        description: "We've received your appointment request. You'll get a confirmation email shortly.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
    },
    onError: () => {
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertContactMessageSchema>) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. We'll get back to you soon.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to Send",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection services={services} isLoading={servicesLoading} />
        <GallerySection />
        <TeamSection teamMembers={teamMembers} isLoading={teamLoading} />
        <BookingSection
          services={services}
          teamMembers={teamMembers}
          onSubmit={async (data) => {
            await bookingMutation.mutateAsync(data);
          }}
          isSubmitting={bookingMutation.isPending}
        />
        <ContactSection
          onSubmit={async (data) => {
            await contactMutation.mutateAsync(data);
          }}
          isSubmitting={contactMutation.isPending}
        />
      </main>
      <Footer />
    </div>
  );
}
