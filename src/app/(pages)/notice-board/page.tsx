import SectionHeader from "@/components/common/SectionHeader";
import NoticeCard from "@/components/NoticeCard";
import SearchNotice from "@/components/SearchNotice";


const NoticeBoardPage = () => {
  const sectionTitle = "CLub Notice";
  const sectionDescription =
    "Savor the taste, feel the ambience — every detail tells a story.";
  return (
    <section className="bg-[url('/img/bg/bg-3.png')] bg-cover 2xl:mt-25 xl:mt-20 mt-14  lg:py-20 md:py-12 py-8">
      <div className="">
        <SectionHeader
          sectionTitle={sectionTitle}
          sectionDescription={sectionDescription}
        />
      </div>
      <div className="max-w-3xl mx-auto px-3">
        <SearchNotice />
      </div>
      <div className="max-w-5xl mx-auto px-3 mt-20">
        <div className="grid md:grid-cols-2 2xl:gap-16 xl:gap-12 md:gap-8 gap-3">
          <NoticeCard
            title="📢 GNCL — Club Notice"
            date="10 November 2025"
            subject="Subject: Temporary Closure of Kids Zone"
            body={`This is to inform all respected GNCL members that the Swimming Pool & Fitness Gym areas will remain closed on 18–19 November due to scheduled maintenance and safety checks. All other club facilities will remain open as usual.
We apologize for any inconvenience and appreciate your understanding.`}
          />
          <NoticeCard
            title="📢 GNCL — Club Notice"
            date="10 November 2025"
            subject="Subject: Temporary Closure of Kids Zone"
            body={`This is to inform all respected GNCL members that the Swimming Pool & Fitness Gym areas will remain closed on 18–19 November due to scheduled maintenance and safety checks. All other club facilities will remain open as usual.
We apologize for any inconvenience and appreciate your understanding.`}
          />
        </div>
      </div>
    </section>
  );
};

export default NoticeBoardPage;
