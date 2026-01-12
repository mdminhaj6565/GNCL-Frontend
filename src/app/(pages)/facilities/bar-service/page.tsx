import BannerSection from "@/components/common/BannerSection";
import FacilitiesBlog from "@/components/common/Facilities/FacilitiesBlog";
import FoodMenu from "@/components/common/FoodMenu";
import FacilitiesOrder from "@/components/common/Facilities/FacilitiesOrder"
import { BAR_DATA } from "@/constant/barData";

// Sample food data

const BarServicePage = () => {
  const mainImg = "/img/facilities/bar-service/banner-1.avif";

  const title = "Our Bar & Services";
  const description = `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.`;

  return (
    <>
      <BannerSection
        title="Welcome to Our Bar"
        bannerImg={mainImg}
        bannerContentWhite
      />

      <section className="py-20 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-8">
              <FacilitiesBlog title={title} description={description} />

           

              {/* Food Menu Component */}
              <FoodMenu items={BAR_DATA} />
            </div>

            {/* Sidebar - Order Summary */}
            <div className="col-span-12 lg:col-span-4">
              <div className="sticky top-25 space-y-6">
                <FacilitiesOrder />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BarServicePage;
