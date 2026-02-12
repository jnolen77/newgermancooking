"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Search, ChevronDown } from "lucide-react";

const recipeDropdownItems = [
  { label: "Popular Recipes", href: "#recipes" },
  { label: "Quick & Easy", href: "#" },
  { label: "Seasonal Favorites", href: "#" },
  { label: "Recipe of the Week", href: "#highlight" },
];

const categoryDropdownItems = [
  { label: "Main Courses", href: "#categories" },
  { label: "Bread & Baked Goods", href: "#" },
  { label: "Soups & Stews", href: "#" },
  { label: "Desserts", href: "#" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (name: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <nav className="flex items-center justify-between rounded-full bg-primary px-6 py-3 shadow-lg">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-primary-foreground md:text-xl"
          >
            New German Cooking
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 md:flex">
            {/* Recipes dropdown */}
            <li
              className="relative"
              onMouseEnter={() => handleMouseEnter("recipes")}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center gap-1 rounded-full px-4 py-2 text-xl font-semibold text-primary-foreground/90 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground">
                Recipes
              </button>
              {openDropdown === "recipes" && (
                <div className="absolute left-1/2 top-full z-50 mt-4 -translate-x-1/2">
                  <div className="w-52 rounded-xl bg-card p-2 shadow-xl ring-1 ring-border">
                    {recipeDropdownItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block rounded-lg px-4 py-2.5 text-lg font-semibold text-card-foreground transition-colors "
                      >
                        <span className="hover:text-primary">{item.label}</span>
                        <hr className="mt-2" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {/* Categories dropdown */}
            <li
              className="relative"
              onMouseEnter={() => handleMouseEnter("categories")}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center gap-1 rounded-full px-4 py-2 text-xl font-semibold text-primary-foreground/90 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground">
                Categories
              </button>
              {openDropdown === "categories" && (
                <div className="absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2">
                  <div className="w-52 rounded-xl bg-card p-2 shadow-xl ring-1 ring-border">
                    {categoryDropdownItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block rounded-lg px-4 py-2.5 text-lg font-semibold text-card-foreground transition-colors hover:bg-secondary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {/* Blog link */}
            <li>
              <Link
                href="#blog"
                className="rounded-full px-4 py-2 text-xl font-semibold text-primary-foreground/90 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                Blog
              </Link>
            </li>

            {/* About link */}
            <li>
              <Link
                href="#about"
                className="rounded-full px-4 py-2 text-xl font-semibold text-primary-foreground/90 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                About
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-3">
            <button
              aria-label="Search recipes"
              className="rounded-full p-2 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="rounded-full p-2 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl bg-primary p-6 shadow-lg md:hidden">
            <ul className="flex flex-col gap-1">
              {/* Recipes section */}
              <li>
                <button
                  className="flex w-full items-center justify-between py-2 text-base font-semibold text-primary-foreground/90"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "mobile-recipes"
                        ? null
                        : "mobile-recipes",
                    )
                  }
                >
                  Recipes
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === "mobile-recipes" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "mobile-recipes" && (
                  <ul className="flex flex-col gap-1 pb-2 pl-4">
                    {recipeDropdownItems.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="block py-1.5 text-sm font-medium text-primary-foreground/70 hover:text-primary-foreground"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Categories section */}
              <li>
                <button
                  className="flex w-full items-center justify-between py-2 text-base font-semibold text-primary-foreground/90"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "mobile-categories"
                        ? null
                        : "mobile-categories",
                    )
                  }
                >
                  Categories
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === "mobile-categories" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "mobile-categories" && (
                  <ul className="flex flex-col gap-1 pb-2 pl-4">
                    {categoryDropdownItems.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="block py-1.5 text-sm font-medium text-primary-foreground/70 hover:text-primary-foreground"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Blog link */}
              <li>
                <Link
                  href="#blog"
                  className="block py-2 text-base font-semibold text-primary-foreground/90 hover:text-primary-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  Blog
                </Link>
              </li>

              {/* About link */}
              <li>
                <Link
                  href="#about"
                  className="block py-2 text-base font-semibold text-primary-foreground/90 hover:text-primary-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
