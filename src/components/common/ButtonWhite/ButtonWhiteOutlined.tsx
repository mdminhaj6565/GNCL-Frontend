import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

interface Props {
  buttonText: string;
  buttonLink: string;
  icon: boolean;
}

const ButtonWhiteOutlined = ({ buttonText, buttonLink, icon }: Props) => {
  return (
    <Link
      href={buttonLink}
      className="inline-flex items-center gap-2.5 xl:py-4 xl:px-8 lg:py-3 lg:px-6 py-2 px-4 border border-white text-white text-center"
    >
      <span>{buttonText}</span> {icon && <FaArrowRightLong />}
    </Link>
  );
};

export default ButtonWhiteOutlined;
