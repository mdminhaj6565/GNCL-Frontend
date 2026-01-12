import SectionHeader from "../common/SectionHeader";
import MomentsGallery from "./MomentsGallery";

const OurMoments = () => {
  const sectionTitle = "Our Moments";
  const sectionDescription =
    "Explore our curated collection of experiences, events, and luxurious moments.";
  return (
    <section className="py-25 bg-[url('/img/bg/bg-2.png')] bg-cover bg-center bg-primary-foreground">
      <SectionHeader
        sectionTitle={sectionTitle}
        sectionDescription={sectionDescription}
      />
      <MomentsGallery />
    </section>
  );
};

export default OurMoments;
