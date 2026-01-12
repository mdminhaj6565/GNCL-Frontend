import ButtonPrimary from "../ButtonPrimary/ButtonPrimary";

interface Props {
  bannerTitle: string;
  bannerDescription?: string;
  buttonLink?: string;
  buttonText?: string;
}

const BannerContentWhite = ({
  bannerTitle,
  bannerDescription,
  buttonLink,
  buttonText,
}: Props) => {
  return (
    <div className="text-center space-y-4 mb-10 max-w-4xl mx-auto">
      <h2 className=" xl:text-5xl lg:text-4xl md:text-3xl text-2xl font-semibold relative mb-8 text-white">
        {bannerTitle}
      </h2>
      <p className={`2xl:text-2xl md:text-lg text-muted ${buttonLink && 'mb-12'}`}>{bannerDescription}</p>
      {buttonLink && buttonText && <ButtonPrimary buttonText={buttonText} buttonLink={buttonLink} />}
    </div>
  );
};

export default BannerContentWhite;
