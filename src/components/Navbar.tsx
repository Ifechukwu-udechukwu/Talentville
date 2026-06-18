import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Talent", href: "/creators" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "For Brands", href: "/for-brands" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-2xl border-b border-border/30">
      <div className="container mx-auto flex items-center justify-between h-20 px-4 md:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Talentville Africa Logo"
            className="h-12 w-auto"
          />

          <div className="flex flex-col items-start leading-none">
            <span className="font-display text-xl md:text-2xl font-bold tracking-wide gold-text">
              The Talentville
            </span>

            <span className="text-[10px] md:text-xs font-body font-medium tracking-[0.35em] uppercase text-gold/70">
              Africa
            </span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`text-xs font-medium tracking-widest uppercase transition-colors hover:text-gold ${location.pathname === item.href ? "text-gold" : "text-muted-foreground"
                }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-sm px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-gold-foreground transition-all hover:opacity-90 glow-gold"
            style={{ background: "var(--gradient-gold)" }}
          >
            Start a Campaign
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/95 backdrop-blur-2xl border-t border-border/30 overflow-hidden"
          >
            <div className="flex flex-col gap-6 p-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-sm px-6 py-3 text-xs font-bold tracking-wider uppercase text-gold-foreground"
                style={{ background: "var(--gradient-gold)" }}
              >
                Start a Campaign
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
