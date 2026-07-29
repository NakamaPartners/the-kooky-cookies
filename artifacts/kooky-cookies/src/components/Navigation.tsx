import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/shop", label: "Shop Flavours" },
    { href: "/about", label: "Our Story" },
    { href: "/corporate", label: "Corporate Gifts" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-[0_1px_0_0_hsl(171_56%_67%_/_0.3)]">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display font-semibold text-3xl tracking-tight text-foreground -rotate-2 hover:rotate-0 transition-transform duration-300">
              kooky cookies
            </span>
          </Link>
          <nav className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary cursor-pointer",
                    location === link.href ? "text-primary" : "text-foreground/80"
                  )}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button
            asChild
            className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:-translate-y-0.5 transition-transform duration-200"
          >
            <a href="https://kookycookie.com" target="_blank" rel="noopener noreferrer">
              Order Now
            </a>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background absolute top-20 left-0 w-full p-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "block text-lg font-medium transition-colors",
                  location === link.href ? "text-primary" : "text-foreground"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Button
            asChild
            className="w-full mt-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            <a href="https://kookycookie.com" target="_blank" rel="noopener noreferrer">
              Order Now
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
