import NewYearStageSlot from "@/components/NewYearStageSlot";
import { heroSrcSets } from "@/data/heroResponsive";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users, TrendingUp, Eye, Star, Film, Megaphone, Sparkles } from "lucide-react";
import creator2 from "@/assets/creator-2.jpg";
import creator3 from "@/assets/creator-3.jpg";
import creator4 from "@/assets/creator-4.jpg";
import hero1 from "@/assets/hero1.jpeg";
import hero2 from "@/assets/hero2.jpeg";
import hero4 from "@/assets/hero4.jpeg";
import hero5 from "@/assets/hero5.jpeg";
import hero6 from "@/assets/hero6.jpeg";
import hero7 from "@/assets/hero7.jpeg";
import hero8 from "@/assets/hero8.jpeg";
import johnvents from "@/assets/johnvents.png";
import sage from "@/assets/sage.jpeg";
import gtb from "@/assets/gtb.png";
import rena from "@/assets/rena.png";
import eco from "@/assets/eco.webp";
import nlng from "@/assets/nlng.jpeg";
import brand from "@/assets/brand.jpeg";


const stats = [
  { value: "200M+", label: "Total Reach", icon: Eye },
  { value: "2,000+", label: "Creators", icon: Users },
  { value: "100+", label: "Campaigns", icon: Megaphone },
  { value: "98%", label: "Client Retention", icon: Star },
];

const pillars = [
  { icon: Users, title: "Talent & Creator Networks", desc: "Talent management, creator representation and strategic brand partnerships connecting African talent with brands and audiences.", href: "/services/talent-networks" },
  { icon: Megaphone, title: "Influencer Campaigns & Brand Storytelling", desc: "Influencer marketing, creator-led campaigns and brand storytelling designed to drive engagement and measurable impact.", href: "/services/influencer-campaigns" },
  { icon: Sparkles, title: "Productions & Creative Experiences", desc: "Brand activation, experiential marketing and live event production connecting people with ideas and culture.", href: "/services/productions-experiences" },
  { icon: Film, title: "Media & Film", desc: "Creative media production, branded content and visual storytelling that inspire, influence and move audiences to action.", href: "/services/media-film" },
];

const workTiles = [
  { label: "Brands", image: brand },
  { label: "Productions", image: creator2 },
  { label: "Experiences", image: creator3 },
  { label: "Talent", image: creator4 },
];

const brands = [
  { name: "Johnvents", logo: johnvents },
  { name: "Capital Sage", logo: sage },
  { name: "GTB", logo: gtb },
  { name: "Renaissance Capital", logo: rena },
  { name: "Ecobank", logo: eco },
  { name: "NLNG", logo: nlng },
];

const testimonials = [
  { quote: "The Talentville Africa transformed our brand presence. The creators they matched us with felt authentic and drove real results.", author: "Johnvents", role: "Brand Partner" },
  { quote: "Their understanding of African culture and internet trends is unmatched. Every campaign felt like a cultural moment.", author: "Capital Sage", role: "Brand Partner" },
  { quote: "From strategy to execution, the team delivered beyond our expectations. A true partner in the creator economy.", author: "GTB", role: "Brand Partner" },
];

const heroImages = [hero1, hero2, hero4, hero5, hero6, hero7, hero8];
const heroSizes = "100vw";

const Index = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const heroRef = useRef<HTMLImageElement>(null);
  const [paused, setPaused] = useState(false);
  const [newYearVisible, setNewYearVisible] = useState(false);
  const [logosPaused, setLogosPaused] = useState(false);

  useEffect(() => {
    const current = heroRef.current;
    if (!current || paused || newYearVisible) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const schedule = () => {
      if (cancelled) return;
      timer = setTimeout(async () => {
        if (cancelled) return;
        if (document.hidden || reducedMotion.matches || current.getBoundingClientRect().bottom <= 0) {
          schedule();
          return;
        }
        const next = (currentImage + 1) % heroImages.length;
        const image = new Image();
        image.fetchPriority = "low";
        image.sizes = heroSizes;
        image.srcset = heroSrcSets[next];
        image.src = heroImages[next];
        try {
          await image.decode();
          if (!cancelled && !document.hidden && !reducedMotion.matches) {
            setCurrentImage(next);
          } else if (!cancelled) {
            schedule();
          }
        } catch {
          if (!cancelled) schedule();
        }
      }, currentImage === 0 ? 10000 : 5000);
    };

    void current.decode().then(schedule).catch(schedule);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [currentImage, paused, newYearVisible]);

  return (
    <div className="overflow-hidden">
      {/* Hero - Full Screen Cinematic */}
      <section data-talentville-hero className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            ref={heroRef}
            src={heroImages[currentImage]}
            srcSet={heroSrcSets[currentImage]}
            sizes={heroSizes}
            alt=""
            className="w-full h-full object-cover absolute inset-0"
            loading="eager"
            fetchPriority={currentImage === 0 ? "high" : "auto"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </div>
        <div data-tal-hero-content aria-hidden={newYearVisible || undefined} style={{ visibility: newYearVisible ? "hidden" : undefined }} className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="editorial-divider mb-8" />
            <p
              className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-muted-foreground mb-6"
            >
              Building the bridge between
            </p>
           <h1 className="font-display font-bold leading-[0.9] tracking-tight mb-10 text-5xl md:text-7xl lg:text-[7.5rem]">
              <span className="italic font-normal">Talent,</span> <span className="italic font-normal">Culture</span>
              <br />
              & <span className="gold-text">Impact.</span>
            </h1>
            <div className="flex flex-wrap gap-5">
              <Link
                to="/our-team"
                className="inline-flex items-center gap-3 rounded-sm px-8 py-4 text-xs font-bold tracking-widest uppercase text-gold-foreground transition-all hover:opacity-90 glow-gold"
                style={{ background: "var(--gradient-gold)" }}
              >
                OUR TEAM <ArrowRight size={14} />
              </Link>

            </div>
          </div>
        </div>
        <NewYearStageSlot onVisibility={setNewYearVisible} />
        <button
          type="button"
          style={{ visibility: newYearVisible ? "hidden" : undefined }}
          onClick={() => setPaused((value) => !value)}
          className="absolute bottom-5 right-4 z-10 rounded-sm border border-gold/30 bg-background/80 px-3 py-2 text-xs text-foreground"
        >
          {paused ? "Play slideshow" : "Pause slideshow"}
        </button>
      </section>

      {/* Stats */}
      <section className="py-24 border-y border-gold/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="mx-auto mb-4 text-gold" size={22} />
                <div className="text-4xl md:text-5xl font-display font-bold gold-text mb-2">{stat.value}</div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-32 border-y border-gold/10">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="editorial-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Who We Are</p>
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              We Engineer <span className="italic font-normal">Visibility.</span>
            </h2>
          </div>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
            Talentville Africa is a creative and talent agency in Nigeria, connecting brands with creators through influencer marketing, talent management, media production and creative experiences. We sit at the intersection of strategy, talent and culture. Influence is not accidental. It is designed.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((p) => (
              <Link
                to={p.href}
                key={p.title}
                className="group glass-gold rounded-sm p-10 md:p-12 hover:border-gold/30 transition-all duration-500"
              >
                <p.icon className="text-gold mb-6" size={32} />
                <h3 className="font-display text-2xl font-semibold mb-3">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {p.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold">
                  Explore service <ArrowRight size={14} />
                </span>
              </Link>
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

      {/* Our Work tiles */}
      <section className="py-32 bg-card/40">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <div className="editorial-divider mb-6" />
              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Our Work</p>
              <h2 className="text-4xl md:text-6xl font-display font-bold">Brands. Productions.<br /><span className="italic font-normal">Experiences. Talent.</span></h2>
            </div>
            <Link to="/our-work" className="text-xs font-semibold tracking-widest uppercase text-gold hover:text-gold-light flex items-center gap-2 transition-colors">
              View impact stories <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {workTiles.map((tile) => (
              <div key={tile.label}
                className="relative h-80 group overflow-hidden rounded-sm glass-gold"
              >
                <img src={tile.image} alt={tile.label} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-display text-2xl font-bold gold-text">{tile.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Company We Keep â€” sliding logos + testimonials */}
      <section className="py-32 border-y border-gold/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 text-center">
            <div className="editorial-divider mx-auto mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">The Company We Keep</p>
            <h2 className="text-4xl md:text-6xl font-display font-bold">Brands we <span className="italic font-normal">keep.</span></h2>
          </div>
        </div>

        {/* Sliding logos marquee */}
        <div className="container mx-auto px-4 mb-4 text-center"><button type="button" className="text-xs text-gold border border-gold/30 rounded-sm px-3 py-2" onClick={() => setLogosPaused(value => !value)}>{logosPaused ? "Play partner logos" : "Pause partner logos"}</button></div>
        <div className="relative overflow-hidden mb-20" role="group" aria-label="Partner brands">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex w-max animate-marquee gap-16 md:gap-24 px-8 items-center" style={{ animationPlayState: logosPaused ? "paused" : "running" }}>

            {[...brands, ...brands, ...brands].map((brand, i) => (

              <div
                key={`${brand.name}-${i}`}
                aria-hidden={i >= brands.length ? true : undefined}
                className="flex items-center gap-4 whitespace-nowrap group"
              >

                <img
                  src={brand.logo}
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="h-10 md:h-14 w-auto object-contain opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                />

                <span
                  className="font-display text-3xl md:text-4xl font-bold text-muted-foreground group-hover:text-gold transition-colors duration-500"
                >
                  {brand.name}
                </span>

              </div>

            ))}

          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-20">
            <div className="editorial-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Testimonials</p>
            <h2 className="text-4xl md:text-6xl font-display font-bold">What brands <span className="italic font-normal">say.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i}
                className="glass-gold rounded-sm p-10"
              >
                <TrendingUp className="text-gold mb-6" size={20} />
                <p className="text-foreground/90 leading-relaxed mb-8 text-base font-light italic">"{t.quote}"</p>
                <div>
                  <p className="font-display font-semibold">{t.author}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div
            className="glass-gold rounded-sm p-8 sm:p-16 md:p-24 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10" style={{ background: "var(--gradient-gold)" }} />
            <div className="relative z-10">
              <div className="editorial-divider mx-auto mb-8" />
               <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Let's build the <span className="italic font-normal">next chapter.</span></h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">Every great collaboration starts with a conversation.</p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-sm px-10 py-5 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold"
                style={{ background: "var(--gradient-gold)" }}
              >
                contact Us <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
