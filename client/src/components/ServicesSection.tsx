import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Clock, Scissors, Sparkles } from "lucide-react";
import type { Service } from "@shared/schema";

interface ServicesSectionProps {
  services: Service[];
  isLoading?: boolean;
}

const categoryIcons: Record<string, typeof Scissors> = {
  haircuts: Scissors,
  beard: Sparkles,
  styling: Sparkles,
};

export function ServicesSection({ services, isLoading }: ServicesSectionProps) {
  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            Our Services
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Premium <span className="text-primary">Grooming</span> Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From classic cuts to modern styles, we offer a full range of
            services tailored to your unique look.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-6 bg-muted rounded w-3/4 mb-4" />
                <div className="h-4 bg-muted rounded w-full mb-2" />
                <div className="h-4 bg-muted rounded w-2/3" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((category) => (
              <div key={category}>
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="font-serif text-2xl font-semibold mb-6 capitalize flex items-center gap-3"
                >
                  <span className="w-12 h-[2px] bg-primary" />
                  {category}
                </motion.h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services
                    .filter((s) => s.category === category)
                    .map((service, idx) => (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                      >
                        <Card
                          className="p-6 hover-elevate group cursor-pointer"
                          data-testid={`card-service-${service.id}`}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-semibold text-lg">
                              {service.name}
                            </h4>
                            <span className="font-serif text-2xl font-bold text-primary">
                              ${service.price}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                            {service.description}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{service.duration} min</span>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
