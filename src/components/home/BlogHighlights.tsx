import { Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const posts = [
  {
    title: "Why DHA Lahore is the Best Investment in 2026",
    excerpt: "Discover the key reasons why investing in DHA Lahore guarantees high returns and a secure future.",
    date: "July 15, 2026",
    image: "/images/blog-1.jpg"
  },
  {
    title: "New Metro City: A Rising Star",
    excerpt: "An in-depth analysis of property value appreciation in New Metro City Kharian.",
    date: "July 10, 2026",
    image: "/images/blog-2.jpg"
  }
];

export default function BlogHighlights() {
  return (
    <section id="blog" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4 relative inline-block">
            Latest Insights
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gold rounded-full"></span>
          </h2>
          <p className="text-slate-500 text-lg mt-4">
            Stay updated with the latest real estate news and investment tips.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {posts.map((post, idx) => (
            <Card key={idx} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden bg-slate-200">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
              </div>
              <CardContent className="p-8">
                <div className="flex items-center text-gold font-semibold text-sm mb-4">
                  <Calendar className="h-4 w-4 mr-2" /> {post.date}
                </div>
                <h3 className="font-heading font-bold text-2xl text-navy mb-3 line-clamp-2 hover:text-gold transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-slate-500 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <Button variant="outline" className="border-navy text-navy hover:bg-navy hover:text-white transition-colors">
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
