import SectionHeader from "../common/SectionHeader";
import ButtonPrimaryOutlined from "../common/ButtonPrimary/ButtonPrimaryOutlined";
import GallerySlider from "../common/GallerySlider";
import { MOMENTS_DATA } from "@/constant/momentsData";

const PastEvents = () => {
  const sectionTitle = "Past Event photos";
  const sectionDescription =
    "Savor the taste, feel the ambience — every detail tells a story.";
  const buttonLink = "";
  const buttonText = "View more photos";
  return (
    <section className="py-15 bg-primary-foreground">
      <div className="relative z-2">
        <SectionHeader
          sectionTitle={sectionTitle}
          sectionDescription={sectionDescription}
        />
        <GallerySlider data={MOMENTS_DATA} />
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

export default PastEvents;
