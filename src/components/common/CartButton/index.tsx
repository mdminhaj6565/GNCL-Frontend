"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/contexts/CartContext";
import ButtonPrimary from "../ButtonPrimary/ButtonPrimary";

const CartButton = () => {
  const { items, totalItems, totalPrice, removeFromCart } = useCart();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" className="relative gap-2">
          <ShoppingCart className="h-4 w-4" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0">
              {totalItems}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end">
        <DropdownMenuLabel>Your Cart ({totalItems} items)</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {items.length === 0 ? (
          <div className="py-4 text-center text-gray-500">
            Your cart is empty
          </div>
        ) : (
          <>
            {items.map((item) => (
              <DropdownMenuItem key={item.id} className="flex justify-between cursor-default">
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500">
                    ${item.price} × {item.quantity}
                  </div>
                </div>
                <div className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-2 h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromCart(item.id);
                  }}
                >
                  ×
                </Button>
              </DropdownMenuItem>
            ))}
            
            <DropdownMenuSeparator />
            <div className="p-2 flex flex-col">
              <div className="flex justify-between font-bold text-lg mb-8">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <ButtonPrimary buttonLink="/checkout" buttonText="Checkout" />
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CartButton;