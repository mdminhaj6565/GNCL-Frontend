import Image from "next/image";

interface Props {
  mainImg: string;
  sideImgOne: string;
  sideImgTwo: string;
}

const FacilitiesBanner = ({ mainImg, sideImgOne, sideImgTwo }: Props) => {
  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 py-8">
      <div className="container">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8 row-span-2">
            <Image className="aspect-4/3 object-cover" src={mainImg} width={821} height={619} alt="banner" />
          </div>
          <div className="col-span-4 row-span-1">
            <Image className="aspect-4/3 object-cover" src={sideImgOne} width={408} height={217} alt="banner" />
          </div>
          <div className="col-span-4 row-span-1">
            <Image className="aspect-4/3 object-cover" src={sideImgTwo} width={408} height={217} alt="banner" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesBanner;
