import { EventsImageTypes } from "@/types";
import Image from "next/image";
import ButtonWhiteOutlined from "../common/ButtonWhite/ButtonWhiteOutlined";

interface Props {
  data: EventsImageTypes[];
}

const AuhenticComp = ({ data }: Props) => {
  const data1 = data.slice(0, 4); // indexes 0,1,2,3
  const data2 = data.slice(4, 8); // indexes 4,5,6,7
  return (
    <section className="xl:py-40 lg:py-20">
      <div className="flex lg:flex-row flex-col">
        <div className="grid grid-cols-2 lg:w-[36%]">
          {data1.map((item) => {
            return (
              <div key={item.id}>
                <Image
                  className="w-full"
                  src={item.img}
                  width={343}
                  height={343}
                  alt="authentic"
                />
              </div>
            );
          })}
        </div>
        <div className="bg-[#95C0DF] lg:w-[28%] flex flex-col justify-center items-center text-center gap-12 lg:p-0 py-12">
          <Image
            className="xl:w-44 lg:w-36 md:w-36"
            src="/img/logo/main-logo.png"
            width={176}
            height={100}
            alt="logo"
          />
          <h2 className="xl:text-5xl lg:text-4xl text-3xl text-white">
            Authentic <br /> Impressions
          </h2>
          <ButtonWhiteOutlined
            buttonLink="/facilities/accommodation/explore"
            buttonText="Explore More"
            icon={true}
          />
        </div>
        <div className="grid grid-cols-2 lg:w-[36%]">
          {data2.map((item) => {
            return (
              <div key={item.id}>
                <Image
                  className="w-full"
                  src={item.img}
                  width={343}
                  height={343}
                  alt="authentic"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AuhenticComp;
