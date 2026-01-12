"use client";
import Image from "next/image";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";
import { useState } from "react";

const PastEventsBlogs = () => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (img: string) => {
    setZoomedImage(img);
  };

  const handleClose = () => {
    setZoomedImage(null);
  };
  return (
    <div className="grid grid-cols-2 md:gap-x-5 gap-x-2 md:gap-y-8 gap-y-2.5">
      <div
        className="col-span-1 row-span-2 cursor-pointer"
        onClick={() => handleZoom("/img/events/past/img-1.png")}
      >
        <Image
          src="/img/events/past/img-1.png"
          width={590}
          height={500}
          alt="past_events_photos"
        />
      </div>
      <div className="col-span-1 row-span-1 cursor-pointer"  onClick={() => handleZoom("/img/events/past/img-2.png")}>
        <Image
          src="/img/events/past/img-2.png"
          width={590}
          height={500}
          alt="past_events_photos"
        />
      </div>
      <div className="col-span-1 row-span-1 cursor-pointer"  onClick={() => handleZoom("/img/events/past/img-3.png")}>
        <Image
          src="/img/events/past/img-3.png"
          width={590}
          height={500}
          alt="past_events_photos"
        />
      </div>
      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </div>
  );
};

export default PastEventsBlogs;
