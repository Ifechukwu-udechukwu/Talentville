import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Instagram } from "lucide-react";
import forBrandsHero from "@/assets/for-brands-hero.jpg";
import ann from "@/assets/ann.jpeg";
import timilehin from "@/assets/timilehin .jpeg";
import amosu from "@/assets/amosu.png";
import ademola from "@/assets/ademola.jpeg";
import amarachi from "@/assets/amarachi.jpeg";
import raheem from "@/assets/raheem.jpeg";
import okenwa from "@/assets/okenwa.jpeg";
import gbohunmi from "@/assets/gbohunmi.jpeg";

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedin?: string;
  instagram?: string;
};


const team: TeamMember[] = [
  { name: "[Ann Obaseki ]", role: "Founder & Chief Executive", bio: " ", photo: ann, },
  { name: "[Oluwaseyifunmi Timilehin ]", role: "Producer", bio: " ", photo: timilehin, },
  { name: "[Mofaramola Amosu]", role: "Road Manager & Producer", bio: " ", photo: amosu, },
  { name: "[Ademola Adebambo ]", role: "Head of Operations & Associate Producer", bio: " ", photo: ademola },
  { name: "[Amarachi Ngwaba ]", role: "Head of Events", bio: " ", photo: amarachi, },
  { name: "[Raheem Moses]", role: "Head of music", bio: " ", photo: raheem },
  { name: "[Peace Okenwa]", role: "Partnerships & Collaborations", bio: " ", photo: okenwa, },
  { name: "[Gbohunmi David ]", role: "Content Coordinator", bio: " ", photo: gbohunmi },
];

const TeamCard = ({ member, large = false }: { member: TeamMember; large?: boolean }) => {
  const initials = member.name
    .replace(/\[|\]/g, "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="group">
      <div
        className={`relative overflow-hidden rounded-sm bg-card border border-gold/15 mb-5 ${
          large ? "aspect-[4/5]" : "aspect-[3/4]"
        }`}
      >
        {member.photo ? (
          <img
            src={member.photo} loading="lazy" decoding="async"
            alt={member.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-card to-background">
            <span className="font-display text-5xl text-gold/30">{initials}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/90 to-transparent" />
      </div>
      <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-gold mb-2">
        {member.role}
      </p>
      <h3 className={`font-display font-semibold mb-2 ${large ? "text-2xl" : "text-lg"}`}>
        {member.name}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{member.bio}</p>
      {(member.linkedin || member.instagram) && (
        <div className="flex items-center gap-3">
          {member.linkedin && (
            <a
              href={member.linkedin}
              aria-label={`LinkedIn: ${member.name}`}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-gold transition-colors"
            >
              <Linkedin size={14} />
            </a>
          )}
          {member.instagram && (
            <a
              href={member.instagram}
              aria-label={`Instagram: ${member.name}`}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-gold transition-colors"
            >
              <Instagram size={14} />
            </a>
          )}
        </div>
      )}
    </div>
  );
};

const OurTeam = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="section-hero min-h-[70vh]">
      <div className="absolute inset-0">
        <img src={forBrandsHero} loading="eager" fetchPriority="high" alt="The Talentville team" className="w-full h-full object-cover" />
        <div className="section-hero-overlay" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Our Team</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-8">
            The people behind <span className="italic font-normal">the</span>{" "}
            <span className="gold-text">work.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
            A deliberate team of strategists, producers, managers and creatives — building the
            platforms, partnerships and stories that move African culture forward.
          </p>
        </motion.div>
      </div>
    </section>




    {/* Team */}
    <section className="pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">The Team</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            The people we <span className="italic font-normal">work with.</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
            >
              <TeamCard member={member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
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
              Work with <span className="italic font-normal">the team.</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
              Brief us on what you're building — we'll come back with a perspective, not just a
              proposal.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-sm px-10 py-5 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold"
              style={{ background: "var(--gradient-gold)" }}
            >
              Contact Us <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default OurTeam;
