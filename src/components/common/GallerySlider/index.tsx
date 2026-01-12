"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

interface Props {
  data: ImageTypes[];
}

interface ImageTypes {
  id: number;
  img: string;
}

const GallerySlider = ({ data }: Props) => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    setActiveIndex(api.selectedScrollSnap());

    api.on("select", () => {
      setActiveIndex(api.selectedScrollSnap());
    });
  }, [api]);

  const getClass = (index: number) => {
    // embla uses virtual looping, so we normalize the slide positions
    const diff = Math.abs(index - activeIndex);
    const total = data.length;
    const lastIndex = total - 1;

   
    if (diff === 0) {
      return "z-20 scale-120";
    } else if (diff === 1 || diff === lastIndex) {
      return "z-10 scale-65";
    } else if (diff === 2) {
      return "z-0 scale-40";
    } else {
      return "scale-40 ";
    }
  };

  return (
    <div className="py-10">
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
          align: "center",
        }}
        plugins={[Autoplay({ delay: 3000 })]}
        className="w-full h-full "
      >
        <CarouselContent className="items-center ">
          {data.map((item, index) => (
            <CarouselItem
              key={item.id}
              className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 flex items-center justify-center p-0"
            >
              <div
                className={`
                  relative rounded-xl overflow-hidden
                 
                `}
              >
                <Image
                  src={item.img}
                  alt="Event"
                  width={640}
                  height={420}
                  className={`object-cover aspect-square  transition-all duration-300 ease-linear ${getClass(index)}`}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default GallerySlider;
