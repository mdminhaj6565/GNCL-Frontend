import Image from "next/image";

interface Props {
  colsOne: number;
  colsTwo: number;
  orderOne: number;
  orderTwo: number;
  img: string;
  title: string;
  description?: string;
  aspect?: string;
}

const ClubSection = ({
  colsOne,
  colsTwo,
  img,
  title,
  description,
  orderOne,
  orderTwo,
  aspect,
}: Props) => {
  return (
    <section className="xl:py-20 lg:py-12 py-8">
      <div className="container">
        <div className="grid grid-cols-12 items-center md:gap-x-8 md:gap-y-15 gap-6">
          <div
            className={`lg:col-span-${colsOne} md:order-${orderOne} ${
              colsOne !== 12 ? "md:col-span-6" : "md:col-span-12"
            } col-span-12 order-1`}
          >
            <Image
              src={img}
              width={1240}
              height={60}
              className={`object-cover w-full aspect-${aspect}`}
              alt="club_history"
            />
          </div>
          <div
            className={`lg:col-span-${colsTwo} md:order-${orderTwo} ${
              colsTwo !== 12 ? "md:col-span-6" : "md:col-span-12"
            } col-span-12 order-2`}
          >
            <h2
              className={`xl:text-5xl lg:text-4xl md:text-3xl text-2xl mb-4 font-medium ${
                colsOne && colsTwo === 12 && "text-center mb-8"
              }`}
            >
              {title}
            </h2>
            <p className="xl:text-lg md:text-base text-sm">{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClubSection;
