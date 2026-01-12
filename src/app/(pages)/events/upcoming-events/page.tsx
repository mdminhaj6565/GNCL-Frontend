import EventsInspire from "@/components/EventsInspire";
import EventsPhotos from "@/components/EventsPhotos";
import PastEventsPhotos from "@/components/PastEventsPhotos";
import UpcomingBanner from "@/components/UpcomingBanner";

const UpcomingEventsPage = () => {
  return (
    <>
      <UpcomingBanner />
      <EventsInspire />
      <PastEventsPhotos />
      <EventsPhotos />
    </>
  );
};

export default UpcomingEventsPage;
