import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Music, Mic, Calendar, Users, Megaphone, Tent, Briefcase, Tv, Star, Handshake, UserRound } from "lucide-react";
import { FaTiktok, FaInstagram, FaYoutube } from "react-icons/fa";
import hero1 from "@/assets/choir-optimized/loudslide1.webp";
import hero2 from "@/assets/choir-optimized/loudslide2.webp";
import hero3 from "@/assets/choir-optimized/loudslide3.webp";
import hero4 from "@/assets/choir-optimized/loudslide4.webp";
import hero5 from "@/assets/choir-optimized/loudslide5.webp";
import hero6 from "@/assets/choir-optimized/loudslide6.webp";
import hero7 from "@/assets/choir-optimized/loudslide7.webp";
import hero8 from "@/assets/choir-optimized/loudslide8.webp";
import hero9 from "@/assets/choir-optimized/loudslide9.webp";
import hero10 from "@/assets/choir-optimized/loudslide10.webp";

import osareti from "@/assets/choir-optimized/osareti.webp";
import gideon from "@/assets/choir-optimized/gideon.webp";
import flora from "@/assets/choir-optimized/flora.webp";
import maechi from "@/assets/choir-optimized/maechi.webp";
import cabrini from "@/assets/choir-optimized/cabrini.webp";
import kenny from "@/assets/choir-optimized/kenny.webp";
import elizabeth from "@/assets/choir-optimized/elizabeth.webp";
import tamara from "@/assets/choir-optimized/tamara.webp";
import precious from "@/assets/choir-optimized/precious.webp";
import cynthia from "@/assets/choir-optimized/cynthia.webp";
import anita from "@/assets/choir-optimized/anita.webp";
import troms from "@/assets/choir-optimized/troms.webp";
import jojo from "@/assets/choir-optimized/jojo.webp";
import dapo from "@/assets/choir-optimized/dapo.webp";
import freeborn from "@/assets/choir-optimized/freeborn.webp";
import peace from "@/assets/choir-optimized/peace.webp";
import faith from "@/assets/choir-optimized/faith.webp";
import david from "@/assets/choir-optimized/david.webp";
import shiiro from "@/assets/choir-optimized/shiiro.webp";




const heroImages = [hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8, hero9, hero10];

const highlights = [
  { icon: Users, label: "18 MEMBERS + 1 MUSIC DIRECTOR", value: "19" },
  { icon: Calendar, label: "DIGITAL VIEWS", value: "20M+" },
  { icon: Music, label: "Genre", value: "Contemporary Vocal Collective" },
  { icon: Mic, label: "Performances", value: "100+" },
  { icon: Star, label: "Top Countries", value: "🇳🇬 🇬🇧 🇬🇭 🇨🇦" }
];

const collectiveMembers = [
  {image: shiiro, name: "shiiro", role: "Music director"},
  { image: osareti, name: "Osareti Benjamin Ayemere" },
  { image: gideon, name: "Gideon Adesipe (GIDION)" },
  { image: flora, name: "Flora Ayodele" },
  { image: maechi, name: "MAECHI" },
  { image: cabrini, name: "Cabrini Divo" },
  { image: kenny, name: "Kenny Paul" },
  { image: elizabeth, name: "Elizabeth Iheanacho" },
  { image: tamara, name: "Tamara" },
  { image: precious, name: "Precious Oki" },
  { image: cynthia, name: "Cynthia Princewill" },
  { image: anita, name: "Anita Jini" },
  { image: troms, name: "Troms" },
  { image: jojo, name: "Jojo Vocals" },
  { image: dapo, name: "Dapo Pelmar" },
  { image: freeborn, name: "Precious Binaebi Freeborn" },
  { image: peace, name: "Peace Okenwa" },
  { image: faith, name: "Faith Afiemo" },
  { image: david, name: "David Akor" },
];

const performances = [
  {
    title: "Loud Urban Choir at Unilag - 3Kings Concert",
    subtitle: "3Kings Concert • Lagos",
    video: "/videos/loudunilag.mp4",
  },
  {
    title: "Loud Urban Choir at Chivas Regal UCL Watch Party",
    subtitle: "Chivas Regal Performance",
    video: "/videos/loudchivas.mp4",
  },
  {
    title: "Loud Urban Choir at John Alamu All-White Party",
    subtitle: "John Alamu All-White  Performance",
    video: "/videos/loudjohnalamu.mp4",
  },
  {
    title: "Loud Urban Choir at Wedding Ceremony",
    subtitle: "Special Performance",
    video: "/videos/loudwedding.mp4",
  },
];

const availableFor = [
  { icon: Mic, label: "Live Concerts" },
  { icon: Tent, label: "Festivals" },
  { icon: Briefcase, label: "Corporate Events" },
  { icon: Tv, label: "Television Performances" },
  { icon: Star, label: "Award Shows" },
  { icon: Megaphone, label: "Brand Campaigns" },
  { icon: UserRound, label: "Private Experiences" },
  { icon: Handshake, label: "Creative Collaborations" },
];

const socialLinks = [
  {
    icon: FaInstagram,
    label: "Instagram",
    url: "https://www.instagram.com/officialloud_?igsh=MXhlZG11ZnQzNGo4NQ==",
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    url: "https://youtube.com/@loudurbanchoir4306?si=ws19nEibX4Zp_6U2",
  },
  {
    icon: FaTiktok,
    label: "TikTok",
    url: "https://www.tiktok.com/@officialloud?_r=1&_t=ZS-97ili17VNae",
  },

];






const LoudUrbanChoir = () => {

  const [currentImage, setCurrentImage] = useState(0);
  const [paused, setPaused] = useState(false);
  const heroRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const current = heroRef.current;
    if (!current || paused) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const schedule = () => {
      if (cancelled) return;
      timer = setTimeout(async () => {
        if (cancelled) return;
        if (document.hidden || reducedMotion.matches) { schedule(); return; }
        const next = (currentImage + 1) % heroImages.length;
        const image = new Image();
        image.src = heroImages[next];
        try {
          await image.decode();
          if (!cancelled && !document.hidden && !reducedMotion.matches) setCurrentImage(next);
          else if (!cancelled) schedule();
        } catch { if (!cancelled) schedule(); }
      }, 4000);
    };
    void current.decode().then(schedule).catch(schedule);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [currentImage, paused]);


  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="section-hero min-h-[75vh]">
        <div className="absolute inset-0 overflow-hidden">

          <img
            ref={heroRef}
            src={heroImages[currentImage]}
            alt=""
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[50%_30%]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />

        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="editorial-divider mb-6" />
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-6">
              Loud Urban <span className="italic font-normal">Choir.</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
              Loud Urban Choir is a Nigerian contemporary vocal collective reimagining popular music through bold vocal arrangements, choral harmonies and live performances for concerts, corporate events and special occasions.
            </p>
          </motion.div>
        </div>
        <button type="button" onClick={() => setPaused(value => !value)}
          className="absolute bottom-5 right-4 z-10 rounded-sm border border-gold/30 bg-background/80 px-3 py-2 text-xs text-foreground">
          {paused ? "Play slideshow" : "Pause slideshow"}
        </button>
      </section>

      {/* Quick Stats */}
      <section className="py-20 border-y border-gold/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center "
              >
                <item.icon size={20} className="text-gold mx-auto mb-3" />
                <p className="text-2xl md:text-3xl font-display font-bold mb-1">{item.value}</p>
                <p className="text-xs tracking-widest uppercase text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Available For */}

      <section className="py-20 border-b border-gold/10">
        <div className="container mx-auto px-4 md:px-8">

          <h2 className="text-xl font-bold uppercase tracking-wider mb-10">
            Live Performances &amp; Event Bookings
          </h2>

          {/* Available For Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 border border-gold/10 rounded-sm overflow-hidden">
            {availableFor.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-4 py-8 px-4 border-r border-gold/10 last:border-r-0"
                >
                  <Icon size={34} className="text-gold" />
                  <p className="text-[11px] uppercase text-center leading-5 font-semibold">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div> <br /><br /> <br />

          {/* Social Media Grid */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {socialLinks.map((social, i) => {
              const Icon = social.icon;

              return (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-gold/20 rounded-sm hover:bg-gold/10 transition hover:scale-105"
                  title={social.label}
                  aria-label={social.label}
                >
                  <Icon className="text-gold" size={20} />
                </a>
              );
            })}
          </div>

        </div>
      </section>



      {/* About */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="editorial-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">ABOUT US:</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
              About Loud Urban <span className="italic font-normal">Choir.</span>
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed font-light">
              <p>
                The Official Loud Urban Choir is a 20-member collective of dynamic vocalists known for their captivating blend of urban contemporary music and traditional choral harmony. With rich vocal layers, polished stagecraft, and a signature sound that fuses Afrobeat influences with eclectic arrangements, Loud creates unforgettable musical moments.
              </p>
              <p>
                Formed in 2018, Loud made its major debut on the stage of Basketmouth Uncensored in 2019. Since then, the group has performed at high-profile events across corporate, social, and entertainment spaces, becoming one of the most exciting and diverse vocal ensembles on the African continent.
              </p>
              <p>
                Loud’s repertoire spans classic and contemporary covers, presented through a unique lens that celebrates creativity, diversity, and culture. The choir has shared stages with major artists including Grammy Award-winner Burna Boy, Phyno, Kizz Daniel, and Wande Coal. Brand collaborations include performances for Diageo, Coca-Cola, British Council, and RMB South Africa, among others.
              </p>
              <p>
                Loud continues to redefine what a modern vocal group can be — genre-fluid, inclusive, and globally resonant.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative h-[520px] md:h-[600px] overflow-hidden rounded-sm "
          >
            <img
              src={hero3} loading="lazy" decoding="async"
              alt="Loud Urban Choir performance"
              className="w-full h-full object-contain hover:scale-105 transition duration-700"
            />
          </motion.div>
        </div>
      </section>




      {/* Selected Performances */}
      <div className="text-center mb-16">

        <div className="editorial-divider mx-auto mb-6" />

        <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">
          Selected Performances
        </p>

        <h2 className="text-4xl md:text-6xl font-display font-bold">
          Songs &amp; live <span className="italic font-normal">performances.</span>
        </h2>

      </div>


      <div className="grid md:grid-cols-2 gap-10">

        {performances.map((show, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >

            <div className="overflow-hidden rounded-sm border border-gold/10 bg-black">

              <video
                controls
                preload="none"
                playsInline
                poster={`/videos/posters/${show.video.split("/").pop()?.replace(/\.mp4$/i, ".webp")}`}
                aria-label={show.title}
                className="w-full aspect-video object-cover"
              >
                <source src={show.video} type="video/mp4" />
              </video>

            </div>

            <div className="mt-5">

              <h3 className="text-2xl font-display font-bold">
                {show.title}
              </h3>

              <p className="text-sm uppercase tracking-widest text-gold mt-2">
                {show.subtitle}
              </p>

            </div>

          </motion.div>

        ))}

      </div>


      {/* youtube button */}
      <div className="flex justify-center mt-16">

        <a
          href="https://youtube.com/@loudurbanchoir4306?si=ws19nEibX4Zp_6U2"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-sm text-xs font-bold uppercase tracking-widest text-gold-foreground glow-gold"
          style={{ background: "var(--gradient-gold)" }}
        >
          View More On YouTube
          <ArrowRight size={14} />
        </a>

      </div>



      {/* Media / Gallery Placeholder */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 max-w-2xl"
          >
            <div className="editorial-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">MEET THE COLLECTIVE:</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              Loud Urban Choir <span className="italic font-normal">members.</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {collectiveMembers.map((member, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group"
              >

                <div className="overflow-hidden rounded-sm border border-gold/15">

                  <img
                    src={member.image} decoding="async"
                    loading="lazy"
                    alt={`${member.name} - Loud Urban Choir`}
                    className="w-full h-[380px] object-cover transition duration-500 group-hover:scale-105"
                  />

                </div>

                <div className="mt-4 text-center">

                  <h3 className="font-display text-lg md:text-xl font-semibold">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-gold">
                    {member.role}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>
        </div>
      </section>






      {/* Choir Booking FAQs */}
      <section className="py-20 border-t border-gold/10">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">

          <div className="editorial-divider mb-6" />

          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">
            Booking Information
          </p>

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-10">
            Frequently asked <span className="italic font-normal">questions.</span>
          </h2>

          <div className="space-y-4">
            {[
              {
                question: "What type of music does Loud Urban Choir perform?",
                answer: "The collective blends contemporary music, popular songs and choral harmonies through creative vocal arrangements."
              },
              {
                question: "What events can I enquire about booking Loud Urban Choir for?",
                answer: "Booking enquiries can cover live concerts, corporate events, festivals, television performances, brand campaigns and private events."
              },
              {
                question: "How much does it cost to hire a choir?",
                answer: "Contact Talentville Africa with your event location, date, performance requirements and budget to discuss availability and pricing."
              },
              {
                question: "Where can I watch Loud Urban Choir performances?",
                answer: "Explore the selected performance videos featured on this page."
              },
              {
                question: "How do I submit a Loud Urban Choir booking enquiry?",
                answer: "Use the booking button below or contact Talentville Africa with details of your proposed event."
              }
            ].map((item) => (
              <details
                key={item.question}
                className="border border-gold/15 rounded-sm p-5 md:p-6"
              >
                <summary className="cursor-pointer font-display text-lg font-semibold">
                  {item.question}
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="flex flex-wrap gap-6 mt-10">
            <Link
              to="/contact"
              className="text-gold font-semibold hover:underline"
            >
              Contact Talentville Africa
            </Link>

            <Link
              to="/services/talent-networks"
              className="text-gold font-semibold hover:underline"
            >
              Explore Talent Services
            </Link>

            <Link
              to="/services/productions-experiences"
              className="text-gold font-semibold hover:underline"
            >
              Explore Event Production
            </Link>
          </div>

        </div>
      </section>

      {/* Booking CTA */}
      <section className="pb-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-gold rounded-sm p-8 sm:p-16 md:p-24 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10" style={{ background: "var(--gradient-gold)" }} />
            <div className="relative z-10">
              <div className="editorial-divider mx-auto mb-8" />
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                Book Loud Urban <span className="italic font-normal">Choir.</span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
                For events, performances, collaborations and special appearances — get in touch to bring
                Loud Urban Choir to your stage.
              </p>
              <a
                href="https://wa.me/2348093331112?text=Hello%20I%20want%20to%20book%20Loud%20Urban%20Choir"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-sm px-10 py-5 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold"
                style={{ background: "var(--gradient-gold)" }}
              >
                Book Now <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
};

export default LoudUrbanChoir;
