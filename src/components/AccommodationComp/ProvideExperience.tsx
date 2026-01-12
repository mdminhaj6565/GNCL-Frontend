import { ProvideExpTypes } from "@/types";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";

interface Props {
  data: ProvideExpTypes[];
}

const ProvideExperience = ({ data }: Props) => {
  return (
    <section className="py-25 bg-primary">
      <div className="container">
        <h2 className="text-white xl:text-5xl lg:text-4xl text-3xl">
          We Will Provide You Best Experience
        </h2>

        <p className="text-white mt-4 mb-12">
          It is a long established fact that a reader will be distracted by the
          readable content.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((item) => (
            <Card key={item.id} className="bg-transparent border-0 shadow-none">
              <CardContent className=" text-white px-0">
                <Image
                  src={item.icon}
                  width={36}
                  height={36}
                  alt={item.title}
                />

                <h4 className="xl:text-4xl md:text-3xl text-2xl mt-4 mb-2">{item.title}</h4>

                <p className="font-light text-white/70">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProvideExperience;
