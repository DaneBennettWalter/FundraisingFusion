import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { GALLERY_ITEMS } from "@/lib/constants";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_ITEMS.map((item, index) => (
          <div
            key={index}
            className="gallery-item"
            onClick={() => setSelectedImage(item.src)}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-64 object-cover rounded-lg"
              loading="lazy"
            />
            <div className="gallery-overlay">
              <p className="text-white text-center font-semibold">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery image"
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
