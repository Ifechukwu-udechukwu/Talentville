import { motion } from "framer-motion";
import aboutHero from "@/assets/about-hero.jpg";

const beliefs = [
  { title: "Talent is infrastructure.", text: "Creative people are the most valuable assets in any modern economy. We invest in them like it." },
  { title: "Influence is designed.", text: "Visibility, relevance and audience trust are engineered through strategy — not accident." },
  { title: "Culture moves markets.", text: "Brands that move with culture, not against it, build the most durable equity." },
];

const impact = [
  { value: "200M+", label: "Audiences Reached" },
  { value: "2,000+", label: "Creators in Network" },
  { value: "100+", label: "Campaigns Delivered" },
  { value: "98%", label: "Partner Retention" },
];

const About = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={aboutHero} loading="eager" fetchPriority="high" alt="Inside Talentville" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">About</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-8">
            A company built to <span className="italic font-normal">engineer</span> <span className="gold-text">visibility.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
            Talentville is a strategy, talent and storytelling company. We help brands, institutions and creatives build cultural relevance and lasting audience connection.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Who We Are */}
    <section className="py-32">
      <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Who We Are</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">A bridge between talent, brands and <span className="italic font-normal">culture.</span></h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="space-y-6 text-muted-foreground leading-relaxed font-light">
          <p>We work at the intersection of media, brand strategy and the creative economy. Our practice spans influencer campaigns, productions, live experiences and the talent networks that bring them to life.</p>
          <p>Across every engagement, our craft is the same: take raw creative energy and shape it into measurable visibility, equity and impact for the people and organisations we partner with.</p>
        </motion.div>
      </div>
    </section>

    {/* What We Believe */}
    <section className="py-32 bg-card/40">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-20">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">What We Believe</p>
          <h2 className="text-4xl md:text-6xl font-display font-bold">Three <span className="italic font-normal">convictions.</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {beliefs.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 * i, duration: 0.7 }}
              className="glass-gold rounded-sm p-10"
            >
              <h3 className="font-display text-xl font-semibold mb-4 text-gold">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Our Impact */}
    <section className="py-32 border-y border-gold/10">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-16">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Our Impact</p>
          <h2 className="text-4xl md:text-6xl font-display font-bold">Measured in <span className="italic font-normal">audiences moved.</span></h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {impact.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.7 }} className="text-center">
              <div className="text-4xl md:text-6xl font-display font-bold gold-text mb-2">{stat.value}</div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Our Vision */}
    <section className="py-32">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="editorial-divider mx-auto mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Our Vision</p>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
            To build the infrastructure that powers <span className="italic font-normal">Africa's</span> <span className="gold-text">creative impact</span> economy.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
            From the brands we partner with today to the platforms we are building for tomorrow — every project is a step toward a continent whose talent, culture and ideas travel further than ever before.
          </p>
        </motion.div>
      </div>
    </section>
  </div>
);

export default About;
