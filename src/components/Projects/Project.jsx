import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "SmartPrediction",
      tech: "Nextjs, Machine Learing, FastApi",
      image: "images/smartHealth.png",
      description:
        "A modern Health Report website and predict the water brone diseses according to the data provide.",
      link: 'https://smartpredication.netlify.app/'
    },
    {
      title: "Job Board Platform",
      tech: "Next.js, Node.js, MongoDB",
      image: "images/job.png",
      description:
        "A job posting and application system where companies post jobs and users apply with resumes.",
      link: "https://job-portal-git-main-ujjawal122s-projects.vercel.app/",
    },
    {
      title: "Student-financial",
      tech: "Next.js, Express, PostgreSQL",
      image: "images/student.png",
      description:
        "Track your daily uses and expends",
      link: "https://student-financial.vercel.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full py-20 px-6 md:px-20 text-white bg-gradient-to-br from-black via-gray-900 to-black"
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-900/40 rounded-xl border border-white/10 p-6 shadow-xl backdrop-blur-md hover:shadow-blue-500/20 transition group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-40 object-cover rounded-lg mb-4 group-hover:scale-105 transition duration-300"
            />

            {/* Title */}
            <h3 className="text-2xl font-semibold text-blue-400 group-hover:text-blue-300 transition">
              {project.title}
            </h3>

            {/* Tech */}
            <p className="text-sm text-gray-400 mt-1">{project.tech}</p>

            {/* Description */}
            <p className="text-gray-300 mt-3 leading-relaxed">
              {project.description}
            </p>

            {/* Button */}
            <a
              href={project.link}
              className="inline-block mt-5 px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition text-white"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
