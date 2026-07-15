import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Contact Info Block */}
          <div className="bg-navy text-white p-10 lg:p-16 lg:w-2/5 flex flex-col justify-between relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-slate-300 mb-12 text-lg">
                Have a question or looking to invest? Our expert consultants are ready to assist you.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/5 rounded-full flex items-center justify-center text-gold shrink-0 border border-white/10">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg">Call Us</h4>
                    <p className="text-slate-300 mt-1">+92 300 0000000</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/5 rounded-full flex items-center justify-center text-gold shrink-0 border border-white/10">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg">Email Us</h4>
                    <p className="text-slate-300 mt-1">info@propertyguide.com.pk</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/5 rounded-full flex items-center justify-center text-gold shrink-0 border border-white/10">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg">Visit Us</h4>
                    <p className="text-slate-300 mt-1">DHA Phase 6, Main Boulevard, Lahore, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Block */}
          <div className="p-10 lg:p-16 lg:w-3/5 bg-slate-50">
            <h3 className="font-heading text-2xl font-bold text-navy mb-8">Send us a Message</h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Your Name</label>
                  <Input placeholder="John Doe" className="bg-white border-slate-200 h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-white border-slate-200 h-12" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <Input type="tel" placeholder="+92 3XX XXXXXXX" className="bg-white border-slate-200 h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">I am interested in...</label>
                  <Select>
                    <SelectTrigger className="bg-white border-slate-200 h-12">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buying">Buying Property</SelectItem>
                      <SelectItem value="selling">Selling Property</SelectItem>
                      <SelectItem value="investment">Investment Advice</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Your Message</label>
                <Textarea placeholder="Tell us about your requirements..." className="bg-white border-slate-200 min-h-[150px] resize-none" />
              </div>

              <Button className="w-full bg-navy hover:bg-navy-light text-gold font-bold text-lg h-14 shadow-md hover:shadow-xl transition-all duration-300">
                Send Message
              </Button>
            </form>
          </div>
          
          
        </div>

        {/* Map Block */}
        <div className="w-full h-96 mt-12 rounded-2xl overflow-hidden shadow-2xl">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108920.89204052309!2d74.3855523!3d31.442998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391906a27e742893%3A0xcda6b0086fbfecc8!2sDHA%20Phase%206%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1715093123456!5m2!1sen!2s"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full object-cover"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
