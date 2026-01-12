import { FacilitiesTypes } from "@/types";
import Image from "next/image";

interface Props {
  data: FacilitiesTypes[];
}

const FacilitiesFeatures = ({ data }: Props) => {
  return (
    <ul className="space-y-6">
      {data?.map((item) => {
        return (
          <li key={item.id} className="flex gap-5">
            <span>
              <Image
                className="shrink-0"
                src={item.img}
                width={30}
                height={30}
                alt="icon"
              />
            </span>
            <span>
              <h6 className="font-medium">{item.title}</h6>
              <p className="text-sm font-light">{item.description}</p>
            </span>
          </li>
        );
      })}
    </ul>
  );
};

export default FacilitiesFeatures;
