import { MOMENTS_DATA } from "@/constant/momentsData";
import GallerySlider from "../common/GallerySlider";
import SectionHeader from "../common/SectionHeader";

const FineDining = () => {
  const sectionTitle = "Fine Dining & Signature Experiences";
  const sectionDescription =
    "Savor the taste, feel the ambience — every detail tells a story.";
  return (
    <section className="py-15 bg-white">
      <div className="relative z-2">
        <SectionHeader
          sectionTitle={sectionTitle}
          sectionDescription={sectionDescription}
        />
        <GallerySlider data={MOMENTS_DATA} />
      </div>
    </section>
  );
};

export default FineDining;
