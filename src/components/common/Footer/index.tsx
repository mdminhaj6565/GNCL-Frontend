import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="relative md:py-20 py-12  text-white px-3">
      <div className="absolute top-0 bottom-0 right-0 left-0 z-1">
        <Image
          src="/img/bg/img-2.png"
          width={1440}
          height={561}
          className="object-cover w-full h-full"
          alt="footer"
        />
      </div>
      <div className="container relative z-2 bg-[#021839] rounded-lg">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 py-10 md:px-12 px-4 gap-8">
          <div className="">
            <Image
              src="/img/logo/footer-logo.png"
              width={85}
              height={44}
              alt="footer_logo"
            />
            <p className=" md:text-base text-sm mt-6">
              Your trusted destination for comfort, luxury, and club living.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">Use Full Link</h3>
            <ul className="text-secondary md:text-base text-sm space-y-2.5">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/">Accommodation</Link>
              </li>
              <li>
                <Link href="/">Event</Link>
              </li>
              <li>
                <Link href="/">Gallery</Link>
              </li>
              <li>
                <Link href="/">Notice board </Link>
              </li>
              <li>
                <Link href="/">Contact Us</Link>
              </li>
              <li>
                <Link href="/">About Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">Social media</h3>
            <ul className="text-secondary md:text-base text-sm space-y-2.5">
              <li>
                <Link href="/" className="flex items-center gap-2">
                  <FaFacebookSquare /> <span>Facebook</span>
                </Link>
              </li>
              <li>
                <Link href="/" className="flex items-center gap-2">
                  <FaLinkedin /> <span>LinkedIn</span>
                </Link>
              </li>
              <li>
                <Link href="/" className="flex items-center gap-2">
                  <MdEmail /> <span>Email</span>
                </Link>
              </li>
              <li>
                <Link href="/" className="flex items-center gap-2">
                  <IoLogoWhatsapp /> <span>WhatsApp</span>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">Get in touch</h3>
            <ul className="text-secondary md:text-base text-sm space-y-2.5">
              <li>Address: House: 4/A Road: 71. Dhaka 1212. Bangladesh</li>
              <li>Office: 01847-290333</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
