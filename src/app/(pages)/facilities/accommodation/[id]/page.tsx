import FacilitiesBanner from "@/components/common/Facilities/FacilitiesBanner";
import FacilitiesBlog from "@/components/common/Facilities/FacilitiesBlog";
import FacilitiesBooking from "@/components/common/Facilities/FacilitiesBooking";
import FacilitiesFeatures from "@/components/common/Facilities/FacilitiesFeatures";
import FacilitiesOffer from "@/components/common/Facilities/FacilitiesOffer";
import { Separator } from "@/components/ui/separator";
import { FEATURES_DATA } from "@/constant/featuresData";
import { OFFER_DATA } from "@/constant/offerData";

const AccommodationDetailsPage = () => {
  const mainImg = "/img/facilities/accommodation/img-1.png";
  const sideImgOne = "/img/facilities/accommodation/img-2.png";
  const sideImgTwo = "/img/facilities/accommodation/img-3.png";

  const title = "Premium Suite";
  const description = `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.`;

  //  optional data
  const size = 95;
  const sizeIcon = "/img/icons/size.svg";
  const product = "1 King";
  const productIcon = "/img/icons/bed.svg";
  const person = 2;
  const personIcon = "/img/icons/users.svg";
  return (
    <>
      <FacilitiesBanner
        mainImg={mainImg}
        sideImgOne={sideImgOne}
        sideImgTwo={sideImgTwo}
      />
      <section className="py-8">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
              <FacilitiesBlog
                title={title}
                description={description}
                sizeIcon={sizeIcon}
                productIcon={productIcon}
                personIcon={personIcon}
                size={size}
                person={person}
                product={product}
              />
              <Separator className="my-8" />
              <FacilitiesFeatures data={FEATURES_DATA} />
              <Separator className="my-8" />
              <FacilitiesOffer data={OFFER_DATA} />
              <Separator className="my-8" />
            </div>
            <div className="col-span-4 ">
              <FacilitiesBooking price={500} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AccommodationDetailsPage;
