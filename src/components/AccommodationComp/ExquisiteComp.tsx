import ButtonWhiteOutlined from "../common/ButtonWhite/ButtonWhiteOutlined";
import Image from "next/image";

const ExquisiteComp = () => {
    const buttonText = 'Explore More'
    const buttonLink = '/facilities/accommodation/explore'
  return (
    <section className="bg-primary md:py-0 py-12">
      <div className="container">
        <div className="grid md:grid-cols-2 xl:gap-8 md:gap-3 gap-8 items-center">
          <div className="order-2 md:order-1">
            <h2 className="xl:text-5xl lg:text-4xl text-3xl font-normal text-white">
              Savor Exquisite Flavors from Around the World
            </h2>
            <p className="font-light mt-4 mb-12 text-white">
              Our newest luxury hotel blends modern design with timeless
              sophistication. Enjoy plush accommodations, curated amenities, and
              personalized service for an unforgettable stay — whether for
              business, leisure, or escape. Your comfort isn’t just a promise —
              it’s our standard.
            </p>
            <ButtonWhiteOutlined
              buttonText={buttonText}
              buttonLink={buttonLink}
              icon={true}
            />
          </div>
          <div className="lg:-mt-30 lg:-mb-7 md:-mt-12 md:-mb-5 order-1 md:order-2">
            <Image width={500} height={500} src='/img/facilities/accommodation/exquisite.png' alt="exquisite"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExquisiteComp;
