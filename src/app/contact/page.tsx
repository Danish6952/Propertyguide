import ContactSection from "@/components/home/ContactSection";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-navy py-16 pt-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-dha.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">Contact Us</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">We are here to help you find your dream property. Reach out to our experts today.</p>
        </div>
      </div>

      <div className="-mt-16 relative z-20 pb-20">
        <ContactSection />
      </div>
    </div>
  );
}
