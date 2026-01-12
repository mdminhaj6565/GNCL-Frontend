"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface Props {
  img: string | null;
  onClose: () => void;
}

const ImageZoomModal = ({ img, onClose }: Props) => {
  return (
    <Dialog open={!!img} onOpenChange={onClose}>
      <DialogContent className="min-w-xl p-0 border-0 bg-transparent">
        <VisuallyHidden>
          <DialogTitle>Zoomed Image</DialogTitle>
        </VisuallyHidden>

        {img && (
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={img}
              width={576}
              height={576}
              alt="Zoomed image"
              className="object-cover"
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ImageZoomModal;
