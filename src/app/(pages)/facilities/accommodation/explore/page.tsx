import DiscoverExplore from "@/components/AccommodationComp/DiscoverExplore";
import BannerSection from "@/components/common/BannerSection";
import CheckAvailability from "@/components/common/Facilities/CheckAvailability";
import SectionHeader from "@/components/common/SectionHeader";
import { DISCOVER_DATA } from "@/constant/discoverData";

const ExplorePage = () => {
  const title = "Rooms & Suites";
  const bannerImg = "/img/facilities/accommodation/img-1.png";
  const sectionTitle = "Discover Your Perfect Stay";
  const sectionDescription =
    "Step into our refined rooms and luxurious accommodations, each thoughtfully designed for comfort and style. Enjoy a memorable experience where every detail is tailored to make your stay extraordinary.";
  return (
    <>
      <BannerSection bannerImg={bannerImg} title={title} bannerContentWhite />
      <CheckAvailability />
      <section className="lg:py-40 md:py-20 py-12">
        <div className="container">
          <SectionHeader
            sectionTitle={sectionTitle}
            sectionDescription={sectionDescription}
          />
          <DiscoverExplore data={DISCOVER_DATA} />
        </div>
      </section>
    </>
  );
};

export default ExplorePage;
