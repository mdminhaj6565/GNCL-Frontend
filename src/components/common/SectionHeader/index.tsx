interface Props {
  sectionTitle: string;
  sectionDescription?: string;
}

const SectionHeader = ({ sectionTitle, sectionDescription }: Props) => {
  return (
    <div className="text-center space-y-4 mb-10 max-w-4xl mx-auto">
      <h2 className=" xl:text-5xl lg:text-4xl text-3xl font-semibold relative mb-8">
        {sectionTitle}{" "}
        <span className="absolute left-1/2 -translate-x-1/2 top-[130%] xl:w-66 lg:w-50 w-30 h-0.5 bg-black"></span>
      </h2>
      <p className="lg:text-xl text-sm text-muted-foreground">{sectionDescription && sectionDescription}</p>
    </div>
  );
};

export default SectionHeader;
