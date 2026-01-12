import Link from "next/link";
import ButtonPrimaryOutlined from "../ButtonPrimary/ButtonPrimaryOutlined";

interface Props {
  bannerTitle: string;
  bannerDescription?: string;
  buttonLink?: string;
  buttonText?: string;
}

const BannerContent = ({
  bannerTitle,
  bannerDescription,
  buttonLink,
  buttonText,
}: Props) => {
  return (
    <div className="text-center space-y-4 mb-10  mx-auto">
      <h2 className=" xl:text-5xl lg:text-4xl md:text-3xl text-2xl font-semibold relative mb-5">
        {bannerTitle}
      </h2>
      <p className="2xl:text-2xl md:text-lg text-muted-foreground max-w-2xl mx-auto">
        {bannerDescription}
      </p>
      {buttonLink && buttonText && (
        <ButtonPrimaryOutlined
          buttonText={buttonText}
          buttonLink={buttonLink}
          icon={true}
        />
      )}
    </div>
  );
};

export default BannerContent;
