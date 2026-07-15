import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ali Hassan",
    role: "Overseas Investor",
    content: "Property Guide made buying my house in DHA Phase 6 incredibly easy. Their professionalism and transparency were refreshing. Highly recommended!",
    avatar: "A"
  },
  {
    name: "Fatima Qureshi",
    role: "Home Buyer",
    content: "I invested in New Metro City through Property Guide, and the ROI has been fantastic. They gave honest, data-driven advice.",
    avatar: "F"
  },
  {
    name: "Usman Tariq",
    role: "Business Owner",
    content: "Selling my commercial plot was a breeze. They handled all the paperwork and found a buyer in record time at a great price.",
    avatar: "U"
  },
  {
    name: "Zainab Malik",
    role: "Investor",
    content: "The team is exceptionally knowledgeable about the DHA market. They guided me to a prime plot in Prism 9 that has already appreciated significantly.",
    avatar: "Z"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4 relative inline-block">
            What Our Clients Say
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gold rounded-full"></span>
          </h2>
          <p className="text-slate-500 text-lg mt-4">
            Don't just take our word for it. Here are success stories from our valued clients.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {testimonials.map((test, index) => (
                <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/2">
                  <div className="p-1">
                    <Card className="border-none shadow-lg bg-slate-50 relative pt-12 pb-6 px-8 h-full">
                      <Quote className="absolute top-6 right-8 h-12 w-12 text-gold/20" />
                      <CardContent className="p-0 flex flex-col h-full justify-between">
                        <p className="text-slate-600 italic mb-8 relative z-10 leading-relaxed text-lg">
                          "{test.content}"
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-full bg-navy flex items-center justify-center text-gold font-heading font-bold text-xl">
                            {test.avatar}
                          </div>
                          <div>
                            <h4 className="font-heading font-bold text-navy">{test.name}</h4>
                            <p className="text-sm text-slate-500 font-medium">{test.role}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-white text-navy border-slate-200 hover:bg-gold hover:text-navy hover:border-gold" />
            <CarouselNext className="hidden md:flex -right-12 bg-white text-navy border-slate-200 hover:bg-gold hover:text-navy hover:border-gold" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
