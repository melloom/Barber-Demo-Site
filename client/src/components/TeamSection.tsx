import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import type { TeamMember } from "@shared/schema";

interface TeamSectionProps {
  teamMembers: TeamMember[];
  isLoading?: boolean;
}

export function TeamSection({ teamMembers, isLoading }: TeamSectionProps) {
  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            The Team
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Meet Our <span className="text-primary">Expert</span> Barbers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our skilled team brings years of experience and passion to every
            cut, ensuring you leave looking and feeling your best.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="p-8 text-center animate-pulse">
                <div className="w-32 h-32 bg-muted rounded-full mx-auto mb-6" />
                <div className="h-6 bg-muted rounded w-1/2 mx-auto mb-2" />
                <div className="h-4 bg-muted rounded w-1/3 mx-auto" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                <Card
                  className="p-8 text-center hover-elevate group"
                  data-testid={`card-team-member-${member.id}`}
                >
                  <div className="relative inline-block mb-6">
                    <Avatar className="w-32 h-32 border-4 border-primary/20">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback className="text-2xl font-serif">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <Instagram className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-bold mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap justify-center gap-2">
                    {member.specialties.map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="secondary"
                        className="text-xs"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
