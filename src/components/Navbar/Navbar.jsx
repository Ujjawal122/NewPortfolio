import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, Download } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "About", "Experience", "Projects", "Resume", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/5 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

        <motion.a
          href="#home"
          className="flex items-center gap-3 cursor-pointer group"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="p-2 bg-blue-600/20 rounded-xl group-hover:bg-blue-600/40 transition-colors">
            <Code2 className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
          </div>
          <h1 className="text-2xl font-bold tracking-wide text-white group-hover:text-blue-100 transition-colors">
            Ujjawal<span className="text-blue-400">Kaushal</span>
          </h1>
        </motion.a>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8 text-white text-[15px] font-medium tracking-wide">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="cursor-pointer hover:text-blue-400 transition-all hover:-translate-y-1"
            >
              {item}
            </motion.a>
          ))}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white hover:text-blue-400 transition"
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
            className="md:hidden bg-gray-900/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="flex flex-col items-center gap-6 py-8 text-lg font-medium">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setOpen(false)}
                  className="cursor-pointer text-gray-200 hover:text-blue-400 transition"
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
