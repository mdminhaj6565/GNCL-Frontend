import BannerSlider from "./BannerSlider";

const Hero = () => {
  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 relative z-1 2xl:h-[calc(100vh-100px)] xl:h-[calc(100vh-80px)]  h-[calc(100vh-56px)] flex justify-center items-center">
      <BannerSlider />
      <div className="container mx-auto relative z-2 text-center">
        <div className=" mx-auto space-y-8">
          <h1 className="2xl:text-7xl xl:text-6xl lg:text-5xl text-3xl text-white font-display">
            Welcome to <br /> Gulshan North Club Ltd.
          </h1>
          <p className="text-white 2xl:text-2xl md:text-xl text-sm lg:max-w-[730px] max-w-xl mx-auto">
            Experience an exclusive lifestyle with world-class facilities, fine
            dining, premium accommodation, and community privileges designed
            just for GNCL members.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
