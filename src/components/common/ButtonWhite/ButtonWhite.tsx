import Link from "next/link";

interface Props {
  buttonText: string;
  buttonLink: string;
}

const ButtonWhite = ({ buttonText, buttonLink }: Props) => {
  return (
    <Link
      href={buttonLink}
      className="font-medium h-12 lg:py-3 lg:px-9 px-6 py-2 bg-white text-primary text-center"
    >
      {buttonText}
    </Link> 
  );
};

export default ButtonWhite;
