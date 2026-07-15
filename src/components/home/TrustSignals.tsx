import { ShieldCheck, Users, Building2, TrendingUp } from "lucide-react";

const stats = [
  { icon: Building2, value: "500+", label: "Properties Listed" },
  { icon: Users, value: "300+", label: "Happy Clients" },
  { icon: TrendingUp, value: "10+", label: "Years Experience" },
  { icon: ShieldCheck, value: "100%", label: "Verified Listings" },
];

export default function TrustSignals() {
  return (
    <section className="py-16 bg-navy text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                <div className="h-16 w-16 bg-gold/20 text-gold rounded-full flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-bold text-3xl mb-2">{stat.value}</h3>
                <p className="text-slate-300 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
