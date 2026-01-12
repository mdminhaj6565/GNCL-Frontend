import { FacilitiesTypes } from "@/types";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";

interface Props {
  item: FacilitiesTypes;
  onClick: (img: string) => void;
}

const FacilitiesGallery = ({ item, onClick }: Props) => (
  <Card
    className="group overflow-hidden py-0 border-0 shadow-none xl:mb-12 mb-8"
 
  >
    {/* Image */}
    <div className="relative overflow-hidden cursor-pointer"   onClick={() => onClick(item.img)}>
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
    <CardContent className="px-0 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-primary-foreground dark:text-primary-foreground">
        <h3 className="xl:text-4xl lg:text-3xl text-3xl font-semibold text-gray-900 dark:text-white leading-tight">
          {item.title}
        </h3>
      </div>

      <p className="text-muted-foreground">
        {item.description}
      </p>
    </CardContent>
  </Card>
);

export default FacilitiesGallery;
