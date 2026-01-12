
import BannerContent from "../common/BannerContent";
import OurBlogs from "../OurExperience/OurBlogs";

const EventsInspire = () => {
  const bannerTitle = "Events that Inspire out";
  const bannerDescription =
    "Our events are crafted to deliver practical insights and foster valuable connections. Discover what’s ahead.";
  return (
    <section className="xl:py-25 lg:py-20 md:py-12 py-8 bg-white">
      <BannerContent
        bannerTitle={bannerTitle}
        bannerDescription={bannerDescription}
      />
      <OurBlogs />
    </section>
  );
};

export default EventsInspire;
