import { ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    title: "DHA Lahore",
    subtitle: "Phase 1 to 9 & Prism",
    image: "/images/dha-lahore.jpg",
  },
  {
    title: "New Metro City",
    subtitle: "Gujar Khan & Kharian",
    image: "/images/new-metro.jpg",
  },
  {
    title: "DHA Multan",
    subtitle: "Prime Residential & Commercial",
    image: "/images/dha-multan.jpg",
  },
];

export default function Categories() {
  return (
    <section id="cities" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4 relative inline-block">
            Featured Projects
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gold rounded-full"></span>
          </h2>
          <p className="text-slate-500 text-lg mt-4">
            Invest in the most prime locations across Pakistan with high ROI potential and luxurious lifestyles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden cursor-pointer h-[400px]">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.image})`, backgroundColor: '#cbd5e1' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                <h3 className="font-heading text-2xl font-bold mb-1">{cat.title}</h3>
                <p className="text-gold-light font-medium mb-4">{cat.subtitle}</p>
                <Link href="#" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-gold transition-colors">
                  Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
