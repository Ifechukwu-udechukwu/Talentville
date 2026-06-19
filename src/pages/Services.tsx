import { motion } from "framer-motion";
import { Users, Megaphone, Sparkles, Film } from "lucide-react";
import servicesHero from "@/assets/services-hero.jpg";

const sections = [
  {
    icon: Megaphone, title: "Influencer Campaigns & Brand Storytelling",
    items: ["Campaign strategy & creative direction", "Creator selection, briefing & management", "Always-on brand storytelling across platforms"],
    desc: "Driving visibility, engagement and measurable brand impact through creator-led narratives.",
  },
  {
    icon: Film, title: "Media & Film",
    items: ["Editorial & long-form content", "Branded media properties", "Documentary & narrative production"],
    desc: "Crafting stories that inspire, influence and move audiences to action.",
  },
  {
    icon: Sparkles, title: "Productions & Creative Experiences",
    items: ["Brand activations & launches", "Cultural moments & live productions", "Immersive on-ground and digital experiences"],
    desc: "Creating memorable experiences that connect people with ideas and culture.",
  },
  {
    icon: Users, title: "Talent & Creator Networks",
    items: ["Talent representation & advisory", "Brand partnerships & deal architecture", "Creator development & community"],
    desc: "Connecting talent with platforms, brands and audiences they deserve.",
  },
];

const Services = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={servicesHero} alt="Talentville services" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Our Services</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-6">
            We engineer <span className="italic font-normal">visibility.</span>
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
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;
