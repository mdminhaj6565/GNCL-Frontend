"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import ButtonPrimary from "../../ButtonPrimary/ButtonPrimary";

interface Props {
  price: number;
}

const FacilitiesBooking = ({ price }: Props) => {
  const nightlyRate = Number(price);

  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [rooms, setRooms] = useState("1");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");

  // calculate nights
  const nights = useMemo(() => {
    if (!checkin || !checkout) return 0;

    const start = new Date(checkin);
    const end = new Date(checkout);

    const diff = end.getTime() - start.getTime();
    if (diff <= 0) return 0;

    return diff / (1000 * 60 * 60 * 24);
  }, [checkin, checkout]);

  // cost calculations
  const subtotal = nights * nightlyRate;
  const discount = subtotal * 0.05;
  const taxes = subtotal * 0.15;
  const total = subtotal - discount + taxes;

  return (
    <Card className="sticky top-25 p-6 space-y-4">
      <h4 className="text-2xl font-semibold">
        ${price}
        <sub className="text-sm ml-1">/night</sub>
      </h4>

      {/* Check-in + Check-out */}
      <div className="grid grid-cols-2 gap-4">
        {/* Checkin */}
        <div className="space-y-2">
          <Label>Check-in</Label>
          <Input
            type="date"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
          />
        </div>

        {/* Checkout */}
        <div className="space-y-2">
          <Label>Check-out</Label>
          <Input
            type="date"
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
          />
        </div>
      </div>

      {/* Rooms */}
      <div className="space-y-2">
        <Label>Rooms</Label>
        <Select value={rooms} onValueChange={setRooms}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select rooms" />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5].map((r) => (
              <SelectItem key={r} value={String(r)}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Adults + Children */}
      <div className="grid grid-cols-2 gap-4 mb-0">
        {/* Adults */}
        <div className="space-y-2">
          <Label>Adults</Label>
          <Select value={adults} onValueChange={setAdults}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select adults" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((a) => (
                <SelectItem key={a} value={String(a)}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Children */}
        <div className="space-y-2">
          <Label>Children</Label>
          <Select value={children} onValueChange={setChildren}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select children" />
            </SelectTrigger>
            <SelectContent>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <SelectItem key={i} value={String(i)}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Book button */}
      <ButtonPrimary buttonLink="/checkout" buttonText="Book Now" />

      {/* Price breakdown */}
      {nights > 0 && (
        <div className="mt-4 space-y-2 text-sm">
          <p className="flex items-center justify-between">
            ${nightlyRate} x {nights} nights
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </p>
          <p className="flex items-center justify-between">
            Discount (5%): <span>-${discount.toFixed(2)}</span>
          </p>
          <p className="flex items-center justify-between">
            Taxes (15%): <span>+${taxes.toFixed(2)}</span>
          </p>
          <p className="flex items-center justify-between font-bold text-lg mt-2">
            Grand Total: <span>${total.toFixed(2)}</span>
          </p>
        </div>
      )}
    </Card>
  );
};

export default FacilitiesBooking;
