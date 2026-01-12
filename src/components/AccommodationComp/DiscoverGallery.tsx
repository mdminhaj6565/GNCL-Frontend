import { DiscoverTypes } from "@/types";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";

interface Props {
  item: DiscoverTypes;
  onClick: (img: string) => void;
}

const DiscoverGallery = ({ item, onClick }: Props) => (
  <Card className="group overflow-hidden py-0 border-0 gap-2 bg-transparent shadow-none xl:mb-12 mb-8">
    {/* Image */}
    <div
      className="relative overflow-hidden cursor-pointer"
      onClick={() => onClick(item.img)}
    >
      <Image
        src={item.img}
        alt={item.title}
        width={392}
        height={392}
        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300"></div>
    </div>

    {/* Content */}
    <CardContent className="p-0 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-primary-foreground dark:text-primary-foreground">
        <h3 className="2xl:text-4xl xl:text-3xl text-2xl font-semibold text-foreground leading-tight">
          {item.title}
        </h3>
      </div>

      <div className="flex items-center gap-4 font-light">
        <div className="flex items-center gap-2">
          <Image
            className="xl:w-6 w-4"
            width={24}
            height={24}
            src={item.sizeIcon!}
            alt="icon"
          />
          <span className="xl:text-base text-sm">
            {item.size}m<sup>2</sup>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Image
            className="xl:w-6 w-4"
            width={24}
            height={24}
            src={item.productIcon!}
            alt="icon"
          />
          <span className="xl:text-base text-sm">{item.product} Size Bed</span>
        </div>
        <div className="flex items-center gap-2">
          <Image
            className="xl:w-6 w-4"
            width={24}
            height={24}
            src={item.personIcon!}
            alt="icon"
          />
          <span className="xl:text-base text-sm">{item.person} guests</span>
        </div>
      </div>

      <p className="text-muted-foreground font-light">
        {item.description}
      </p>
      <h4 className="text-2xl font-semibold">
        ${item.price}
        <sub className="text-sm ml-1">/night</sub>
      </h4>
      <Link
        href={`${item.url}/${item.id}`}
        className="text-primary underline underline-offset-4"
      >
        View events details
      </Link>
    </CardContent>
  </Card>
);

export default DiscoverGallery;
