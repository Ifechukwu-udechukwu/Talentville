import { motion } from "framer-motion";
import { TrendingUp, Eye, Users } from "lucide-react";
import campaignsHero from "@/assets/campaigns-hero.jpg";

const campaigns = [

  {
    brand: "Johnvents",

    goal:
      "3-in-1 Campaign Launch — a 360 pan-Nigerian roll-out campaign",

    creators:
      "150 creators + 3 brand ambassadors",

    reach:
      "80M",

    engagement:
      "9.4%",

    impressions:
      "250M",

    color:
      "from-gold to-gold-dark"
  },



  {
    brand: "Ecobank",

    goal:
      "The Bank & Chill — digital campaign for online banking",

    creators:
      "3 brand ambassadors",

    reach:
      "35M",

    engagement:
      "7.2%",

    impressions:
      "90M",

    color:
      "from-primary to-accent"
  },




  // VISA ON ARRIVAL

  {
    brand:
      "Visa on Arrival",

    goal:
      "Travel reality series connecting audiences through immersive journeys across Africa.",


    creators:
      "300+ actors casted",


    reach:
      "100M+",


    engagement:
      "9.5%",


    impressions:
      "9 Seasons",


    color:
      "from-green-400 to-green-700"

  },





  // GTCO ANNUAL END OF YEAR CONCERTS

  {
    brand:
      "GTCO Annual End of Year Concerts",


    goal:
      "One of Africa’s biggest corporate entertainment experiences featuring world-class live performances.",


    creators:
      "50+ Artists | 100+ Crew",


    reach:
      "300M+",


    engagement:
      "9.4%",


    impressions:
      "3 Editions",


    color:
      "from-orange-400 to-orange-700"

  },







  // SING WITH LOUD

  {
    brand:
      "Sing With Loud",


    goal:
      "An immersive Christmas concert experience celebrating music, culture and live performance.",


    creators:
      "20+ Artists | 30+ Crew",


    reach:
      "500k+",


    engagement:
      "9%",


    impressions:
      "2 Editions",


    color:
      "from-gray-400 to-gray-700"

  }


];

const Campaigns = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={campaignsHero} loading="eager" fetchPriority="high" alt="Campaign showcase" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Case Studies</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-6">
            Campaigns that <span className="italic font-normal">moved</span> <span className="gold-text">culture.</span>
          </h1>
        </motion.div>
      </div>
    </section>

    {/* Campaign Cards */}
    <section className="py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="space-y-12">
          {campaigns.map((c, i) => (
            <motion.div key={c.brand} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8 }}
              className="glass-gold rounded-sm overflow-hidden"
            >
              <div className={`h-40 bg-gradient-to-r ${c.color} opacity-50`} />
              <div className="p-10 md:p-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">{c.brand}</h2>
                <p className="text-muted-foreground mb-8">{c.goal}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <Users size={18} className="text-gold mb-2" />
                    <p className="text-lg font-display font-semibold">{c.creators}</p>
                    <p className="text-xs text-muted-foreground">Creators</p>
                  </div>
                  <div>
                    <Eye size={18} className="text-gold mb-2" />
                    <p className="text-lg font-display font-semibold">{c.reach}</p>
                    <p className="text-xs text-muted-foreground">Reach</p>
                  </div>
                  <div>
                    <TrendingUp size={18} className="text-gold mb-2" />
                    <p className="text-lg font-display font-semibold">{c.engagement}</p>
                    <p className="text-xs text-muted-foreground">Engagement</p>
                  </div>
                  <div>
                    <Eye size={18} className="text-gold mb-2" />
                    <p className="text-lg font-display font-semibold">{c.impressions}</p>
                    <p className="text-xs text-muted-foreground">Impressions</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Campaigns;
