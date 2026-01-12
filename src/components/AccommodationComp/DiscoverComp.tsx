import SectionHeaderButton from "../common/SectionHeaderButton";
import DiscoverBlogs from "./DiscoverBlogs";

const DiscoverComp = () => {
  const sectionTitle = "Select Your Best Suites";
  const buttonText = "Discover All Suites";
  const buttonLink = "/facilities/accommodation/explore";
  return (
    <section className="lg:py-40 py-25">
      <div className="container">
        <SectionHeaderButton
          sectionTitle={sectionTitle}
          buttonLink={buttonLink}
          buttonText={buttonText}
        />
        <DiscoverBlogs />
      </div>
    </section>
  );
};

export default DiscoverComp;
