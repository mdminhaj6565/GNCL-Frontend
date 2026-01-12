import ButtonPrimaryOutlined from "../ButtonPrimary/ButtonPrimaryOutlined";
interface Props {
  sectionTitle: string;
  buttonLink: string;
  buttonText: string;
}

const SectionHeaderButton = ({
  sectionTitle,
  buttonLink,
  buttonText,
}: Props) => {
  return (
    <div className="flex items-center justify-between">
      <h2 className="2xl:text-5xl xl:text-4xl md:text-3xl text-xl font-semibold relative md:mb-5 mb-3">
        {sectionTitle}{" "}
        <span className="absolute left-0 top-[130%] xl:w-66 lg:w-50 w-30 h-0.5 bg-black"></span>
      </h2>
      <ButtonPrimaryOutlined
        buttonLink={buttonLink}
        buttonText={buttonText}
        icon={true}
      />
    </div>
  );
};

export default SectionHeaderButton;
