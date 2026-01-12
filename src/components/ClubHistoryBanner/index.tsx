
import BannerContent from "../common/BannerContent";
import Image from "next/image";

const ClubHistoryBanner = () => {
  const bannerTitle = "The Legacy of Gulshan North Club";
  const bannerDescription =
    "Experience world-class performances, gatherings, and special nights at GNCL.";
  return (
    <section className="lg:py-20 md:py-12 py-8 2xl:mt-25 xl:mt-20 mt-14 bg-[url('/img/bg/bg-3.png')] bg-cover">
      <div className="container">
        <BannerContent
          bannerTitle={bannerTitle}
          bannerDescription={bannerDescription}
        />
        <div className="border-primary border-12 mt-16">
          <Image
            src="/img/bg/img-3.png"
            width={1240}
            height={620}
            alt="club_history"
            className="aspect-2/1 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ClubHistoryBanner;
