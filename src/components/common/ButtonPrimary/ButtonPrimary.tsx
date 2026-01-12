import Link from "next/link";

interface Props {
  buttonText: string;
  buttonLink: string;
}

const ButtonPrimary = ({ buttonText, buttonLink }: Props) => {
  return (
    <Link
      href={buttonLink}
      className="font-medium lg:py-3 lg:px-9 px-6 py-2 bg-primary text-white inline-block text-center"
    >
      {buttonText}
    </Link>
  );
};

export default ButtonPrimary;
