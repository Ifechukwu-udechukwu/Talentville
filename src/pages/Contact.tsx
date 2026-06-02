import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Instagram, Twitter, Linkedin } from "lucide-react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="overflow-hidden">
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="editorial-divider mb-6" />
              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">Contact</p>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-8">
                Let's create <span className="italic font-normal">something</span> <span className="gold-text">together.</span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-md font-light">
                Whether you're a brand looking to launch a campaign or a creator wanting to join our roster, we'd love to hear from you.
              </p>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p className="text-gold font-medium">hello@thetalentville.africa</p>
                <p>Lagos • Canada • USA</p>
                <div className="flex gap-5 pt-4">
                  {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="text-muted-foreground hover:text-gold transition-colors"><Icon size={20} /></a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
              {submitted ? (
                <div className="glass-gold rounded-sm p-16 text-center">
                  <Send className="mx-auto text-gold mb-6" size={36} />
                  <h3 className="font-display text-2xl font-semibold mb-3">Message sent!</h3>
                  <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-gold rounded-sm p-10 space-y-6">
                  <div>
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Name</label>
                    <input required type="text" className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Brand / Company</label>
                    <input type="text" className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Company name" />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Budget</label>
                      <select className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-gold">
                        <option>$5K – $25K</option>
                        <option>$25K – $100K</option>
                        <option>$100K+</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Campaign Type</label>
                      <select className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-gold">
                        <option>Influencer Campaign</option>
                        <option>Brand Activation</option>
                        <option>Content Creation</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Timeline</label>
                    <input type="text" className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold" placeholder="e.g. Q2 2026" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Message</label>
                    <textarea rows={4} className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold resize-none" placeholder="Tell us about your campaign" />
                  </div>
                  <button type="submit" className="w-full rounded-sm py-4 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold" style={{ background: "var(--gradient-gold)" }}>
                    Send Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
