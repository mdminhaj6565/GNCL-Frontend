
import SectionHeader from "../common/SectionHeader";
import BrandsSlider from "./BrandsSlider";

const AffiliationsCollaborations = () => {
  const sectionTitle = "Affiliations & Collaborations";
  const sectionDescription =
    "Our collaborations ensure premium service and unforgettable moments for you.";
  return (
    <section className="py-25">
      <SectionHeader
        sectionTitle={sectionTitle}
        sectionDescription={sectionDescription}
      />
      <BrandsSlider />
    </section>
  );
};

export default AffiliationsCollaborations;
