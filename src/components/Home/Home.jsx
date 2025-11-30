import { motion } from "framer-motion";

const logos = [
  "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
  "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
  "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
  "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
  "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
];

export default function Home() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-white overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black pt-28"> 
      {/* Floating Tech Logos Background */}
      <div className="absolute inset-0 pointer-events-none">
        {logos.map((logo, i) => (
          <motion.img
            key={i}
            src={logo}
            alt="logo"
            className="absolute w-16 h-16 opacity-20"
            style={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
            }}
            animate={{
              y: [0, -40, 20, 0],
              x: [0, 30, -30, 0],
              rotate: [0, 40, -40, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold z-10 text-center"
      >
        Hi, I'm <span className="text-blue-400">Ujjawal</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-lg md:text-2xl mt-4 text-gray-300 z-10 text-center"
      >
        Full-Stack Developer | React | Next.js | Node.js
      </motion.p>
    </section>
  );
}
