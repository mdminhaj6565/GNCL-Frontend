import Image from "next/image";
import SectionHeader from "../common/SectionHeader";
import ButtonPrimaryOutlined from "../common/ButtonPrimary/ButtonPrimaryOutlined";
import GallerySlider from "../common/GallerySlider";
import { EVENTS_IMAGE_DATA } from "@/constant/evnetsImageData";

const RecentEvents = () => {
  const sectionTitle = "Recently completed Event photos";
  const sectionDescription =
    "Savor the taste, feel the ambience — every detail tells a story.";
  const buttonLink = "";
  const buttonText = "View more photos";
  return (
    <section className="py-15 bg-white relative">
      <div className="absolute 2xl:-top-60 xl:-top-40 lg:-top-32 md:-top-20 left-1/2 -translate-x-1/2">
        <Image
          src="/img/shape/shape-1.png"
          width={1200}
          height={1200}
          alt="shape"
        />
      </div>
      <div className="relative z-2">
        <SectionHeader
          sectionTitle={sectionTitle}
          sectionDescription={sectionDescription}
        />
        <GallerySlider data={EVENTS_IMAGE_DATA} />
        <div className="container mt-8 text-center">
          <ButtonPrimaryOutlined
            buttonLink={buttonLink}
            buttonText={buttonText}
            icon={true}
          />
        </div>
      </div>
    </section>
  );
};

export default RecentEvents;
