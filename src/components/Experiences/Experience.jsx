import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Developer Intern",
      company: "Devlofox",
      year: "2024 - 2025",
      description:
        "Worked on building responsive UI using React, Tailwind, and API integration. Improved load time by 30% and built reusable components.",
    },
    {
      role: "Data Science Training",
      company: "College based Training",
      year: "2024 - 2026",
      description:
        "Analysing Datasets and cleaning the data and applied the specific Machine Learning Model",
    },
  ];

  return (
    <section id="experience" className="w-full text-white py-20 px-6 md:px-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Experience
      </motion.h2>

      <div className="space-y-10 max-w-4xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="bg-gray-900/40 p-6 rounded-xl border border-white/10 shadow-lg hover:shadow-blue-500/20 transition backdrop-blur-md"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-blue-400">{exp.role}</h3>
            <p className="text-lg text-gray-300">{exp.company}</p>
            <p className="text-sm text-gray-400 mt-1">{exp.year}</p>
            <p className="mt-3 text-gray-300 leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
