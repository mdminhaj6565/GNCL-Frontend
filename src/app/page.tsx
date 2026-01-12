import AffiliationsCollaborations from "@/components/AffiliationsCollaborations";
import BoardOfDirectors from "@/components/BoardOfDirectors";
import ClubEvents from "@/components/ClubEvents";
import ExclusiveClubFacilities from "@/components/ExclusiveClubFacilities";
import Hero from "@/components/Hero";
import OurMoments from "@/components/OurMoments";

export default function Home() {
  return (
    <>
      <Hero />
      <BoardOfDirectors />
      <ExclusiveClubFacilities />
      <OurMoments />
      <AffiliationsCollaborations />
      <ClubEvents />
    </>
  );
}
