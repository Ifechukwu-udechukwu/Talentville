import { Link } from "react-router-dom";
import { Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/30 bg-background">
      <div className="container mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-1">
            <div className="flex flex-col items-start leading-none mb-6">
              <span className="font-display text-2xl font-bold gold-text">The Talentville</span>
              <span className="text-[10px] font-body font-medium tracking-[0.35em] uppercase text-gold/70">Africa</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We turn creators into campaigns and campaigns into culture.
            </p>
            <div className="flex gap-5 mt-8">
  {[
    {
      icon: Instagram,
      link: "https://instagram.com/talentvilleafrica",
    },
    {
      icon: Linkedin,
      link: "https://www.linkedin.com/company/the-talentville-agency/",
    },
    {
      icon: Youtube,
      link: "https://youtube.com/@thetalentvilleafrica7802",
    },
  ].map(({ icon: Icon, link }, i) => (
    <a
      key={i}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-gold transition-colors"
    >
      <Icon size={18} />
    </a>
  ))}
</div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-6 text-gold">Company</h4>
            <div className="flex flex-col gap-4">
              {["About", "Services", "Campaigns", "Contact"].map((item) => (
                <Link key={item} to={`/${item.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-gold transition-colors">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-6 text-gold">Services</h4>
            <div className="flex flex-col gap-4">
              {["Influencer Booking", "Brand Campaigns", "Experiential Marketing", "Creative Strategy"].map((item) => (
                <span key={item} className="text-sm text-muted-foreground">{item}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-6 text-gold">Get in Touch</h4>
            <p className="text-sm text-muted-foreground">hello@talentville.africa</p>
            <p className="text-sm text-muted-foreground mt-3">Lagos • Canada • USA</p>
          </div>
        </div>

        <div className="border-t border-border/30 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 The Talentville Africa. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-muted-foreground hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-gold transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
