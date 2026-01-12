/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { LogIn, Menu, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NAVBAR_DATA } from "@/constant/navbarData";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import useIsMobile from "@/hooks/use-mobile";
import { FaTimes } from "react-icons/fa";
import CartButton from "../CartButton";

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const toggleDropdown = (id: number) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const getActiveLabel = (item: any) => {
    if (!item.children) return item.name;

    const activeChild = item.children.find((child: any) =>
      pathname.startsWith(child.url)
    );

    return activeChild ? activeChild.name : item.name;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm w-full">
      <div className="container">
        <div className="flex justify-between items-center 2xl:h-25 xl:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/img/logo/main-logo.png"
              width={98}
              height={56}
              alt="logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu
            viewport={isMobile}
            className="hidden lg:flex grow justify-center"
          >
            <NavigationMenuList className="flex xl:space-x-8 lg:space-x-2 gap-0">
              {NAVBAR_DATA.map((item) => {
                const isActive =
                  item.url! === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.url!);

                const isChildActive =
                  item.children && item.children.length > 0
                    ? item.children.some((child) =>
                        child.url === "/"
                          ? pathname === "/"
                          : pathname.startsWith(child.url || "")
                      )
                    : false;

                return (
                  <NavigationMenuItem key={item.id}>
                    {item.children ? (
                      <>
                        {/* Dropdown Trigger */}
                        <NavigationMenuTrigger
                          className={`text-base! cursor-pointer p-0 bg-transparent! border-b-2 border-transparent text-black hover:border-black font-light
                          flex items-center gap-1 ${
                            isChildActive ? " border-black font-semibold" : " "
                          }`}
                        >
                          {getActiveLabel(item)}
                        </NavigationMenuTrigger>

                        {/* Dropdown Menu */}
                        <NavigationMenuContent className="bg-background border border-border p-3 min-w-[200px]">
                          <div
                            className={`grid gap-1 ${
                              item.children.length > 7
                                ? "grid-cols-2 min-w-[400px]"
                                : "grid-cols-1"
                            }`}
                          >
                            {item?.children.map((child) => {
                              const childActive = pathname.startsWith(
                                child.url!
                              );

                              return (
                                <Link
                                  key={child.id}
                                  href={child.url!}
                                  className={`px-3 py-2 text-sm transition-colors ${
                                    childActive
                                      ? "bg-primary text-white"
                                      : "text-black hover:bg-primary/20 "
                                  }`}
                                >
                                  {child.name}
                                </Link>
                              );
                            })}
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        target={
                          item.url &&
                          !item.url.startsWith("/") &&
                          !item.url.startsWith("#")
                            ? "_blank"
                            : undefined
                        }
                        href={item.url!}
                        className={`transition-colors cursor-pointer pb-2 pt-2 bg-transparent! ${
                          isActive
                            ? "text-black border-b-2 border-black font-semibold"
                            : "text-black hover:text-foreground border-transparent border-b-2 hover:border-black  font-light "
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Auth + Mobile Button */}
          <div className="flex items-center gap-5">
            <CartButton />
            <Link
              href="/login"
              className="hidden sm:inline-flex gap-2.5 items-center justify-center rounded  font-medium h-12 2xl:px-6 2xl:py-7 xl:px-5 xl:py-6 px-3 py-2 bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
            >
              <Image
                src="/img/icons/user.png"
                width={24}
                height={24}
                alt="icons"
              />
              <span className="hidden lg:block"> Log in</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2  transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {!isMenuOpen ? (
                <Menu className="w-6 h-6" />
              ) : (
                <FaTimes className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute w-full h-screen overflow-y-auto bg-background/95 backdrop-blur-md border-t border-border shadow-xl animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col justify-between p-4 space-y-2">
            <div>
              {NAVBAR_DATA.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isActive =
                  item.url === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.url || "");
                const isOpen = openDropdown === item.id;

                return (
                  <div key={item.id}>
                    {/* Parent item */}
                    <Link
                      target={
                        item.url &&
                        !item.url.startsWith("/") &&
                        !item.url.startsWith("#")
                          ? "_blank"
                          : undefined
                      }
                      href={item.url!}
                      onClick={() => {
                        if (hasChildren) toggleDropdown(item.id);
                        else setIsMenuOpen(!isMenuOpen);
                      }}
                      className={`w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-medium transition-colors text-left ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {item.name}
                      {hasChildren && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </Link>

                    {/* Child items */}
                    {hasChildren && (
                      <div
                        className={`
                  ml-4 overflow-hidden transition-all duration-300
                  ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
                `}
                      >
                        <div className="mt-1 flex flex-col space-y-1 pb-2">
                          {item.children!.map((child) => {
                            const childActive = pathname.startsWith(
                              child.url || "#"
                            );
                            return (
                              <Link
                                key={child.id}
                                href={child.url || "#"}
                                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                                  childActive
                                    ? "bg-primary text-white"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                }`}
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                              >
                                {child.name}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Login button (mobile) */}
            <Link
              href="/login"
              className="sm:hidden items-center justify-center rounded-lg text-sm font-medium h-10 px-4 py-2 bg-primary text-white hover:bg-primary/90 transition-colors flex w-full"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Log in
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
