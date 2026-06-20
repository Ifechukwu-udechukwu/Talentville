import { motion } from "framer-motion";
import aboutHero from "@/assets/about-hero.jpg";

const team = [
  { name: "Amara Osei", role: "Founder & CEO", desc: "Visionary leader with 15 years in African entertainment and talent management." },
  { name: "Kemi Adeyemi", role: "Head of Talent", desc: "Former casting director connecting brands with Africa's most compelling voices." },
  { name: "David Mwangi", role: "Creative Director", desc: "Award-winning creative bringing cinematic storytelling to every campaign." },
  { name: "Fatima Diallo", role: "Strategy Lead", desc: "Data-driven strategist who turns cultural insights into measurable results." },
];

const About = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={aboutHero} alt="The Talentville Africa team" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">About Us</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-8">
            A creative agency built for <span className="italic font-normal">Africa's</span> <span className="gold-text">creator economy.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
            We started The Talentville Africa with a simple belief: the most powerful marketing comes from authentic African voices. We bridge the gap between brands and the creators who shape culture.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Mission/Vision/Philosophy */}
    <section className="py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: "Mission", text: "To democratize brand storytelling through the power of African creators and authentic voices." },
            { title: "Vision", text: "A world where every brand campaign feels authentic, culturally rich, and unmistakably African." },
            { title: "Philosophy", text: "Creator-led marketing isn't a trend — it's the future of communication across the continent and beyond." },
          ].map((item, i) => (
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
  </div>
);

export default About;
