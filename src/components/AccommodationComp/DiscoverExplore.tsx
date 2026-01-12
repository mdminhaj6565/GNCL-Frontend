"use client";

import { useState } from "react";
import DiscoverGallery from "./DiscoverGallery";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";
import { DiscoverTypes } from "@/types";

interface Props {
  data: DiscoverTypes[]
}
const DiscoverExplore = ({ data }: Props) => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (img: string) => {
    setZoomedImage(img);
  };

  const handleClose = () => {
    setZoomedImage(null);
  };

  return (
    <>
      <div className="grid md:grid-cols-2  xl:gap-4 gap-3 mt-16">
        {data.map((item, index) => (
          <DiscoverGallery key={index} item={item} onClick={handleZoom} />
        ))}
      </div>
      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </>
  );
};

export default DiscoverExplore;
