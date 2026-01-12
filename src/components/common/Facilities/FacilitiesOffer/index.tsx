"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FacilitiesTypes } from "@/types";
import Image from "next/image";

interface Props {
  data: FacilitiesTypes[];
}

const FacilitiesOffer = ({ data }: Props) => {
  const INITIAL_COUNT = 10; 
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const visibleItems = data.slice(0, visibleCount);
  const hasMore = visibleCount < data.length;

  const handleShowMore = () => {
    setVisibleCount(data.length); 
  };

  return (
    <div>
      <h3 className="text-2xl font-bold">What This Place Offers</h3>

      <ul className="grid grid-cols-2 gap-4 max-w-md font-light my-6">
        {visibleItems.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <Image src={item.img} width={30} height={30} alt={item.title} />
            <span className="font-light">{item.title}</span>
          </li>
        ))}
      </ul>

      {hasMore && (
        <Button variant="outline" onClick={handleShowMore}>
          Show All {data.length} Amenities
        </Button>
      )}
    </div>
  );
};

export default FacilitiesOffer;
