"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { EventsImageTypes } from "@/types";

interface Props {
  data: EventsImageTypes[];
  direction?: "left" | "right" | "up" | "down";
}

const Marqueeslider = ({ data, direction }: Props) => {
  return (
    <div className="relative overflow-hidden bg-primary-foreground">
      <div className="">
        <Marquee
          direction={direction}
          pauseOnHover
          speed={40}
          gradient={false}
          className="overflow-x-visible overflow-y-hidden"
        >
          <div className="flex ">
            {data.map((item) => (
              <div
                key={item.id}
                className="relative group shrink-0 transition-all duration-300 px-2.5"
              >
                <div
                  className="
                  w-60 h-70
                  md:w-[200px] md:h-60
                  lg:w-[280px] lg:h-[340px]
                  xl:w-[380px] xl:h-[432px]
                  rounded-xl overflow-hidden
                  transition-transform duration-300
                "
                >
                  <Image
                    src={item.img}
                    alt="Event"
                    width={300}
                    height={400}
                    className="w-full h-full object-cover aspect-3/4"
                  />
                </div>
              </div>
            ))}
          </div>
        </Marquee>
      </div>
    </div>
  );
};

export default Marqueeslider;
