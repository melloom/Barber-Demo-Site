import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { X } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "/images/gallery-1.png",
    alt: "Professional fade haircut",
    category: "Haircuts",
  },
  {
    id: 2,
    src: "/images/gallery-2.png",
    alt: "Beard grooming service",
    category: "Beard",
  },
  {
    id: 3,
    src: "/images/gallery-3.png",
    alt: "Modern styled haircut",
    category: "Styling",
  },
  {
    id: 4,
    src: "/images/gallery-4.png",
    alt: "Professional barbering tools",
    category: "Shop",
  },
];

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null);

  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            Our Work
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Style <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our collection of premium cuts and styles. Each look crafted
            with precision and artistry.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-md cursor-pointer group ${
                idx === 0 ? "col-span-2 row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image)}
              data-testid={`image-gallery-${image.id}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover aspect-square"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-primary/90 text-primary-foreground">
                    {image.category}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden border-none bg-transparent" aria-describedby={undefined}>
            <VisuallyHidden>
              <DialogTitle>{selectedImage?.alt || "Gallery Image"}</DialogTitle>
            </VisuallyHidden>
            <AnimatePresence>
              {selectedImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative"
                >
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    className="w-full h-auto rounded-md"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover-elevate"
                    data-testid="button-close-gallery-modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
