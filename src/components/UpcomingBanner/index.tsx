import BannerContent from "../common/BannerContent";
import Image from "next/image";

const UpcomingBanner = () => {
  const bannerTitle = "The Future of Club Entertainment Starts Here";
  const bannerDescription =
    "Experience world-class performances, gatherings, and special nights at GNCL.";
  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 xl:py-25 lg:py-20 md:py-12 py-8 bg-primary-foreground">
      <div className="container">
        <BannerContent
          bannerTitle={bannerTitle}
          bannerDescription={bannerDescription}
        />
        <div className="xl:mt-40 lg:mt-20">
          <Image
            src="/img/bg/img-5.png"
            width={1240}
            height={600}
            alt="up_coming_events"
          />
        </div>
      </div>
    </section>
  );
};

export default UpcomingBanner;
