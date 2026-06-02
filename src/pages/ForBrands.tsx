import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Users, Palette, Rocket } from "lucide-react";
import forBrandsHero from "@/assets/for-brands-hero.jpg";

const steps = [
  { icon: BarChart3, title: "Strategy", desc: "We analyze your brand, audience, and goals to build a tailored plan." },
  { icon: Users, title: "Creators", desc: "We match you with creators who authentically align with your brand." },
  { icon: Palette, title: "Content", desc: "Creators produce scroll-stopping content that resonates across Africa." },
  { icon: Rocket, title: "Results", desc: "We measure, optimize, and deliver transparent performance reports." },
];

const ForBrands = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={forBrandsHero} alt="African brand activation event" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">For Brands</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-8">
            Influencer marketing that <span className="italic font-normal">actually</span> <span className="gold-text">works.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
            Creator-led campaigns outperform traditional ads by 11x. We help brands tap into Africa's creator economy with strategy, talent, and measurable results.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Process Steps */}
    <section className="pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 * i, duration: 0.7 }}
              className="glass-gold rounded-sm p-8 text-center group"
            >
              <div className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center glow-gold" style={{ background: "var(--gradient-gold)" }}>
                <s.icon size={22} className="text-gold-foreground" />
              </div>
              <p className="text-xs text-gold tracking-widest uppercase mb-3">Step {i + 1}</p>
              <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="glass-gold rounded-sm p-16 md:p-24 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10" style={{ background: "var(--gradient-gold)" }} />
          <div className="relative z-10">
            <div className="editorial-divider mx-auto mb-8" />
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Let's build something <span className="italic font-normal">unforgettable.</span></h2>
            <p className="text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed">Tell us about your brand and we'll craft a campaign that cuts through the noise.</p>
            <Link to="/contact" className="inline-flex items-center gap-3 rounded-sm px-10 py-5 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold" style={{ background: "var(--gradient-gold)" }}>
              Start a Campaign <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default ForBrands;
