import ButtonWhiteOutlined from "../common/ButtonWhite/ButtonWhiteOutlined";

const CTA = () => {
  return (
    <section className="py-20 bg-[url('/img/facilities/accommodation/bg-2.png')] bg-cover">
      <div className="container">
        <div className="grid grid-cols-12">
          <div className="md:col-span-6 col-span-12 md:col-start-7">
            <div className="bg-primary p-8">
              <h2 className="xl:text-5xl lg:text-4xl text-3xl text-white">Ultimate Luxury That Provide You Real Comfort</h2>
              <p className="text-white font-light mt-4 mb-12">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum. Lorem Ipsum is simply dummy text
                of the printing and typesetting industry.
              </p>
              <ButtonWhiteOutlined
                buttonText="Explore More"
                buttonLink="/facilities/accommodation/expore"
                icon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
