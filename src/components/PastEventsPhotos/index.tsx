
import SectionHeader from "../common/SectionHeader";
import Image from "next/image";
import ButtonPrimaryOutlined from "../common/ButtonPrimary/ButtonPrimaryOutlined";
import PastEventsBlogs from "./PastEventsBlogs";

const PastEventsPhotos = () => {
  const sectionTitle = "Past events photos ";
  const sectionDescription =
    "Savor the taste, feel the ambience — every detail tells a story.";
  const buttonLink = "";
  const buttonText = "View more photos";
  return (
    <section className="xl:py-25 lg:py-20 md:py-12 py-8 bg-primary-foreground relative overflow-hidden">
      <div className="absolute -right-55 top-10">
        <Image
          src="/img/shape/shape-2.png"
          width={540}
          height={540}
          alt="shape"
        />
      </div>
      <div className="container">
        <SectionHeader
          sectionTitle={sectionTitle}
          sectionDescription={sectionDescription}
        />
        <PastEventsBlogs />
      </div>
      <div className="container xl:mt-17.5 md:mt-12 mt-8 text-center">
        <ButtonPrimaryOutlined
          buttonLink={buttonLink}
          buttonText={buttonText}
          icon={true}
        />
      </div>
    </section>
  );
};

export default PastEventsPhotos;
