import ContactForm from "@/components/ContactForm";
import Image from "next/image";

const ContactPage = () => {
  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 xl:py-20 lg:py-12 py-8 relative">
      <div className="absolute top-0 left-0 z-1">
        <div className="absolute top-0 left-0 right-0 bottom-0 inset-0 bg-black/50"></div>
        <Image
          src="/img/bg/img-3.png"
          className="object-cover w-screen h-full xl:aspect-4/3 lg:aspect-square md:aspect-1/3 aspect-1/4"
          width={1440}
          height={540}
          alt="bg"
        />
      </div>
      <div className="container relative z-2">
        <div className="grid lg:grid-cols-2 xl:gap-8 lg:gap-3 md:gap-20 gap-12 items-center">
          <div className="bg-white xl:p-8 lg:p-4 p-2 rounded-lg order-2 lg:order-1">
            <h3 className="text-center text-3xl md:mb-6 mb-4">Our location in map</h3>
            <iframe
            className="xl:h-150 md:h-120 h-80"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4491.728967811131!2d90.4093376!3d23.8036239!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c742c5b27b6d%3A0xc90201fc851b81d8!2sGulshan%20North%20Club!5e1!3m2!1sen!2sbd!4v1764763455093!5m2!1sen!2sbd"
              width="100%"
              height="600"
              loading="lazy"
            ></iframe>
          </div>
          <div className="xl:ps-12 order-1 lg:order-2">
            <h2 className="text-white text-4xl mb-10">Get in touch</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
