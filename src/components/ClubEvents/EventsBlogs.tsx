"use client";
import { EVENTS_DATA } from "@/constant/eventsData";
import { useState } from "react";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";
import EventsGallery from "./EventsGallery";

const EventsBlogs = () => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (img: string) => {
    setZoomedImage(img);
  };

  const handleClose = () => {
    setZoomedImage(null);
  };

  return (
    <>
      <div className="container mt-16">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 xl:ap-8 gap-3">
          {EVENTS_DATA.map((item, index) => (
            <EventsGallery key={index} item={item} onClick={handleZoom} />
          ))}
        </div>
      </div>
      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </>
  );
};

export default EventsBlogs;
