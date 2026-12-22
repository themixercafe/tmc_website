import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Instagram } from "lucide-react";
import OrderOnlineDialog from "./OrderOnlineDialog";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/95 backdrop-blur-md shadow-sm"
          : "bg-black/75 backdrop-blur-md shadow-md"
      }`}
    >
      {/* Holiday Notice Banner */}
      <div className="bg-secondary text-secondary-foreground text-center text-xs sm:text-sm font-semibold py-1.5 px-4">
        Holiday Notice: We will be closed on Friday for the holidays.
      </div>
      <div className={`container mx-auto px-4 md:px-6 flex items-center justify-between transition-all duration-300 ${isScrolled ? "py-2" : "py-3.5"}`}>
        <Link href="/">
          <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight cursor-pointer">
            <span className="text-white">The Mixer </span><span className="text-secondary">Cafe</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a 
            href="#menu"
            className="transition-colors font-medium text-white/90 hover:text-secondary"
          >
            Menu
          </a>
          <a 
            href="#about"
            className="transition-colors font-bold text-secondary hover:text-secondary/80"
          >
            Our Story
          </a>
          <a 
            href="#contact"
            className="transition-colors font-medium text-white/90 hover:text-secondary"
          >
            Visit Us
          </a>

          <a
            href="https://www.instagram.com/themixercafe"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors font-medium hover:scale-110 transform duration-200 text-white/90 hover:text-[#E1306C]"
            aria-label="Follow us on Instagram"
          >
            <Instagram size={22} />
          </a>

          <OrderOnlineDialog>
            <Button 
              className="font-semibold px-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Order Online
            </Button>
          </OrderOnlineDialog>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden transition-colors text-white hover:text-secondary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-5">
          <a 
            href="#menu"
            className="text-lg font-medium text-white/90 hover:text-secondary py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Menu
          </a>
          <a 
            href="#about"
            className="text-lg font-medium text-secondary py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Our Story
          </a>
          <a 
            href="#contact"
            className="text-lg font-medium text-white/90 hover:text-secondary py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Visit Us
          </a>
          
          <a 
            href="https://www.instagram.com/themixercafe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-medium text-white/90 hover:text-secondary py-2 flex items-center gap-2 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Instagram size={20} className="text-[#E1306C] group-hover:scale-110 transition-transform" />
            Follow us on Instagram
          </a>

          <OrderOnlineDialog>
            <Button 
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold"
            >
              Order Online
            </Button>
          </OrderOnlineDialog>
        </div>
      )}
    </nav>
  );
}
