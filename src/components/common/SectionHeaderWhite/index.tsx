interface Props {
  sectionTitle: string;
  sectionDescription?: string;
}

const SectionHeaderWhite = ({ sectionTitle, sectionDescription }: Props) => {
  return (
    <div className="text-center space-y-4 mb-10">
      <h2 className=" xl:text-5xl lg:text-4xl text-3xl font-semibold relative mb-8 text-white">
        {sectionTitle}{" "}
        <span className="absolute left-1/2 -translate-x-1/2 top-[130%] w-66 h-0.5 bg-white"></span>
      </h2>
      <p className="text-2xl text-muted">
        {sectionDescription && sectionDescription}
      </p>
    </div>
  );
};

export default SectionHeaderWhite;
