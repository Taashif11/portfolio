import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_gdvfl77",
        "template_igxozni",
        form.current,
        "MoGKAqOLHPInRAP7f"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          console.error(error);
          alert("❌ Failed to send message.");
          setLoading(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 bg-[#0F172A]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-center"
        >
          Get In <span className="text-blue-500">Touch</span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Have a project or opportunity? Let's connect!
        </p>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div className="space-y-6">

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex items-center gap-5">
              <FaEnvelope className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-gray-400">
                  mohammedtaashif@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex items-center gap-5">
              <FaPhone className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p className="text-gray-400">
                  +91 9704016883
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex items-center gap-5">
              <FaMapMarkerAlt className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-bold">Location</h3>
                <p className="text-gray-400">
                  Hyderabad, Telangana, India
                </p>
              </div>
            </div>

            {/* Social Icons */}

           {/* Social Icons */}

          <div className="flex gap-5 pt-4">

            <a
              href="https://github.com/Taashif11"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-taashif-0a555933b/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>

            </div>
          </div>
        
          {/* Contact Form */}

          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-6"
          >

            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-xl bg-[#111827] outline-none"
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-xl bg-[#111827] outline-none"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              required
              className="w-full p-4 rounded-xl bg-[#111827] outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-bold hover:scale-105 transition-all duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}