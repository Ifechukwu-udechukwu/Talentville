import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Instagram } from "lucide-react";
import forBrandsHero from "@/assets/for-brands-hero.jpg";

// TEMPLATE: Replace each entry with a real team member.
type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedin?: string;
  instagram?: string;
};

const leadership: TeamMember[] = [
  {
    name: "[Founder Name]",
    role: "Founder & Chief Executive",
    bio: "Short bio — background, what they lead at Talentville, and the kind of work they're known for.",
  },
  {
    name: "[Co-Founder Name]",
    role: "Co-Founder & Managing Partner",
    bio: "Short bio — background, what they lead at Talentville, and the kind of work they're known for.",
  },
];

const team: TeamMember[] = [
  { name: "[Full Name]", role: "Head of Talent", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Head of Brand Partnerships", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Head of Production", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Creative Director", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Head of Media & Film", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Strategy Lead", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Talent Manager", bio: "One line on what they do and who they work with." },
  { name: "[Full Name]", role: "Operations & Legal", bio: "One line on what they do and who they work with." },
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
            src={member.photo}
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
        <img src={forBrandsHero} alt="The Talentville team" className="w-full h-full object-cover" />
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

    {/* Leadership */}
    <section className="py-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 max-w-2xl"
        >
          <div className="editorial-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-4">Leadership</p>
          <h2 className="text-4xl md:text-6xl font-display font-bold">
            Who leads <span className="italic font-normal">the studio.</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {leadership.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
            >
              <TeamCard member={member} large />
            </motion.div>
          ))}
        </div>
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
          className="glass-gold rounded-sm p-16 md:p-24 text-center relative overflow-hidden"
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
