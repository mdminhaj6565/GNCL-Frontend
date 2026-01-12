/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";

const BoardIntro = () => {
  return (
    <div className="container mb-10">
      <div className="grid lg:grid-cols-2 gap-6 items-center">
        <div className="lg:order-1 order-2">
          <h2 className="xl:text-5xl lg:text-4xl text-3xl font-semibold font-sans mb-4">
            President's Message:
          </h2>
          <p className="xl:text-lg">
            we understand the importance of preventive care in maintaining
            optimal health. Our dedicated team of healthcare professionals
            offers comprehensive preventive care services to help you identify
            potential.
          </p>
        </div>
        <div className="text-center lg:order-2 order-1">
          <Image
            className="mx-auto"
            src="/img/directors/img-1.png"
            width={500}
            height={520}
            alt="company"
          />

          <h3 className="text-2xl font-semibold mt-4">
            Syed Rezaul Hossain Kazi (Reza)
          </h3>
          <p className="text-gray-600 text-lg">President</p>
        </div>
      </div>
    </div>
  );
};

export default BoardIntro;
