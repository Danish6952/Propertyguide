import { MapPin, Bed, Bath, Square, SlidersHorizontal, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const properties = [
  { id: 1, title: "Modern 1 Kanal Villa", location: "DHA Phase 6, Lahore", price: "PKR 12.5 Crore", beds: 5, baths: 6, size: "1 Kanal", image: "/images/prop-1.jpg", badge: "For Sale" },
  { id: 2, title: "6 Marla Plot Paradise Hills", location: "Paradise Hills, Islamabad", price: "PKR 1.2 Crore", beds: null, baths: null, size: "6 Marla", image: "/images/prop-2.jpg", badge: "Hot Deal" },
  { id: 3, title: "Ultra Modern 2 Kanal Estate", location: "DHA Phase 8, Lahore", price: "PKR 25 Crore", beds: 6, baths: 7, size: "2 Kanal", image: "/images/prop-3.jpg", badge: "For Sale" },
  { id: 4, title: "Luxury Apartment", location: "New Metro City, Kharian", price: "PKR 2.5 Crore", beds: 2, baths: 2, size: "1200 Sq Ft", image: "/images/prop-1.jpg", badge: "New" },
  { id: 5, title: "10 Marla Commercial", location: "DHA Multan", price: "PKR 8 Crore", beds: null, baths: null, size: "10 Marla", image: "/images/prop-2.jpg", badge: "Commercial" },
  { id: 6, title: "Designer 10 Marla House", location: "DHA Phase 9 Prism", price: "PKR 6 Crore", beds: 4, baths: 4, size: "10 Marla", image: "/images/prop-3.jpg", badge: "For Sale" }
];

export default function PropertiesPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      {/* Page Header */}
      <div className="bg-navy py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-dha.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">Properties for Sale</h1>
          <p className="text-slate-300 text-lg max-w-2xl">Browse our extensive portfolio of premium residential and commercial properties across Pakistan.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-28">
              <div className="flex items-center gap-2 font-heading font-bold text-xl text-navy mb-6 pb-4 border-b border-slate-100">
                <SlidersHorizontal className="h-5 w-5 text-gold" />
                Advanced Filters
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Search Keyword</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input placeholder="e.g. Phase 6" className="pl-9 bg-slate-50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">City/Location</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="bg-slate-50"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="dha-lahore">DHA Lahore</SelectItem>
                      <SelectItem value="new-metro">New Metro City</SelectItem>
                      <SelectItem value="dha-multan">DHA Multan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Property Type</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="bg-slate-50"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="house">House/Villa</SelectItem>
                      <SelectItem value="plot">Plot</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Max Price (PKR)</label>
                  <Select defaultValue="any">
                    <SelectTrigger className="bg-slate-50"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any Price</SelectItem>
                      <SelectItem value="1cr">Under 1 Crore</SelectItem>
                      <SelectItem value="5cr">Under 5 Crore</SelectItem>
                      <SelectItem value="15cr">Under 15 Crore</SelectItem>
                      <SelectItem value="50cr">Under 50 Crore</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Size/Area</label>
                  <Select defaultValue="any">
                    <SelectTrigger className="bg-slate-50"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any Size</SelectItem>
                      <SelectItem value="5m">5 Marla</SelectItem>
                      <SelectItem value="10m">10 Marla</SelectItem>
                      <SelectItem value="1k">1 Kanal</SelectItem>
                      <SelectItem value="2k">2+ Kanal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button className="w-full bg-navy hover:bg-navy-light text-gold font-bold">Apply Filters</Button>
              </div>
            </div>
          </aside>

          {/* Properties Grid */}
          <main className="lg:w-3/4">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-slate-500 font-medium">Showing {properties.length} results</p>
              <Select defaultValue="newest">
                <SelectTrigger className="w-[180px] bg-white"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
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
            
            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" disabled>Previous</Button>
              <Button className="bg-navy text-white">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
