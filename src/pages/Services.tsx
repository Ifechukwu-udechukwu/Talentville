import { motion } from "framer-motion";
import { Users, Megaphone, Sparkles, Film } from "lucide-react";
import { Link } from "react-router-dom";
import servicesHero from "@/assets/services-hero.jpg";


const sections = [


  // ===============================
  // INFLUENCER CAMPAIGNS
  // ===============================

  {
    slug: "influencer-campaigns",

    icon: Megaphone,

    title: "Influencer Campaigns & Brand Storytelling",

    items: [
      "Campaign strategy & creative direction",
      "Creator selection, briefing & management",
      "Always-on brand storytelling across platforms"
    ],

    desc:
    "Influencer marketing, creator partnerships and campaign management designed to drive brand visibility and measurable engagement.",
  },




  // ===============================
  // MEDIA & FILM
  // ===============================

  {
    slug: "media-film",

    icon: Film,

    title: "Media & Film",

    items: [
      "Editorial & long-form content",
      "Branded media properties",
      "Documentary & narrative production"
    ],

    desc:
    "Media and film production, branded content and visual storytelling that inspire and engage audiences.",
  },





  // ===============================
  // PRODUCTIONS & CREATIVE EXPERIENCES
  // ===============================

  {
    slug: "productions-experiences",

    icon: Sparkles,

    title: "Productions & Creative Experiences",

    items: [
      "Brand activations & launches",
      "Cultural moments & live productions",
      "Immersive experiences"
    ],

    desc:
    "Brand activation, experiential marketing and live event production that connect people with ideas and culture.",
  },





  // ===============================
  // TALENT NETWORKS
  // ===============================

  {
    slug: "talent-networks",

    icon: Users,

    title: "Talent & Creator Networks",

    items:[
      "Talent representation",
      "Brand partnerships",
      "Creator development"
    ],

    desc:
    "Talent management, creator representation and strategic brand partnerships connecting African talent with new opportunities."
  }


];




const Services = () => (


<div className="overflow-hidden">



<section className="section-hero min-h-[70vh]">



<div className="absolute inset-0">


<img

src={servicesHero} loading="eager" fetchPriority="high"

alt="Talentville services"

className="w-full h-full object-cover"

/>



<div className="section-hero-overlay" />


</div>






<div className="container mx-auto px-4 md:px-8 relative z-10">



<motion.div

initial={{opacity:0,y:40}}

animate={{opacity:1,y:0}}

transition={{duration:0.8}}

className="max-w-3xl"

>




<div className="editorial-divider mb-6" />



<p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">

Our Services

</p>




<h1 className="text-5xl md:text-7xl font-display font-bold">

We engineer{" "}

<span className="italic font-normal">

visibility.

</span>


</h1>



</motion.div>


</div>


</section>








<section className="py-32">



<div className="container mx-auto px-4 md:px-8">



<div className="grid grid-cols-1 md:grid-cols-2 gap-10">





{sections.map((s,i)=>(




<Link

key={s.slug}

to={`/services/${s.slug}`}

>




<motion.div


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


viewport={{
once:true
}}


transition={{
delay:i*0.1,
duration:0.7
}}



className="
glass-gold
rounded-sm
p-10
md:p-12
group
hover:border-gold/30
transition-all
duration-500
cursor-pointer
"


>





<s.icon

className="text-gold mb-6"

size={32}

/>






<h2 className="font-display text-2xl font-semibold mb-3">


{s.title}


</h2>






<p className="text-muted-foreground text-sm leading-relaxed">


{s.desc}


</p>




</motion.div>



</Link>




))}




</div>




</div>




</section>






</div>


);



export default Services;
