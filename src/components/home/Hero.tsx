import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/hero-dha.jpg")' }}
      >
        <div className="absolute inset-0 bg-navy/70 mix-blend-multiply" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight">
          Find Your Dream Property in <br className="hidden md:block" /><span className="text-gold">DHA & New Metro City</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12">
          Your trusted real estate partner for luxurious living and high-return investments in Pakistan.
        </p>

        {/* Advanced Search Bar */}
        <div className="bg-white rounded-xl p-4 md:p-6 shadow-2xl max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            <div className="flex flex-col text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">City/Area</label>
              <Select>
                <SelectTrigger className="w-full border-none shadow-none font-semibold text-navy focus:ring-0 px-1 text-base">
                  <SelectValue placeholder="Any Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dha-lahore">DHA Lahore</SelectItem>
                  <SelectItem value="new-metro">New Metro City</SelectItem>
                  <SelectItem value="dha-multan">DHA Multan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="hidden md:block w-px h-12 bg-slate-200 justify-self-center self-center" />

            <div className="flex flex-col text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">Property Type</label>
              <Select>
                <SelectTrigger className="w-full border-none shadow-none font-semibold text-navy focus:ring-0 px-1 text-base">
                  <SelectValue placeholder="Any Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="hidden md:block w-px h-12 bg-slate-200 justify-self-center self-center" />

            <div className="flex flex-col text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">Price Range</label>
              <Select>
                <SelectTrigger className="w-full border-none shadow-none font-semibold text-navy focus:ring-0 px-1 text-base">
                  <SelectValue placeholder="Any Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-5">Under 5 Crore</SelectItem>
                  <SelectItem value="5-15">5 - 15 Crore</SelectItem>
                  <SelectItem value="15-plus">15+ Crore</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="hidden md:block w-px h-12 bg-slate-200 justify-self-center self-center" />

            <div className="flex flex-col text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">Size (Marla)</label>
              <Select>
                <SelectTrigger className="w-full border-none shadow-none font-semibold text-navy focus:ring-0 px-1 text-base">
                  <SelectValue placeholder="Any Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 Marla</SelectItem>
                  <SelectItem value="10">10 Marla</SelectItem>
                  <SelectItem value="20">1 Kanal (20 Marla)</SelectItem>
                  <SelectItem value="40">2 Kanal (40 Marla)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full h-full min-h-[48px] bg-navy hover:bg-navy-light text-gold font-bold text-lg rounded-lg transition-all duration-300 shadow-md hover:shadow-lg mt-4 md:mt-0 md:col-start-5 md:row-start-1">
              Search
            </Button>
            
          </div>
        </div>
      </div>
    </section>
  );
}
