"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const CheckAvailability = () => {

  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");

  const [adults, setAdults] = useState<number | undefined>();
  const [children, setChildren] = useState<number | undefined>();

  return (
    <section className="bg-transparent relative z-5">
      <div className="container shadow-2xl lg:-mt-15 lg:-mb-15 -mt-30 bg-white">
        <div className="md:py-8 md:px-5 p-4">
          {/* Full row without wrapping */}
         <div className="lg:flex lg:items-end lg:space-y-0 space-y-2 lg:gap-6 gap-3 grid grid-cols-12">
            {/* Check-in */}
            <div className="lg:w-1/5 md:col-span-6 col-span-12">
              <div className="space-y-1">
                <Label>Check-in</Label>
                <Input
                  type="date"
                  value={checkin}
                  onChange={(e) => setCheckin(e.target.value)}
                />
              </div>
            </div>

            {/* Check-out */}
                <div className="lg:w-1/5 md:col-span-6 col-span-12">
              <div className="space-y-1">
                <Label>Check-out</Label>
                <Input
                  type="date"
                  value={checkout}
                  onChange={(e) => setCheckout(e.target.value)}
                />
              </div>
            </div>

            {/* Adults */}
                <div className="lg:w-1/5 md:col-span-6 col-span-12">
              <div className="space-y-1">
                <Label>Adults</Label>
                <Select
                  value={adults ? String(adults) : ""}
                  onValueChange={(v) => setAdults(Number(v))}
                >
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
            </div>

            {/* Children */}
                <div className="lg:w-1/5 md:col-span-6 col-span-12">
              <div className="space-y-1">
                <Label>Children</Label>
                <Select
                  value={children ? String(children) : ""}
                  onValueChange={(v) => setChildren(Number(v))}
                >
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

            {/* Search Button */}
            <div className="lg:w-1/5 col-span-12 flex items-end">
              <Button variant="default" className="w-full h-11">
                Check Availability
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckAvailability;
