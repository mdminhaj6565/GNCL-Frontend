import BannerSection from "@/components/common/BannerSection";
import Marqueeslider from "@/components/common/Marqueeslider";
import OurExperience from "@/components/OurExperience";
import PastEvents from "@/components/PastEvents";
import RecentEvents from "@/components/RecentEvents";
import { EVENTS_IMAGE_DATA } from "@/constant/evnetsImageData";

const RunningEventsPage = () => {
  const title = "Gulshan North Club Events";
  const description =
    "Discover upcoming celebrations, live activities, and unforgettable memories — all in one place.";
  const bannerImg = "/img/bg/img-4.avif";
  return (
    <>
      <BannerSection
        title={title}
        description={description}
        sectionHeaderWhite={true}
        bannerImg={bannerImg}
      />
      <div className=" xl:-mt-54 lg:-mt-42.5 md:-mt-30 -mt-35">
        <Marqueeslider data={EVENTS_IMAGE_DATA} />
      </div>
      <OurExperience />
      <RecentEvents />
      <PastEvents />
    </>
  );
};

export default RunningEventsPage;
