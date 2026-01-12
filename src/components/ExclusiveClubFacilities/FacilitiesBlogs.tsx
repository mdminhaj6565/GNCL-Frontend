"use client";
import { useState } from "react";
import { FACILITIES_DATA } from "@/constant/FacilitiesData";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";
import FacilitiesGallery from "./FacilitiesGallery";

const FacilitiesBlogs = () => {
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
        <div className="grid lg:grid-cols-3 md:grid-cols-2 xl:gap-8 gap-3">
          {FACILITIES_DATA.map((item, index) => (
            <FacilitiesGallery key={index} item={item} onClick={handleZoom} />
          ))}
        </div>
      </div>
      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </>
  );
};

export default FacilitiesBlogs;
