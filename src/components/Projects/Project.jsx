import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, ChevronRight, ChevronLeft } from "lucide-react";
import { useRef } from "react";

export default function Projects() {
  const scrollRef = useRef(null);

  const projects = [
    {
      title: "SmartPrediction",
      tech: "Nextjs, Machine Learning, FastApi",
      image: "images/smartHealth.png",
      description:
        "A modern Health Report website and predict the water borne diseases according to the data provided.",
      link: 'https://smartpredication.netlify.app/'
    },
    {
      title: "Real Time Leaderboard",
      tech: "redis, nodejs, websocket",
      image: "images/leaderboard.png",
      description:
        "This is the project for learning of redis with websocket with amazing UI and real time score Leaderboard ",
      link: "https://redis-using-live-leaderboard.vercel.app/",
    },
    {
      title: "Student-financial",
      tech: "Next.js, Express, PostgreSQL",
      image: "images/student.png",
      description:
        "Track your daily uses and expends",
      link: "https://student-financial.vercel.app/",
    },
    {
      title: "Daily Report Application",
      tech: "Next.js, Node.js, MongoDB",
      image: "images/daily_report.png",
      description:
        "This is the project for all report for employee in any organization",
      link: "https://daily-report-application.vercel.app/",
    },
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -450, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 450, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      className="w-full py-12 px-6 md:px-20 text-white bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden"
    >
      <motion.div
        className="flex justify-between items-end max-w-7xl mx-auto mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Featured Projects
        </h2>
        
        {/* Carousel Controls */}
        <div className="hidden md:flex gap-4">
          <button onClick={scrollLeft} className="p-3 rounded-full bg-gray-800/50 hover:bg-blue-600 border border-gray-700 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button onClick={scrollRight} className="p-3 rounded-full bg-gray-800/50 hover:bg-blue-600 border border-gray-700 transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>
      </motion.div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-10 scrollbar-hide max-w-7xl mx-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="flex-shrink-0 w-full md:w-[450px] snap-center flex flex-col bg-gray-900/40 rounded-2xl border border-white/10 overflow-hidden shadow-xl backdrop-blur-md hover:shadow-blue-500/20 transition-all group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Project Image */}
            <div className="w-full h-48 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent z-10"></div>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-in-out"
              />
            </div>

            {/* Project Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-blue-400 mb-3 group-hover:text-blue-300 transition-colors">
                {project.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.split(', ').map((techItem, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-500/10 text-blue-300 text-[11px] rounded-full border border-blue-500/20 font-medium">
                    {techItem}
                  </span>
                ))}
              </div>

              <p className="text-gray-300 text-base leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors text-white font-semibold text-sm shadow-lg shadow-blue-600/30 hover:-translate-y-1"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
