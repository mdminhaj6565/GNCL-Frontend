import DirectorsProfile from "@/components/BoardOfDirectors/DirectorsProfile";
import SectionHeader from "@/components/common/SectionHeader";

const FounderMembersPage = () => {
  return (
    <section className="lg:py-20 md:py-12 py-8 2xl:mt-25 xl:mt-20 mt-14 bg-[url('/img/bg/bg-4.png')] bg-cover bg-center">
      <SectionHeader sectionTitle="Meet Our Founder members" />
      <div className="xl:mt-60 mt-40">
        <DirectorsProfile />
      </div>
    </section>
  );
};

export default FounderMembersPage;
