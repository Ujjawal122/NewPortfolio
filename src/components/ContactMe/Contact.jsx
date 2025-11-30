import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Contact() {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          formRef.current.reset();
          setTimeout(() => setSuccess(false), 3000);
        },
        (error) => {
          setLoading(false);
          console.log("FAILED...", error);
        }
      );
  };

  return (
    <section
      id="contact"
      className="w-full py-20 px-6 md:px-20 text-white bg-gradient-to-br from-black via-gray-900 to-black"
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Me
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
    
        <div className="bg-gray-900/40 p-8 rounded-xl border border-white/10 shadow-xl backdrop-blur-md">
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            <div>
              <label className="text-lg">Your Name</label>
              <input
                type="text"
                name="user_name"
                required
                className="w-full mt-2 p-3 bg-gray-800 rounded-lg border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="text-lg">Email</label>
              <input
                type="email"
                name="user_email"
                required
                className="w-full mt-2 p-3 bg-gray-800 rounded-lg border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="text-lg">Message</label>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full mt-2 p-3 bg-gray-800 rounded-lg border border-white/10 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 rounded-lg text-lg hover:bg-blue-700 transition"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p className="text-green-400 text-center mt-3">
                Message sent successfully!
              </p>
            )}
          </form>
        </div>

        <motion.div
          className="flex flex-col justify-center bg-gray-900/40 p-8 rounded-xl border border-white/10 shadow-xl backdrop-blur-md"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-6 text-blue-400">Get in Touch</h3>

          <p className="text-gray-300 mb-6 leading-relaxed">
            Feel free to reach out for collaborations, opportunities, or any tech-related discussions.
          </p>

          <div className="space-y-4 text-lg">
            <p><span className="text-blue-400">Email:</span> ujjawalkaushal@gmail.com</p>
            <p><span className="text-blue-400">Location:</span> New Delhi,India</p>
            <p><span className="text-blue-400">Phone:</span> +91 9005248547</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-8 text-3xl">
            <a href="http://linkedin.com/in/ujjawal-kaushal-000184296" className="hover:text-blue-400 transition">
              <FaLinkedin />
            </a>
            <a href="https://github.com/Ujjawal122" className="hover:text-blue-400 transition">
              <FaGithub />
            </a>
            <a href="https://x.com/kaushalujjawal1" className="hover:text-blue-400 transition">
              <FaXTwitter />
            </a>
            <a href="https://www.instagram.com/kaushalujjawal/" className="hover:text-blue-400 transition">
              <FaInstagram />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
