import PresidentCard from "@/components/PresidentCard";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FaEnvelope, FaFacebook, FaLinkedin } from "react-icons/fa6";

const AboutPresidentPage = () => {
  return (
    <section className="lg:py-20 md:py-12 py-8 2xl:mt-25 xl:mt-20 mt-14 bg-[url('/img/bg/bg-5.png')] bg-cover overflow-hidden">
      <div className="relative">
        <Image
          className="absolute left-7.5 2xl:bottom-24 xl:bottom-21 md:bottom-20 2xl:w-[467px] xl:w-100 lg:w-60 md:w-36  md:block hidden"
          src="/img/shape/shape-3.png"
          width={467}
          height={130}
          alt="shape"
        />
        <Image
          className="absolute left-0 xl:bottom-0 lg:bottom-8 md:bottom-12 2xl:w-[467px] xl:w-100 lg:w-60 md:w-36  md:block hidden"
          src="/img/shape/shape-4.png"
          width={467}
          height={130}
          alt="shape"
        />
        <Image
          className="absolute right-0 top-24 2xl:w-[467px] xl:w-100 lg:w-60 md:w-36  md:block hidden"
          src="/img/shape/shape-3.png"
          width={467}
          height={130}
          alt="shape"
        />
        <Image
          className="absolute xl:-right-60 lg:-right-20 md:-right-10 2xl:-top-4 xl:-top-1 lg:top-12 md:top-16.5 2xl:w-[467px] xl:w-100 lg:w-60 md:w-36 md:block hidden"
          src="/img/shape/shape-4.png"
          width={467}
          height={130}
          alt="shape"
        />
        <div className="container text-center">
          <PresidentCard />
          <div className="space-y-8 mt-8">
            <h2 className="text-5xl font-normal">Train with the Elite</h2>
            <p className="text-2xl text-muted-foreground">
              Engage with the forefront figures of technological advancement.
            </p>
            <ul className="flex items-center justify-center gap-5 text-primary">
              <li>
                <Link
                  className="bg-white p-4 flex items-center justify-center rounded-lg shadow-lg"
                  href=""
                >
                  <FaEnvelope />
                </Link>
              </li>
              <li>
                <Link
                  className="bg-white p-4 flex items-center justify-center rounded-lg shadow-lg"
                  href=""
                >
                  <FaLinkedin />
                </Link>
              </li>
              <li>
                <Link
                  className="bg-white p-4 flex items-center justify-center rounded-lg shadow-lg"
                  href=""
                >
                  <FaFacebook />
                </Link>
              </li>
              <li>
                <Link
                  className="bg-white p-4 flex items-center justify-center rounded-lg shadow-lg"
                  href=""
                >
                  <FaWhatsapp />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPresidentPage;
