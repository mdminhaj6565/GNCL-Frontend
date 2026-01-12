import BannerSection from "../common/BannerSection";

const PastEventsBanner = () => {
  const title = "Highlights From Previous Celebrations";
  const description =
    "A look back at the events that made lasting impressions.";
  const bannerImg = "/img/bg/img-3.png";
  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 relative">
      <BannerSection
        title={title}
        description={description}
        bannerContentWhite={true}
        bannerImg={bannerImg}
      />
    </section>
  );
};

export default PastEventsBanner;
