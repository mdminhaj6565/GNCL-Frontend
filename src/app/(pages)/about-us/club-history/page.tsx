import ClubHistoryBanner from "@/components/ClubHistoryBanner";
import ClubSection from "@/components/common/ClubSection";

const ClubHistoryPage = () => {
  return (
    <>
      <ClubHistoryBanner />
      <ClubSection
        colsOne={5}
        colsTwo={7}
        orderOne={1}
        orderTwo={2}
        aspect="square"
        img="/img/about/history/img-1.png"
        title="Gulshan North Club: A Journey Through Time"
        description="we understand the importance of preventive care in maintaining optimal health. Our dedicated team of healthcare professionals offers comprehensive preventive care services to help you identify potential."
      />
      <ClubSection
        colsOne={5}
        colsTwo={7}
        orderOne={2}
        orderTwo={1}
        aspect="square"
        img="/img/about/history/img-2.png"
        title="The Heritage of Gulshan North Club"
        description="we understand the importance of preventive care in maintaining optimal health. Our dedicated team of healthcare professionals offers comprehensive preventive care services to help you identify potential."
      />
      <ClubSection
        colsOne={12}
        colsTwo={12}
        orderOne={1}
        orderTwo={2}
        aspect="video"
        img="/img/about/history/img-3.png"
        title="The Heritage of Gulshan North Club"
        description={`What is lorem ipsum, and when did publishers begin using it?
The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today, it served as a placeholder for actual content. The original text comes from Cicero's philosophical work "De Finibus Bonorum et Malorum," written in 45 BC.

The use of the lorem ipsum passage dates back to the 1500s. When printing presses required painstaking hand-setting of type, workers needed something to show clients how their pages would look. To save time,they turned to Cicero's words, creating sample books filled with presetWhat is lorem ipsum, and when did publishers begin using it?
The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today, it served as a placeholder for actual content. The original text comes from Cicero's philosophical work "De Finibus Bonorum et Malorum," written in 45 BC.

The use of the lorem ipsum passage dates back to the 1500s. When printing presses required painstaking hand-setting of type, workers needed something to show clients how their pages would look. To save timethey turned to Cicero's words, creating sample books filled with presetWhat is lorem ipsum, and when did publishers begin using it
`}
      />
    </>
  );
};

export default ClubHistoryPage;
