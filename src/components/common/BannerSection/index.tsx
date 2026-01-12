import Image from "next/image";
import SectionHeader from "../SectionHeader";
import BannerContent from "../BannerContent";
import BannerContentWhite from "../BannerContentWhite";
import SectionHeaderWhite from "../SectionHeaderWhite";

interface Props {
  bannerImg?: string;
  title: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  sectionHeader?: boolean;
  bannerContent?: boolean;
  sectionHeaderWhite?: boolean;
  bannerContentWhite?: boolean;
}

const BannerSection = ({
  bannerImg,
  title,
  description,
  buttonText,
  buttonLink,
  sectionHeader,
  bannerContent,
  sectionHeaderWhite,
  bannerContentWhite,
}: Props) => {
  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 relative z-1 2xl:h-[calc(100vh-100px)] xl:h-[calc(100vh-80px)] overflow-hidden h-[calc(100vh-56px)]  flex justify-center items-center">
      {bannerImg && (
        <div className="absolute top-0 left-0 z-1">
              <div className="absolute inset-0 bg-black/50"></div>
          <Image
            src={bannerImg}
            className="object-cover w-screen 2xl:h-[calc(100vh-100px)] xl:h-[calc(100vh-80px)]  h-[calc(100vh-56px)]"
            width={1440}
            height={840}
            alt="bg"
          />
        </div>
      )}
      <div className="container mx-auto relative z-2 text-center">
        {sectionHeader && (
          <SectionHeader
            sectionTitle={title}
            sectionDescription={description}
          />
        )}
        {sectionHeaderWhite && (
          <SectionHeaderWhite
            sectionTitle={title}
            sectionDescription={description}
          />
        )}
        {bannerContent && (
          <BannerContent
            bannerTitle={title}
            bannerDescription={description}
            buttonText={buttonText}
            buttonLink={buttonLink}
          />
        )}
        {bannerContentWhite && (
          <BannerContentWhite
            bannerTitle={title}
            bannerDescription={description}
            buttonText={buttonText}
            buttonLink={buttonLink}
          />
        )}
      </div>
    </section>
  );
};

export default BannerSection;
