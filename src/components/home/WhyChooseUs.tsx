import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Unmatched Expertise",
      description: "With over a decade of experience in Pakistan's premium real estate markets, we know the ins and outs of DHA and New Metro City better than anyone."
    },
    {
      title: "Guaranteed ROI",
      description: "We don't just sell property; we build portfolios. Our data-driven approach ensures you invest in areas with the highest appreciation potential."
    },
    {
      title: "100% Transparency",
      description: "From verification of files to legal transfers, we maintain complete transparency so you can invest with absolute peace of mind."
    },
    {
      title: "End-to-End Service",
      description: "Whether you are a local buyer or an overseas Pakistani, we handle everything from virtual tours to final documentation."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Image Block */}
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10">
              <img 
                src="/images/prop-3.jpg" 
                alt="Luxury Real Estate" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-gold rounded-2xl z-0"></div>
          </div>

          {/* Text Block */}
          <div className="lg:w-1/2 lg:pl-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-6">
              Why Choose <span className="text-gold">Property Guide?</span>
            </h2>
            <p className="text-slate-500 text-lg mb-8 leading-relaxed">
              We believe in building long-term relationships based on trust, integrity, and exceptional service. Here is why hundreds of clients choose us as their dedicated real estate partners.
            </p>

            <div className="space-y-6">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading font-bold text-xl text-navy mb-1">{reason.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
