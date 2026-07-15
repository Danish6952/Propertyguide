import { Bed, Bath, Square, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const properties = [
  {
    id: 1,
    title: "Modern 1 Kanal Villa",
    location: "DHA Phase 6, Lahore",
    price: "PKR 12.5 Crore",
    beds: 5,
    baths: 6,
    size: "1 Kanal",
    image: "/images/prop-1.jpg",
    badge: "For Sale"
  },
  {
    id: 2,
    title: "6 Marla Plot Paradise Hills",
    location: "Paradise Hills, Islamabad",
    price: "PKR 1.2 Crore",
    beds: null,
    baths: null,
    size: "6 Marla",
    image: "/images/prop-2.jpg",
    badge: "Hot Deal"
  },
  {
    id: 3,
    title: "Ultra Modern 2 Kanal Estate",
    location: "DHA Phase 8, Lahore",
    price: "PKR 25 Crore",
    beds: 6,
    baths: 7,
    size: "2 Kanal",
    image: "/images/prop-3.jpg",
    badge: "For Sale"
  }
];

export default function FeaturedProperties() {
  return (
    <section id="properties" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4 relative inline-block">
            Exclusive Properties
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gold rounded-full"></span>
          </h2>
          <p className="text-slate-500 text-lg mt-4">
            Browse our handpicked selection of luxury houses and prime plots in the most sought-after locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop) => (
            <Card key={prop.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden bg-slate-200">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${prop.image})` }}
                />
                <div className="absolute top-4 left-4 bg-navy text-gold px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                  {prop.badge}
                </div>
                <div className="absolute -bottom-4 right-4 bg-gold text-navy font-heading font-bold text-lg px-4 py-2 rounded shadow-lg z-10">
                  {prop.price}
                </div>
              </div>
              <CardContent className="pt-8 pb-4 px-6">
                <h3 className="font-heading font-bold text-xl text-navy mb-2 line-clamp-1">{prop.title}</h3>
                <div className="flex items-center text-slate-500 mb-6 text-sm">
                  <MapPin className="h-4 w-4 mr-1 text-navy" />
                  {prop.location}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  {prop.beds && (
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <Bed className="h-4 w-4 text-gold" /> {prop.beds} Beds
                    </div>
                  )}
                  {prop.baths && (
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <Bath className="h-4 w-4 text-gold" /> {prop.baths} Baths
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <Square className="h-4 w-4 text-gold" /> {prop.size}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="px-6 pb-6 pt-0">
                <Button variant="outline" className="w-full border-navy text-navy hover:bg-navy hover:text-white transition-colors">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-navy hover:bg-navy-light text-white px-8 py-6 rounded-full font-semibold text-lg shadow-lg">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
