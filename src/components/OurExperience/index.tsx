import BannerContent from "../common/BannerContent";
import OurBlogs from "./OurBlogs";

const OurExperience = () => {
  const bannerTitle = "Ongoing Experiences for Our Members";
  const bannerDescription =
    "Enjoy the events and activities happening at GNCL right now.";
  return (
    <section className="py-25 bg-primary-foreground">
      <BannerContent
        bannerTitle={bannerTitle}
        bannerDescription={bannerDescription}
      />
      <OurBlogs />
    </section>
  );
};

export default OurExperience;
