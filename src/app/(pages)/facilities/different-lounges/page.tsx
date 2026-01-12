import FacilitiesBanner from "@/components/common/Facilities/FacilitiesBanner";
import FacilitiesBlog from "@/components/common/Facilities/FacilitiesBlog";
import FacilitiesFeatures from "@/components/common/Facilities/FacilitiesFeatures";
import FacilitiesOffer from "@/components/common/Facilities/FacilitiesOffer";
import { Separator } from "@/components/ui/separator";
import { FEATURES_DATA } from "@/constant/featuresData";
import { OFFER_DATA } from "@/constant/offerData";


const DifferentLoungesPage = () => {
  const mainImg = "/img/facilities/different-lounges/img-1.avif";
  const sideImgOne = "/img/facilities/different-lounges/img-2.avif";
  const sideImgTwo = "/img/facilities/different-lounges/img-3.avif";

  const title = "Different Lounges";
  const description = `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.`;

  return (
    <>
      <FacilitiesBanner
        mainImg={mainImg}
        sideImgOne={sideImgOne}
        sideImgTwo={sideImgTwo}
      />
      <section>
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
              <FacilitiesBlog title={title} description={description} />
              <Separator className="my-8" />
              <FacilitiesFeatures data={FEATURES_DATA} />
              <Separator className="my-8" />
              <FacilitiesOffer data={OFFER_DATA} />
              <Separator className="my-8" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DifferentLoungesPage;
