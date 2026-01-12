"use client";
import { useState } from "react";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";
import DiscoverGallery from "./DiscoverGallery";
import { DISCOVER_DATA } from "@/constant/discoverData";

const DiscoverBlogs = () => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (img: string) => {
    setZoomedImage(img);
  };

  const handleClose = () => {
    setZoomedImage(null);
  };

  return (
    <>
      <div className="grid lg:grid-cols-3 md:grid-cols-2  xl:gap-4 gap-3 mt-16">
        {DISCOVER_DATA.slice(0,3).map((item, index) => (
          <DiscoverGallery key={index} item={item} onClick={handleZoom} />
        ))}
      </div>
      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </>
  );
};

export default DiscoverBlogs;
