import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Software Developer Intern",
      company: "Unistal System Private LTD",
      year: "2 month",
      icon: <Briefcase className="w-6 h-6 text-white" />,
      description:
        "Developed a GIS based government pipeline project. Captured latitude/longitude of pipe joints to create a geo-tagged record enabling quick location of physical/leakage damage.",
    },
    {
      role: "Software Developer Intern",
      company: "Geotechnosoft Pvt Ltd",
      year: "2 months",
      icon: <Briefcase className="w-6 h-6 text-white" />,
      description:
        "Working with its existing project on bihar state in bihar government women and child development department.",
    },
    {
      role: "Data Science Training",
      company: "College based Training",
      year: "2024 - 2026",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      description:
        "Analysing Datasets and cleaning the data and applied the specific Machine Learning Model",
    },
  ];

  return (
    <section id="experience" className="w-full text-white py-20 px-6 md:px-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Experience <span className="text-blue-500">&</span> Education
      </motion.h2>

      <div className="max-w-4xl mx-auto relative">
        {/* Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-blue-900/50 transform md:-translate-x-1/2 rounded-full"></div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>

              {/* Timeline Icon */}
              <motion.div
                className="absolute left-8 md:left-1/2 w-12 h-12 bg-blue-600 rounded-full border-4 border-gray-900 flex items-center justify-center transform -translate-x-1/2 z-10 shadow-lg shadow-blue-500/50"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {exp.icon}
              </motion.div>

              {/* Content Box */}
              <motion.div
                className={`w-full pl-24 md:pl-0 md:w-5/12 ${index % 2 === 0 ? "md:text-left md:pr-12" : "md:text-right md:pl-12"}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-gray-800/40 p-6 rounded-2xl border border-white/5 shadow-xl hover:shadow-blue-500/10 transition-all backdrop-blur-md group hover:-translate-y-1">
                  <h3 className="text-xl md:text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">{exp.role}</h3>
                  <h4 className="text-lg text-gray-200 mt-1 font-medium">{exp.company}</h4>
                  <span className="inline-block mt-2 px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-500/20">
                    {exp.year}
                  </span>
                  <p className="mt-4 text-gray-400 leading-relaxed text-sm md:text-base">
                    {exp.description}
                  </p>
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
