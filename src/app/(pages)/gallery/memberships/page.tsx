import SectionHeader from "@/components/common/SectionHeader";
import FineDining from "@/components/FineDining";
import LiveMusic from "@/components/LiveMusic";
import MomentsGallery from "@/components/OurMoments/MomentsGallery";

const MembershipsPage = () => {
  const sectionTitle = "Memberships";
  const sectionDescription =
    "Explore our curated collection of experiences, events, and luxurious moments.";
  return (
    <>
      <div className="2xl:mt-25 xl:mt-20 mt-14"></div>
      <section className="py-12 bg-cover bg-center bg-primary-foreground">
        <div className="container">
          <SectionHeader
            sectionTitle={sectionTitle}
            sectionDescription={sectionDescription}
          />
        </div>
        <MomentsGallery />
      </section>
      <FineDining />
      <LiveMusic />
      <FineDining />
    </>
  );
};

export default MembershipsPage;
