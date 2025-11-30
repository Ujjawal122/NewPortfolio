import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

// Import your logo image from public folder
// Put your logo here: public/images/logo.png
// Then use it as: "/images/logo.png"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "About", "Experience", "Projects", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

       
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <img 
            src="/online-resume.png"
            alt="logo"
            className="w-10 h-10 rounded-full object-cover border border-white/20 shadow-md"
          />

          <h1 className="text-2xl font-bold tracking-wide text-white">
            UjjawalPortfolio
          </h1>
        </motion.div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8 text-white text-lg">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.4 }}
              whileHover={{ scale: 1.1 }}
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/50 backdrop-blur-xl text-white"
          >
            <div className="flex flex-col items-center gap-6 py-6 text-lg">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setOpen(false)}
                  className="cursor-pointer hover:text-blue-400 transition"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
