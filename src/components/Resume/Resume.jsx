import { motion } from "framer-motion";
import { GraduationCap, Code2, Award, Terminal, Wrench, Download } from "lucide-react";

export default function Resume() {
  const education = [
    {
      degree: "B.Tech in Electrical & Computer Engineering",
      institution: "ABES Engineering College (AKTU)",
      duration: "Sept 2023 – Aug 2027",
      score: "CGPA: 8.5",
    },
    {
      degree: "Class 12th",
      institution: "Shivaji Inter College (UP-board)",
      duration: "2022",
      score: "85.6%",
    },
    {
      degree: "Class 10th",
      institution: "Shivaji Inter College (UP-board)",
      duration: "2020",
      score: "83.33%",
    },
  ];

  const skills = [
    {
      category: "Languages",
      items: "JavaScript, TypeScript (basic), HTML/CSS, SQL (PostgreSQL), NoSQL (MongoDB), Java, Python, C",
      icon: <Terminal className="w-5 h-5 text-blue-400" />,
    },
    {
      category: "Frameworks",
      items: "React, Next.js, Vite, Node.js, Express.js, Pandas, NumPy, scikit-learn, Matplotlib",
      icon: <Code2 className="w-5 h-5 text-blue-400" />,
    },
    {
      category: "Tools & Other",
      items: "Git/GitHub, Docker, Postman, VS Code, Figma, TailwindCSS, JWT/OAuth, OpenAI API, LangChain(basic), Cloudinary, Multer, AWS EC2 (basic), CI/CD (Vercel/Netlify)",
      icon: <Wrench className="w-5 h-5 text-blue-400" />,
    },
  ];

  const certifications = [
    {
      title: "Data Analyst Certification",
      description: "Completed a structured program covering Python, SQL, data wrangling, EDA, and visualisation applied across 3+ real-world datasets; built end-to-end analysis pipelines from raw data to insight.",
    },
    {
      title: "Nestle Certification",
      description: "Completed industry-focused training on business analytics, data interpretation, and decision-making frameworks in a structured corporate learning environment.",
    },
    {
      title: "SQL Certification",
      description: "Demonstrated proficiency in writing complex multi-table queries, window functions, joins, aggregations, subqueries, and relational schema design for production-grade databases.",
    },
  ];

  return (
    <section id="resume" className="w-full py-12 px-6 md:px-20 text-white bg-gradient-to-br from-gray-900 via-black to-gray-900">

      <div className="max-w-4xl mx-auto flex flex-col items-center mb-16 text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Resume <span className="text-blue-500">&</span> Skills
        </motion.h2>

        <motion.p
          className="text-gray-400 text-lg mb-8 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          View my full work history, technical proficiencies, and educational background. You can also download a copy of my resume below.
        </motion.p>

        <motion.a
          href="/UjjawalKaushal_Resume.pdf.pdf"
          download="Ujjawal_Kaushal_Resume.pdf"
          className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-500/20 transition-all hover:-translate-y-1"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Download size={24} />
          Download Resume
        </motion.a>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        {/* Left Column: Education & Certifications */}
        <div className="space-y-12">

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-blue-500" />
              <h3 className="text-3xl font-bold text-gray-100">Education</h3>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-600 before:to-transparent">
              {education.map((edu, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-900 bg-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-800/40 p-5 rounded-xl border border-white/5 shadow-lg group-hover:-translate-y-1 transition-transform backdrop-blur-sm">
                    <h4 className="text-xl font-bold text-blue-400">{edu.degree}</h4>
                    <p className="text-gray-300 font-medium mt-1">{edu.institution}</p>
                    <div className="flex justify-between items-center mt-3 text-sm text-gray-400">
                      <span>{edu.duration}</span>
                      <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-md font-semibold">{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-blue-500" />
              <h3 className="text-3xl font-bold text-gray-100">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-gray-800/40 p-5 rounded-xl border border-white/5 shadow-lg hover:shadow-blue-500/10 transition backdrop-blur-sm group">
                  <h4 className="text-xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">{cert.title}</h4>
                  <p className="text-gray-400 mt-2 text-sm leading-relaxed">{cert.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Column: Skills */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="h-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-8 h-8 text-blue-500" />
            <h3 className="text-3xl font-bold text-gray-100">Technical Skills</h3>
          </div>

          <div className="space-y-6 h-full flex flex-col justify-start">
            {skills.map((skillGroup, index) => (
              <div key={index} className="bg-gray-800/40 p-6 rounded-2xl border border-white/5 shadow-xl hover:-translate-y-1 transition backdrop-blur-sm group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                    {skillGroup.icon}
                  </div>
                  <h4 className="text-2xl font-semibold text-gray-200">{skillGroup.category}</h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.split(', ').map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gray-900/60 border border-gray-700 text-gray-300 rounded-lg text-sm font-medium hover:border-blue-500/50 hover:text-blue-300 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
