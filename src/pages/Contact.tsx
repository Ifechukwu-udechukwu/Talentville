import { trackEvent } from "@/lib/analytics";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Instagram, Linkedin, Youtube } from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const socials = [
    {
      icon: Instagram, label: "Instagram",
      href: "https://instagram.com/talentvilleafrica",
    },
    {
      icon: Linkedin, label: "LinkedIn",
      href: "https://www.linkedin.com/company/the-talentville-agency/",
    },
    {
      icon: Youtube, label: "YouTube",
      href: "https://youtube.com/@thetalentvilleafrica7802",
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();



    if (loading) return;
    setError("");
    setLoading(true);



    try {

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_dc3icld",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_eurv81r",
        {

          name: formData.name,

          phone: formData.phone,

          email: formData.email,

          message: formData.message,

        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "MfxvE2bw211EPBOSs"
      );



      trackEvent("generate_lead", {
        lead_source: "contact_form"
      });

      setSubmitted(true);



      setFormData({

        name: "",

        phone: "",

        email: "",

        message: "",

      });

    } catch (err) {

      console.error(err);

      setError("Unable to send your message. Please try again or contact us via WhatsApp.");

    } finally {

      setLoading(false);

    }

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
                <a href="mailto:info@talentvilleafrica.com" className="text-gold font-medium break-all">info@talentvilleafrica.com</a>
                <p>Lagos • Canada • USA</p>
                <div className="flex gap-5 pt-4">
                  {socials.map(({ icon: Icon, href, label }, i) => (
                    <a
                      key={i}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-gold transition-colors"
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>



            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
              {submitted ? (
                <div className="glass-gold rounded-sm p-10 min-h-[760px] flex flex-col justify-between">



                  <div className="text-center" role="status">

                    <Send className="mx-auto text-gold mb-6" size={36} />

                    <h3 className="text-2xl font-display font-semibold mb-3">

                      Message Sent!

                    </h3>

                    <p className="text-muted-foreground">

                      We'll get back to you within 24 hours.

                    </p>

                  </div>



                  <div className="space-y-4">

                    {/* WhatsApp */}

                    <a

                      href="https://wa.me/2348093331112"

                      target="_blank"

                      rel="noopener noreferrer"

                      className="w-full flex items-center justify-center rounded-sm border border-green-500 text-green-500 py-4 text-xs font-bold uppercase tracking-widest hover:bg-green-500 hover:text-white transition"

                    >

                      Chat on WhatsApp

                    </a>

                    {/* Instagram */}

                    <a

                      href="https://instagram.com/talentvilleafrica"

                      target="_blank"

                      rel="noopener noreferrer"

                      className="w-full flex items-center justify-center rounded-sm border border-pink-500 text-pink-500 py-4 text-xs font-bold uppercase tracking-widest hover:bg-pink-500 hover:text-white transition"

                    >

                      Chat on Instagram

                    </a>

                    <button

                      onClick={() => setSubmitted(false)}

                      className="w-full border border-gold rounded-sm py-4"

                    >

                      Send Another Message

                    </button>

                  </div>



                </div>

              ) : (
                <form onSubmit={handleSubmit} aria-busy={loading} className="glass-gold rounded-sm p-10 space-y-6">

                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      id="contact-name" name="name" autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5  text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="contact-phone" className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      id="contact-phone" name="phone" autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0123..."
                      className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5  text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      id="contact-email" name="email" autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5  text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      id="contact-message" name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold resize-none"
                    />
                  </div>

                  {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
                  {/* Send Enquiry */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-sm py-4 text-xs font-bold tracking-widest uppercase text-gold-foreground glow-gold disabled:opacity-60"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    {loading ? "Sending..." : "Send Enquiry"}
                  </button>

                  {/* Divider */}
                  <div className="flex items-center gap-4 py-2">
                    <div className="flex-1 h-px bg-gold/20"></div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">
                      OR
                    </span>
                    <div className="flex-1 h-px bg-gold/20"></div>
                  </div>

                  {/* WhatsApp Button */}
                  <a
                    href="https://wa.me/2348093331112"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center rounded-sm border-green-500 text-green-500 border border-gold py-4 text-xs font-bold uppercase tracking-widest text-gold hover:bg-gold hover:text-background transition"
                  >
                    Chat on WhatsApp
                  </a>

                  {/* Instagram Button */}
                  <a
                    href="https://instagram.com/talentvilleafrica"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center border-pink-500 text-pink-500 justify-center rounded-sm border border-gold py-4 text-xs font-bold uppercase tracking-widest text-gold hover:bg-gold hover:text-background transition"
                  >
                    Chat on Instagram
                  </a>

                </form>




              )}
            </motion.div>
          </div>
        </div >
      </section >
    </div >
  );
};

export default Contact;
