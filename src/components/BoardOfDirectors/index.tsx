
import SectionHeader from "../common/SectionHeader";
import BoardIntro from "./BoardIntro";
import DirectorsProfile from "./DirectorsProfile";

const BoardOfDirectors = () => {
  const sectionTitle = "Meet Our Board of Directors";
  return (
    <section className="bg-primary-foreground pt-25 pb-40">
      <SectionHeader
        sectionTitle={sectionTitle}
      />
      <BoardIntro />
      <DirectorsProfile />
    </section>
  );
};

export default BoardOfDirectors;
