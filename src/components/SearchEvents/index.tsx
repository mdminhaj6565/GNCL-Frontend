"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar as ShadCalendar } from "@/components/ui/calendar";
import { useState } from "react";
import { format } from "date-fns";

const SearchEvents = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);

  return (
    <section className="bg-transparent relative z-5">
      <div className="container shadow-2xl -mt-20 -mb-18 bg-white">
        <div className="py-8 px-5">
          <h6 className="text-lg font-medium mb-4">
            Search your Previous Celebrations:
          </h6>

          <div className="grid grid-cols-12 gap-3">
            {/* Event input */}
            <div className="col-span-12 md:col-span-5">
              <Input placeholder="Event name" className="h-11" />
            </div>

            {/* Datepicker */}
            <div className="col-span-12 md:col-span-5">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-11"
                  >
                    <Calendar className="w-4 h-4 mr-2 opacity-70" />
                    {date ? format(date, "dd/MM/yyyy") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0">
                  <ShadCalendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Button */}
            <div className="col-span-12 md:col-span-2 flex">
              <Button variant="default" className="w-full h-11">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchEvents;
