import Link from "next/link";
import { Phone, Menu, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Building className="h-8 w-8 text-gold" />
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl text-navy leading-none">Property Guide</span>
            <span className="text-[0.65rem] uppercase tracking-wider text-slate-500 font-semibold">Real Estate Consultants</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-gold transition-colors text-navy">Home</Link>
          <Link href="/properties" className="text-sm font-medium hover:text-gold transition-colors text-navy">Properties</Link>
          <Link href="/#dha-projects" className="text-sm font-medium hover:text-gold transition-colors text-navy">DHA Projects</Link>
          <Link href="/#cities" className="text-sm font-medium hover:text-gold transition-colors text-navy">Cities</Link>
          <Link href="/#blog" className="text-sm font-medium hover:text-gold transition-colors text-navy">Blog</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-gold transition-colors text-navy">Contact</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+923000000000" className="flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold transition-colors">
            <Phone className="h-4 w-4" />
            +92 300 0000000
          </a>
          <Button className="bg-[#25D366] hover:bg-[#1DA851] text-white font-semibold">
            WhatsApp
          </Button>
        </div>

        <button className="md:hidden p-2 text-navy">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
