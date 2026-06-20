import { motion } from "framer-motion";
import creator1 from "@/assets/creator-1.jpg";
import creator2 from "@/assets/creator-2.jpg";
import creator3 from "@/assets/creator-3.jpg";
import creator4 from "@/assets/creator-4.jpg";
import creator5 from "@/assets/creator-5.jpg";
import creator6 from "@/assets/creator-6.jpg";
import creator7 from "@/assets/creator-7.jpg";
import creator8 from "@/assets/creator-8.jpg";

const allCreators = [
  { name: "Fashion & Lifestyle", niche: "Visual Storytelling", followers: "2.4M", engagement: "4.8%", image: creator1 },
  { name: "Film & Production", niche: "Cinematic Content", followers: "1.8M", engagement: "5.2%", image: creator2 },
  { name: "Music & Culture", niche: "Audio & Voice", followers: "3.1M", engagement: "6.1%", image: creator3 },
  { name: "Post-Production", niche: "Editing & VFX", followers: "900K", engagement: "7.3%", image: creator4 },
  { name: "Digital Art", niche: "Motion & Graphics", followers: "1.5M", engagement: "5.8%", image: creator5 },
  { name: "Live Performance", niche: "Events & Activations", followers: "2.1M", engagement: "4.5%", image: creator6 },
  { name: "Urban Culture", niche: "Cityscape & Nightlife", followers: "1.2M", engagement: "8.1%", image: creator7 },
  { name: "Luxury & Craft", niche: "Texture & Material", followers: "4.2M", engagement: "3.9%", image: creator8 },
];

const Creators = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="py-32 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Talent Roster</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-6">
            Meet our <span className="italic font-normal">exceptional</span> <span className="gold-text">creators.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl font-light leading-relaxed">Curated talent across every niche — from micro-influencers to cultural icons shaping Africa's digital landscape.</p>
        </motion.div>
      </div>
    </section>

    {/* Grid */}
    <section className="pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {allCreators.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.7 }}
              className="group glass-gold rounded-sm overflow-hidden hover:border-gold/40 transition-all duration-500 cursor-pointer"
            >
              <div className="h-56 overflow-hidden">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg">{c.name}</h3>
                <p className="text-xs text-gold mt-1 tracking-wide">{c.niche}</p>
                <div className="flex justify-between mt-5 text-xs text-muted-foreground">
                  <span>{c.followers} followers</span>
                  <span>{c.engagement} eng.</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Creators;
