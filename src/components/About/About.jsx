import { motion } from "framer-motion";



export default function About() {
  return (
    <section
      id="about"
      className="w-full py-20 px-6 md:px-20 text-white bg-gradient-to-br from-black via-gray-900 to-black"
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

      
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src="/images/profilePhoto.jpg"
            alt="Profile"
            className="w-72 h-72 object-cover rounded-2xl border border-white/10 shadow-xl"
          />
        </motion.div>

        {/* RIGHT SIDE ABOUT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-semibold text-blue-400 mb-4">
            I'm Ujjawal Kaushal
          </h3>

          <p className="text-gray-300 leading-relaxed mb-4">
            I'm a passionate Full-Stack Developer with strong experience in 
            <span className="text-blue-400"> React, Next.js, Node.js, and modern UI/UX design</span>.
            I love building clean, responsive, and user-friendly applications.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            I focus on writing efficient code, designing smooth animations, 
            and creating meaningful digital experiences. My goal is to continuously 
            develop my skills and work on impactful real-world projects.
          </p>

          <p className="text-gray-300 leading-relaxed">
            When I'm not coding, I enjoy exploring new technologies, improving my logic, 
            and contributing to open-source projects.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
