"use client";
import { FaRegClock } from "react-icons/fa";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { IoLocationOutline } from "react-icons/io5";
import Image from "next/image";
import { useState } from "react";
import ImageZoomModal from "../common/ImageZoomModal/ImageZoomModel";

const OurBlogs = () => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (img: string) => {
    setZoomedImage(img);
  };

  const handleClose = () => {
    setZoomedImage(null);
  };
  return (
    <div className="container">
      <div className="grid md:grid-cols-2 gap-5">
        <Card className="w-full bg-transparent py-0 shadow-none border-none">
          <div
            className="relative overflow-hidden cursor-pointer"
            onClick={() => handleZoom("/img/events/running/img-6.png")}
          >
            <Image
              src="/img/events/running/img-6.png"
              alt="events_running"
              width={590}
              height={480}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300"></div>
          </div>
          <CardHeader className="p-0">
            <CardTitle className="xl:text-5xl lg:text-4xl text-3xl font-normal">
              Global Tech Conference
            </CardTitle>
            <CardDescription className="text-sm text-black">
              Explore innovations and shape the future of technology
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="border-l border-black ps-3 space-y-3 py-2">
              <li className="flex items-center gap-4">
                <FaRegClock /> <span>7:00 pm - 10:00 pm</span>
              </li>
              <li className="flex items-center gap-4">
                <IoLocationOutline />{" "}
                <span>Herbst Theatre, 401 Van Ness Ave, San Francisco</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="w-full bg-transparent py-0 shadow-none border-none">
          <div
            className="relative overflow-hidden cursor-pointer"
            onClick={() => handleZoom("/img/events/running/img-7.png")}
          >
            <Image
              src="/img/events/running/img-7.png"
              alt="events_running"
              width={590}
              height={480}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300"></div>
          </div>
          <CardHeader className="p-0">
               <CardTitle className="xl:text-5xl lg:text-4xl text-3xl font-normal">
              Global Tech Conference
            </CardTitle>
            <CardDescription className="text-sm text-black">
              Explore innovations and shape the future of technology
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="border-l border-black ps-3 space-y-3 py-2">
              <li className="flex items-center gap-4">
                <FaRegClock /> <span>7:00 pm - 10:00 pm</span>
              </li>
              <li className="flex items-center gap-4">
                <IoLocationOutline />{" "}
                <span>Herbst Theatre, 401 Van Ness Ave, San Francisco</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
      <ImageZoomModal img={zoomedImage} onClose={handleClose} />
    </div>
  );
};

export default OurBlogs;
