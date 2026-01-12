"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/contexts/CartContext";
import { Minus, Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import ButtonPrimary from "../../ButtonPrimary/ButtonPrimary";

const FacilitiesOrder = () => {
  const { items, increaseQty, decreaseQty, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="bg-white border rounded-lg p-6 text-center text-gray-500">
        Your cart is empty
      </div>
    );
  }

  return (
    <Card className="overflow-hidden p-0 gap-0">
      {/* Header */}
      <CardTitle className="text-xl font-bold text-black  text-center py-3">
        Your Selected Items
      </CardTitle>
      <Separator />
      {/* Cart Items */}
      <CardContent className="p-0">
        <div className="divide-y">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 p-4">
              {/* Image */}
              <div className="w-20 h-20 relative shrink-0 rounded-md overflow-hidden border">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name + Price */}
              <div className="flex-1">
                <h4 className="font-semibold">{item.name}</h4>
                <p className="text-sm text-muted-foreground">
                  ৳{item.price} per item
                </p>
                <p className="font-semibold mt-1">
                  ৳{item.price * item.quantity}
                </p>
              </div>

              {/* Quantity Control */}
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => decreaseQty(item.id)}
                >
                  <Minus className="h-4 w-4" />
                </Button>

                <span className="w-8 text-center font-medium">
                  {item.quantity}
                </span>

                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => increaseQty(item.id)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      <Separator />

      {/* Total */}
      <CardContent className="space-y-2 bg-muted/40 py-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Total items</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between text-lg font-bold">
          <span>Grand Total</span>
          <span>৳{totalPrice}</span>
        </div>
      </CardContent>

      {/* Payment */}
      <ButtonPrimary buttonLink="/checkout" buttonText="Make Payment" />
    </Card>
  );
};

export default FacilitiesOrder;
