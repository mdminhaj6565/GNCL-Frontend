/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { BRANDS_DATA } from "@/constant/brandsData";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useCallback } from "react";

const BrandsSlider = () => {
  const onSelect = useCallback((embla: any) => {
    if (!embla) return;

    const slides = embla.slideNodes();
    const selectedIndex = embla.selectedScrollSnap();

    slides.forEach((slide: HTMLElement, index: number) => {
      const diff = Math.abs(index - selectedIndex);
      

      // Middle 5 slides remain visible
      if (diff <= 2) {
        slide.style.opacity = "1";
      } else {
        slide.style.opacity = "0.5";
      }
    });
  }, []);

  return (
    <div className="container py-10 pointer-events-none">
      <Carousel
        plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
        opts={{
          align: "center",
          loop: true,
          dragFree: true,
        }}
        setApi={(emblaApi) => {
          if (!emblaApi) return;
          emblaApi.on("select", () => onSelect(emblaApi));
          onSelect(emblaApi); // first run
        }}
        className="w-full overflow-visible"
      >
        <CarouselContent className="mt-4">
          {BRANDS_DATA.map((brand) => (
            <CarouselItem
              key={brand.id}
              className="xl:basis-[14.28%] lg:basis-1/5 md:basis-1/3 basis-1/2"
            >
              <div className="flex items-center justify-center p-4 transition-opacity duration-300">
                <Image
                  src={brand.img}
                  alt={`Brand ${brand.id}`}
                  width={140}
                  height={70}
                  className="object-contain"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default BrandsSlider;
