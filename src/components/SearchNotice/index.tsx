"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LucideSearch } from "lucide-react";
import debounce from "lodash/debounce";

const SearchNotice = () => {
  const [query, setQuery] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        console.log("Searching for:", value);
        // TODO: API call here
      }, 500),
    []
  );

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div className="w-full mx-auto space-y-2">
      <Label htmlFor="notice-search" className="text-base font-medium">
        Search Notice
      </Label>

      <div className="relative">
        <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          id="notice-search"
          type="search"
          placeholder="Search notices..."
          value={query}
          onChange={onChange}
          className="h-12 pl-10 text-base bg-white text-black shadow-xl"
        />
      </div>
    </div>
  );
};

export default SearchNotice;
