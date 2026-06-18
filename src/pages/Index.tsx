import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users, TrendingUp, Eye, Star, Film, Megaphone, Sparkles, Target } from "lucide-react";
import creator1 from "@/assets/creator-1.jpg";
import creator2 from "@/assets/creator-2.jpg";
import creator3 from "@/assets/creator-3.jpg";
import creator4 from "@/assets/creator-4.jpg";
import hero1 from "@/assets/hero1.jpeg";
import hero2 from "@/assets/hero2.jpeg";
import hero3 from "@/assets/hero3.jpeg";
import hero4 from "@/assets/hero4.jpeg";
import hero5 from "@/assets/hero5.jpeg";
import hero6 from "@/assets/hero6.jpeg";
import hero7 from "@/assets/hero7.jpeg";
import hero8 from "@/assets/hero8.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: "easeOut" as const },
  }),
};

const stats = [
  { value: "200M+", label: "Total Reach", icon: Eye },
  { value: "2,000+", label: "Creators", icon: Users },
  { value: "100+", label: "Campaigns", icon: Megaphone },
  { value: "98%", label: "Client Retention", icon: Star },
];

const pillars = [
  { icon: Users, title: "Talent & Creator Networks", desc: "Connecting talent with platforms, brands and audiences." },
  { icon: Megaphone, title: "Influencer Campaigns & Brand Storytelling", desc: "Driving visibility, engagement and measurable brand impact." },
  { icon: Sparkles, title: "Productions & Creative Experiences", desc: "Creating memorable experiences that connect people with ideas and culture." },
  { icon: Film, title: "Media & Film", desc: "Crafting stories that inspire, influence and move audiences to action." },
];

const creators = [
  { name: "Fashion & Lifestyle", niche: "Visual Storytelling", followers: "2.4M", engagement: "4.8%", image: creator1 },
  { name: "Film & Production", niche: "Cinematic Content", followers: "1.8M", engagement: "5.2%", image: creator2 },
  { name: "Music & Culture", niche: "Audio & Voice", followers: "3.1M", engagement: "6.1%", image: creator3 },
  { name: "Post-Production", niche: "Editing & VFX", followers: "900K", engagement: "7.3%", image: creator4 },
];

const brands = ["Johnvents", "Capital Sage", "GTB", "Renaissance Capital", "Ecobank", "NLNG"];

const testimonials = [
  { quote: "The Talentville Africa transformed our brand presence. The creators they matched us with felt authentic and drove real results.", author: "Johnvents", role: "Brand Partner" },
  { quote: "Their understanding of African culture and internet trends is unmatched. Every campaign felt like a cultural moment.", author: "Capital Sage", role: "Brand Partner" },
  { quote: "From strategy to execution, the team delivered beyond our expectations. A true partner in the creator economy.", author: "GTB", role: "Brand Partner" },
];

const heroImages = [hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8];

const Index = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    heroImages.forEach((image) => {
      const img = new Image();
      img.src = image;
    });

    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero - Full Screen Cinematic */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <motion.img
            key={currentImage}
            src={heroImages[currentImage]}
            alt="African creators in a creative studio"
            className="w-full h-full object-cover absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" className="max-w-4xl">
            <motion.div variants={fadeUp} custom={0} className="editorial-divider mb-8" />
            <motion.p variants={fadeUp} custom={0} className="text-xs font-body font-semibold tracking-[0.4em] uppercase text-gold mb-8">
              Africa's Premier Creator Agency
            </motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-7xl lg:text-[6.5rem] font-display font-bold leading-[0.9] tracking-tight mb-8">
              Where Brands
              <br />
              Meet <span className="italic font-normal">African</span>
              <br />
              <span className="gold-text">Culture.</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-base md:text-lg text-muted-foreground max-w-xl mb-12 leading-relaxed font-light">
              We connect the world's most exciting brands with Africa's finest creators who shape culture. Strategy, talent, content, all under one roof.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-5">
              <Link
                to="/creators"
                className="inline-flex items-center gap-3 rounded-sm px-8 py-4 text-xs font-bold tracking-widest uppercase text-gold-foreground transition-all hover:opacity-90 glow-gold"
                style={{ background: "var(--gradient-gold)" }}
              >
                Book Talent <ArrowRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-sm px-8 py-4 text-xs font-bold tracking-widest uppercase border border-gold/30 text-gold hover:bg-gold/10 transition-all"
              >
                Start a Campaign
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/50 to-transparent" />
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-24 border-y border-gold/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.7 }} className="text-center">
                <stat.icon className="mx-auto mb-4 text-gold" size={22} />
                <div className="text-4xl md:text-5xl font-display font-bold gold-text mb-2">{stat.value}</div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-20"
          >
            <div className="editorial-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">
              What We Do
            </p>
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              Four pillars.
              <br />
              <span className="italic font-normal">One ecosystem.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="group glass-gold rounded-sm p-10 md:p-12 hover:border-gold/30 transition-all duration-500"
              >
                <p.icon className="text-gold mb-6" size={32} />
                <h3 className="font-display text-2xl font-semibold mb-3">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Button */}
          <div className="flex justify-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 rounded-sm px-8 py-4 text-xs font-bold tracking-widest uppercase text-gold-foreground transition-all hover:opacity-90 glow-gold"
              style={{ background: "var(--gradient-gold)" }}
            >
              Explore Our Services
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="py-32 bg-card/40">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
          >
            <div>
              <div className="editorial-divider mb-6" />
              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Our Talent</p>
              <h2 className="text-4xl md:text-6xl font-display font-bold">Featured <span className="italic font-normal">Creators</span></h2>
            </div>
            <Link to="/creators" className="text-xs font-semibold tracking-widest uppercase text-gold hover:text-gold-light flex items-center gap-2 transition-colors">
              View full roster <ArrowRight size={12} />
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {creators.map((creator, i) => (
              <motion.div key={creator.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}
                className="group glass-gold rounded-sm overflow-hidden hover:border-gold/40 transition-all duration-500 cursor-pointer"
              >
                <div className="h-56 overflow-hidden">
                  <img src={creator.image} alt={creator.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-lg">{creator.name}</h3>
                  <p className="text-xs text-gold mt-1 tracking-wide">{creator.niche}</p>
                  <div className="flex justify-between mt-5 text-xs text-muted-foreground">
                    <span>{creator.followers} followers</span>
                    <span>{creator.engagement} engagement</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-24 border-y border-gold/10">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-center text-muted-foreground mb-14">Trusted by Leading Brands</p>
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-8">
            {brands.map((brand) => (
              <span key={brand} className="font-display text-2xl md:text-3xl font-bold text-muted-foreground/25 hover:text-gold/60 transition-colors duration-500 cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-20">
            <div className="editorial-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Testimonials</p>
            <h2 className="text-4xl md:text-6xl font-display font-bold">What brands <span className="italic font-normal">say.</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}
                className="glass-gold rounded-sm p-10"
              >
                <TrendingUp className="text-gold mb-6" size={20} />
                <p className="text-foreground/90 leading-relaxed mb-8 text-base font-light italic">"{t.quote}"</p>
                <div>
                  <p className="font-display font-semibold">{t.author}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="glass-gold rounded-sm p-16 md:p-24 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10" style={{ background: "var(--gradient-gold)" }} />
            <div className="relative z-10">
              <div className="editorial-divider mx-auto mb-8" />
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Ready to go <span className="italic font-normal">viral?</span></h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">Let's build campaigns that don't just reach audiences — they move African culture forward.</p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-sm px-10 py-5 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold"
                style={{ background: "var(--gradient-gold)" }}
              >
                Start a Campaign <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
