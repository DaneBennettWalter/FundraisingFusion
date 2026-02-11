import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import LanguageToggle from "./LanguageToggle";
import DarkModeToggle from "./DarkModeToggle";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/mission", label: t.nav.mission },
    { href: "/donate", label: t.nav.donate },
    { href: "/contact", label: t.nav.contact }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 navbar transition-all duration-300 ${
      isScrolled ? "shadow-lg bg-white/95" : "bg-white"
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="navbar-brand flex items-center">
            <i className="fas fa-praying-hands mr-2"></i>
            Robstown House of Prayer
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link font-medium transition-colors duration-300 ${
                  location === item.href
                    ? "text-[var(--warm-gold)]"
                    : "text-[var(--text-dark)] hover:text-[var(--warm-gold)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center space-x-2 ml-4">
              <LanguageToggle />
              <DarkModeToggle />
            </div>
          </div>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white dark:bg-gray-900">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="text-center pb-4 border-b dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-[var(--warm-gold)]">
                    <i className="fas fa-praying-hands mr-2"></i>
                    Robstown House of Prayer
                  </h3>
                </div>
                {navItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link font-medium py-3 px-4 rounded-lg transition-all duration-300 border-l-4 ${
                      location === item.href
                        ? "text-[var(--warm-gold)] bg-[var(--neutral-light)] dark:bg-gray-800 border-[var(--warm-gold)]"
                        : "text-[var(--text-dark)] dark:text-gray-300 hover:text-[var(--warm-gold)] hover:bg-[var(--neutral-light)] dark:hover:bg-gray-800 border-transparent"
                    }`}
                    style={{
                      animation: `slideIn 0.3s ease-out ${index * 0.1}s both`
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex flex-col space-y-3 pt-4 border-t dark:border-gray-700">
                  <LanguageToggle />
                  <DarkModeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
