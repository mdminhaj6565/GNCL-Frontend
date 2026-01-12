import Image from "next/image";

interface Props {
  title: string;
  sizeIcon?: string;
  size?: number;
  productIcon?: string;
  product?: string;
  personIcon?: string;
  person?: number;
  description: string;
}

const FacilitiesBlog = ({
  title,
  sizeIcon,
  size,
  productIcon,
  product,
  personIcon,
  person,
  description,
}: Props) => {
  return (
    <div>
      <h2 className="xl:text-5xl lg:text-4xl text-3xl font-normal mb-4 capitalize">{title}</h2>
      {size && product && person && (
        <div className="flex items-center gap-4 font-light">
          <div className="flex items-center gap-2">
            <Image width={24} height={24} src={sizeIcon!} alt="icon" />
            <span>
              {size}m<sup>2</sup>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Image width={24} height={24} src={productIcon!} alt="icon" />
            <span>{product} Size Bed</span>
          </div>
          <div className="flex items-center gap-2">
            <Image width={24} height={24} src={personIcon!} alt="icon" />
            <span>{person} guests</span>
          </div>
        </div>
      )}
      <p className="mt-4 font-light">{description}</p>
    </div>
  );
};

export default FacilitiesBlog;
