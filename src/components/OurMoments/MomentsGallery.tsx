"use client";
import { useState } from "react";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";
import { MOMENTS_DATA } from "@/constant/momentsData";
import Image from "next/image";

const MomentsGallery = () => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (img: string) => {
    setZoomedImage(img);
  };

  const handleClose = () => {
    setZoomedImage(null);
  };
  return (
    <>
      <div className="container mx-auto">
        {/* Using a 5-column grid for precise placement control (lg:grid-cols-5) */}
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4">
          {/* R1, C1-2: Image 0 (Wide) */}
          <div
            className="col-span-4 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[0].img)}
          >
            <Image
              width={467}
              height={350}
              src={MOMENTS_DATA[0].img}
              alt="Party 1"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R1, C3-4: Image 1 (Wide) */}
          <div
            className="col-span-2 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[1].img)}
          >
            <Image
              width={226}
              height={301}
              src={MOMENTS_DATA[1].img}
              alt="Party 2"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R1-R2, C5: Image 2 (Tall, spans 2 rows) */}
          <div
            className="col-span-2 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[2].img)}
          >
            <Image
              width={226}
              height={301}
              src={MOMENTS_DATA[2].img}
              alt="Party 3"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R2-R4, C1-2: Image 3 (Very Tall, spans 3 rows) */}
          <div
            className="col-span-4 row-span-6  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[3].img)}
          >
            <Image
              width={467}
              height={701}
              src={MOMENTS_DATA[3].img}
              alt="Party 4"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R2, C3-4: Image 4 (Wide, top of middle group) */}
          <div
            className="col-span-4 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[4].img)}
          >
            <Image
              width={467}
              height={350}
              src={MOMENTS_DATA[4].img}
              alt="Party 5"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R3, C3: Image 5 (Small square, top of 3-col section) */}
          <div
            className="col-span-4 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[5].img)}
          >
            <Image
              width={226}
              height={226}
              src={MOMENTS_DATA[5].img}
              alt="Party 6"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R3, C4: Image 6 (Small square, middle of 3-col section) */}
          <div
            className="col-span-4 row-span-6  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[6].img)}
          >
            <Image
              width={226}
              height={226}
              src={MOMENTS_DATA[6].img}
              alt="Party 7"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R3-R4, C5: Image 7 (Tall, sits next to Image 2 and Image 8) */}
          <div
            className="lg:col-span-5 col-span-4 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[7].img)}
          >
            <Image
              width={226}
              height={301}
              src={MOMENTS_DATA[7].img}
              alt="Party 8"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>

          {/* R4, C3-4: Image 8 (Wide, bottom of middle group) */}
          <div
            className="lg:col-span-3 col-span-4 row-span-4  relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => handleZoom(MOMENTS_DATA[8].img)}
          >
            <Image
              width={467}
              height={350}
              src={MOMENTS_DATA[8].img}
              alt="Party 9"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity"></div>
          </div>
        </div>
      </div>

      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </>
  );
};

export default MomentsGallery;
