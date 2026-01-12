import ButtonPrimaryOutlined from "../common/ButtonPrimary/ButtonPrimaryOutlined";
import Image from "next/image";

const ExperienceComp = () => {
  const buttonText = "Explore More";
  const buttonLink = "/facilities/accommodation/explore";
  
  return (
    <section className="lg:pt-50 lg:pb-70 md:py-40 py-25">
      <div className="container">
        <div className="grid lg:grid-cols-2 xl:gap-8 gap-3 items-center">
          <div className="relative md:h-[655px] h-100 lg:mb-0 mb-12">
            <Image className="md:w-125 w-4/5" src='/img/facilities/accommodation/single-img-1.png' width={498} height={575} alt="accommodation" />
            <Image className="absolute bottom-0 right-0 md:w-98 w-3/5" src='/img/facilities/accommodation/single-img-2.png' width={392} height={477} alt="accommodation" />
          </div>
          <div>
            <h2 className="xl:text-5xl lg:text-4xl text-3xl font-normal">
              Experience Southwest Austin’s Premier Luxury Escape
            </h2>
            <p className="font-light mt-4 mb-12">
              Our newest luxury hotel blends modern design with timeless
              sophistication. Enjoy plush accommodations, curated amenities, and
              personalized service for an unforgettable stay — whether for
              business, leisure, or escape. Your comfort isn’t just a promise —
              it’s our standard.
            </p>
            <ButtonPrimaryOutlined
              buttonText={buttonText}
              buttonLink={buttonLink}
              icon={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceComp;
