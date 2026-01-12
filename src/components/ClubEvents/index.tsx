import SectionHeaderButton from "../common/SectionHeaderButton";
import EventsBlogs from "./EventsBlogs";

const ClubEvents = () => {
  const sectionTitle = "Our Club Events";
  const buttonLink = "/events";
  const buttonText = "View All Events";
  return (
    <section className="py-25 bg-primary-foreground">
      <div className="container">
        <SectionHeaderButton
          sectionTitle={sectionTitle}
          buttonLink={buttonLink}
          buttonText={buttonText}
        />
      </div>
      <EventsBlogs />
    </section>
  );
};

export default ClubEvents;
