import { MOMENTS_DATA } from "@/constant/momentsData";
import Marqueeslider from "../common/Marqueeslider";
import { EVENTS_IMAGE_DATA } from "@/constant/evnetsImageData";
import { EVENTS_DATA } from "@/constant/eventsData";
import SectionHeader from "../common/SectionHeader";

const LiveMusic = () => {
  const sectionTitle = "Live Music Shows & Unforgettable Memories";
  const sectionDescription =
    "Experience nights full of rhythm, energy, and unforgettable moments.";
  return (
    <section className="py-25 bg-primary-foreground">
      <SectionHeader
        sectionTitle={sectionTitle}
        sectionDescription={sectionDescription}
      />
      <div className="mt-16 space-y-11">
        <Marqueeslider data={EVENTS_IMAGE_DATA} />
        <Marqueeslider data={MOMENTS_DATA} direction="right" />
        <Marqueeslider data={EVENTS_DATA} />
      </div>
    </section>
  );
};

export default LiveMusic;
