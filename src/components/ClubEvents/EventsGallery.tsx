import { EventsTypes } from "@/types";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";

interface Props {
  item: EventsTypes;
  onClick: (img: string) => void;
}

const EventsGallery = ({ item, onClick }: Props) => (
  <Card
    className="group overflow-hidden py-0 border-0 gap-2 bg-transparent shadow-[0_6px_32px_rgba(0,0,0,0.25)] xl:mb-12 mb-8"
   
  >
    {/* Image */}
    <div className="relative overflow-hidden cursor-pointer" onClick={() => onClick(item.img)}>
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
    <CardContent className="p-4 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-primary-foreground dark:text-primary-foreground">
        <h3 className="xl:text-4xl text-3xl font-semibold text-foreground leading-tight">
          {item.title}
        </h3>
      </div>

      <p className="text-muted-foreground mb-6">{item.description}</p>
      <Link href={item.url} className="text-primary underline underline-offset-4">View events details</Link>
    </CardContent>
  </Card>
);

export default EventsGallery;
