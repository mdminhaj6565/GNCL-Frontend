import AuhenticComp from "@/components/AccommodationComp/AuhenticComp";
import CTA from "@/components/AccommodationComp/CTA";
import DiscoverComp from "@/components/AccommodationComp/DiscoverComp";
import ExperienceComp from "@/components/AccommodationComp/ExperienceComp";
import ExquisiteComp from "@/components/AccommodationComp/ExquisiteComp";
import ProvideExperience from "@/components/AccommodationComp/ProvideExperience";
import BannerSection from "@/components/common/BannerSection";
import CheckAvailability from "@/components/common/Facilities/CheckAvailability";
import { AUTHENTIC_DATA } from "@/constant/authenticData";
import { PROVIDE_EXP_DATA } from "@/constant/provideExpData";

const AccommodationPage = () => {
  const bannerImg = "/img/facilities/accommodation/bg-1.png";
  const title = "Welcome to Our Club Accommodation";
  const description =
    "Experience the perfect blend of comfort and luxury. Explore our exclusive rooms and suites designed to make your stay relaxing and memorable.";
  const buttonText = "Book Now";
  const buttonLink = "/checkout";
  return (
    <>
      <BannerSection
        title={title}
        description={description}
        buttonText={buttonText}
        bannerImg={bannerImg}
        bannerContentWhite={true}
        buttonLink={buttonLink}
      />
      <CheckAvailability />
      <ExperienceComp />
      <ExquisiteComp />
      <DiscoverComp />
      <CTA />
      <ProvideExperience data={PROVIDE_EXP_DATA} />
      <AuhenticComp data={AUTHENTIC_DATA} />
    </>
  );
};

export default AccommodationPage;
