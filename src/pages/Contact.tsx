import { motion } from "framer-motion";

import { useState } from "react";

import { Send, Instagram, Youtube, Linkedin, CheckCircle } from "lucide-react";

import emailjs from "@emailjs/browser";



const Contact = () => {

  const [loading, setLoading] = useState(false);

  const [submitted, setSubmitted] = useState(false);



  const [formData, setFormData] = useState({

    name: "",

    phone: "",

    email: "",

    message: "",

  });



const socials = [

    {

      icon: Instagram,

      href: "https://instagram.com/talentvilleafrica",

    },

    {

      icon: Linkedin,

      href: "https://www.linkedin.com/company/the-talentville-agency/",

    },

    {

      icon: Youtube,

      href: "https://youtube.com/@thetalentvilleafrica7802",

    },

  ];  const handleChange = (

    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>

  ) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };



  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();



    setLoading(true);



    try {

      await emailjs.send(

        "service_dc3icld",

        "template_eurv81r",

        {

          name: formData.name,

          phone: formData.phone,

          email: formData.email,

          message: formData.message,

        },

        "MfxvE2bw211EPBOSs"

      );



      setSubmitted(true);



      setFormData({

        name: "",

        phone: "",

        email: "",

        message: "",

      });



      // Hide success message after 5 seconds

      setTimeout(() => {

        setSubmitted(false);

      }, 5000);

    } catch (err) {

      console.error(err);

      alert("Something went wrong.");

    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="overflow-hidden">

      <section className="py-32">

        <div className="container mx-auto px-4 md:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">



            {/* LEFT SIDE */}

            <motion.div

              initial={{ opacity: 0, y: 40 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.8 }}

            >

              <div className="editorial-divider mb-6" />



              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-gold mb-6">

                Contact

              </p>



              <h1 className="text-4xl md:text-7xl font-display font-bold leading-[0.9] mb-8">

                Let's create{" "}

                <span className="italic font-normal">something</span>{" "}

                <span className="gold-text">together.</span>

              </h1>



              <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-md font-light">

                Whether you're a brand looking to launch a campaign or a creator

                wanting to join our roster, we'd love to hear from you.

              </p>



              <div className="space-y-4 text-sm text-muted-foreground">

                <p className="text-gold font-medium">

                  info@talentvilleafrica.com

                </p>



                <p>Lagos • Canada • USA</p>



                <div className="flex gap-5 pt-4">

                  {socials.map(({ icon: Icon, href }, i) => (

                    <a

                      key={i}

                      href={href}

                      target="_blank"

                      rel="noopener noreferrer"

                      className="text-muted-foreground hover:text-gold transition-colors"

                    >

                      <Icon size={20} />

                    </a>                  ))}

                </div>

              </div>

            </motion.div>



            {/* RIGHT SIDE */}

            <motion.div

              initial={{ opacity: 0, y: 40 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ delay: 0.2, duration: 0.8 }}

            >

              <form

                onSubmit={handleSubmit}

                className="glass-gold rounded-sm p-10 space-y-6"

              >

                {/* Success Message */}

                {submitted && (

                  <div className="bg-green-500/10 border border-green-500 rounded-sm p-4 flex items-center gap-3">

                    <CheckCircle className="text-green-500" size={22} />



                    <div>

                      <h4 className="font-semibold text-green-500">

                        Message Sent Successfully

                      </h4>



                      <p className="text-sm text-muted-foreground">

                        We'll get back to you within 24 hours.

                      </p>

                    </div>

                  </div>

                )}



                {/* Name */}

                <div>

                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">

                    Name

                  </label>



                  <input

                    required

                    type="text"

                    name="name"

                    value={formData.name}

                    onChange={handleChange}

                    placeholder="Your name"

                    className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm"

                  />

                </div>



                {/* Phone */}

                <div>

                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">

                    Phone Number

                  </label>



                  <input

                    required

                    type="tel"

                    name="phone"

                    value={formData.phone}

                    onChange={handleChange}

                    placeholder="+234..."

                    className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm"

                  />

                </div>



                {/* Email */}

                <div>

                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">

                    Email

                  </label>



                  <input

                    required

                    type="email"

                    name="email"

                    value={formData.email}

                    onChange={handleChange}

                    placeholder="you@example.com"

                    className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm"

                  />

                </div>



                {/* Message */}

                <div>

                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">

                    Message

                  </label>



                  <textarea

                    required

                    rows={5}

                    name="message"

                    value={formData.message}

                    onChange={handleChange}

                    placeholder="Tell us about your project..."

                    className="w-full bg-secondary border border-border rounded-sm px-5 py-3.5 text-sm resize-none"

                  />

                </div>



                {/* Send */}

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

              </form>

            </motion.div>



          </div>

        </div>

      </section>

    </div>

  );

};



export default Contact;