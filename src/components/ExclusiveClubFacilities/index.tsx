import SectionHeader from "../common/SectionHeader";
import FacilitiesBlogs from "./FacilitiesBlogs";

const ExclusiveClubFacilities = () => {
  const sectionTitle = "Exclusive Club Facilities";
  return (
    <section className="py-25 bg-[url('/img/bg/bg-1.png')] bg-cover bg-center">
      <SectionHeader
        sectionTitle={sectionTitle}
      />
      <FacilitiesBlogs />
    </section>
  );
};

export default ExclusiveClubFacilities;
