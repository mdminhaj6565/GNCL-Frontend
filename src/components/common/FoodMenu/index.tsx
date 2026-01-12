'use client'
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter, ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { FoodItem } from "@/types";
import { useCart } from "@/lib/contexts/CartContext";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FoodMenuProps {
  items: FoodItem[];
}

const FoodMenu = ({ items }: FoodMenuProps) => {
  
  const { addToCart } = useCart();
  const [filter, setFilter] = useState<string>("all");
  const filteredItems =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <div className="space-y-6">
      {/* Filter Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-500" />
          <span className="font-medium">Filter by:</span>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Main Course">Main Course</SelectItem>
            <SelectItem value="Appetizer">Appetizer</SelectItem>
            <SelectItem value="Dessert">Dessert</SelectItem>
            <SelectItem value="Beverage">Beverage</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="group relative overflow-hidden shadow-none border-none py-0 gap-2"
          >
            {/* Image Section */}
            <div className="relative h-48 overflow-hidden">
              <Image
                width={500}
                height={500}
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <Badge
                  className={cn(
                    "font-semibold",
                    item.category === "Main Course"
                      ? "bg-amber-500 hover:bg-amber-600"
                      : item.category === "Appetizer"
                      ? "bg-emerald-500 hover:bg-emerald-600"
                      : item.category === "Dessert"
                      ? "bg-pink-500 hover:bg-pink-600"
                      : "bg-blue-500 hover:bg-blue-600"
                  )}
                >
                  {item.category}
                </Badge>
              </div>

              {/* Vegetarian Badge */}
              {item.isVegetarian && (
                <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600 font-semibold">
                  Veg
                </Badge>
              )}
            </div>

            <CardContent className="p-0">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">
                {item.description}
              </p>
              <div className="flex items-center justify-between gap-4 text-sm text-gray-500">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{item.rating}</span>
                </div>
                <div>
                  <span className="text-2xl font-bold text-black mb-0">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardContent>

            <CardFooter className="p-0">
              <Button
                variant="default"
                className="w-full"
                onClick={() => addToCart(item)}
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FoodMenu;
