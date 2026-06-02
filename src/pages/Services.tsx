import { motion } from "framer-motion";
import { Users, Megaphone, Sparkles, Target } from "lucide-react";
import servicesHero from "@/assets/services-hero.jpg";

const sections = [
  {
    icon: Users, title: "Influencer Booking & Management",
    items: ["Creator discovery & vetting", "Negotiation & contracting", "Campaign coordination & reporting"],
    desc: "We find, vet, and manage the perfect creators for your brand across every platform.",
  },
  {
    icon: Megaphone, title: "Brand Campaigns",
    items: ["Influencer marketing strategy", "Social media campaigns", "Creator collaborations & co-creation"],
    desc: "End-to-end campaign execution that turns creative ideas into cultural moments.",
  },
  {
    icon: Sparkles, title: "Experiential Marketing",
    items: ["Brand activations & pop-ups", "Event-driven influencer campaigns", "Immersive digital experiences"],
    desc: "Physical and digital experiences that bring brands to life through creator partnerships.",
  },
  {
    icon: Target, title: "Creative & Strategy",
    items: ["Campaign ideation & concepting", "Brand storytelling", "Digital strategy & analytics"],
    desc: "Data-informed creative strategy rooted in African culture and global trends.",
  },
];

const Services = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={servicesHero} alt="Creator in studio" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Our Services</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-6">
            Everything your brand needs to <span className="italic font-normal">win</span> with <span className="gold-text">creators.</span>
          </h1>
        </motion.div>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {sections.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * i, duration: 0.7 }}
              className="glass-gold rounded-sm p-10 md:p-12 group hover:border-gold/30 transition-all duration-500"
            >
              <s.icon className="text-gold mb-6" size={32} />
              <h2 className="font-display text-2xl font-semibold mb-3">{s.title}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
              <ul className="space-y-3">
                {s.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;
