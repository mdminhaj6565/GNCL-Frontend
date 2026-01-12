import FineDining from "@/components/FineDining";
import LiveMusic from "@/components/LiveMusic";
import OurMoments from "@/components/OurMoments";
import PastEventsBanner from "@/components/PastEventsBanner";
import SearchEvents from "@/components/SearchEvents";

const PasteventsPage = () => {
  return (
    <>
      <PastEventsBanner />
      <SearchEvents />
      <OurMoments />
      <FineDining />
      <LiveMusic />
      <FineDining />
    </>
  );
};

export default PasteventsPage;
