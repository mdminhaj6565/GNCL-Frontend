import { DIRECTORS_DATA } from "@/constant/directorsData";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";

const DirectorsProfile = () => {
  return (
    <div className="container mt-30">
      <div className="grid xl:grid-cols-4 lg:grid-cols-3 grid-cols-2 md:gap-y-30 gap-y-25 md:gap-x-8 gap-x-3">
        {DIRECTORS_DATA?.map((director) => (
          <Card key={director.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-col items-center">
              <div className="-m-25 relative md:mb-4 mb-0">
                <Image
                  src={director.image}
                  alt={director.name}
                  width={240}
                  height={255}
                  className=" xl:w-60 lg:w-70 md:w-80 w-35 aspect-3/4 object-cover"
                />
              </div>
              <CardTitle className="text-center md:text-xl text-lg">
                {director.name}
              </CardTitle>
              <div className="border border-text-muted w-full"></div>
              <CardDescription className="text-center md:text-base text-muted-foreground">
                {director.position}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DirectorsProfile;
