import Image from "next/image";
import { Card, CardContent } from "../ui/card";

const PresidentCard = () => {
  return (
    <Card className="w-full max-w-sm overflow-hidden mx-auto">
      <CardContent className="p-0">
        <Image src='/img/directors/img-1.png' width={250} height={250} alt='president' className="aspect-square object-cover mx-auto" />

        <div className="p-4 space-y-1">
          <h3 className="text-lg font-semibold">Syed Rezaul Hossain Kazi (Reza)</h3>
          <p className="text-sm text-muted-foreground">President</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PresidentCard;
