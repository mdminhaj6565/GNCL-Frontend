"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { BANNER_DATA } from "@/constant/bannerData";

const BannerSlider = () => {
  return (
    <Carousel
      opts={{
        loop: true,
        align: "center",
      }}
      plugins={[Autoplay({ delay: 3000 })]}
      className="absolute top-0 left-0 w-full h-full z-1"
    >
      <CarouselContent className="w-full h-full m-0">
        {BANNER_DATA.map((item, index) => (
          <CarouselItem key={index} className="w-full h-full p-0">
            <div className="w-full h-full relative">
              <div className="absolute inset-0 bg-black/50"></div>
              <Image
                src={item.img}
                alt="banner"
                width={1920}
                height={850}
                className="object-cover 2xl:aspect-9/4 xl:aspect-7/3 lg:aspect-8/5 md:aspect-square aspect-4/7 2xl:h-[calc(100vh-100px)] xl:h-[calc(100vh-80px)]  h-[calc(100vh-56px)]"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default BannerSlider;
