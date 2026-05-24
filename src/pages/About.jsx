import { motion } from "framer-motion";
import {
  Award,
  Code,
  Briefcase,
  BookOpen,
  Heart,
  Target,
} from "lucide-react";

// Correct Image Import
import profileImage from "../assets/anksph.png";

const About = () => {
  const skills = [
    {
      category: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Framer Motion",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "Python",
        "Django",
        "MongoDB",
        "PostgreSQL",
      ],
    },
    {
      category: "Languages",
      items: ["JavaScript", "Python", "Java", "SQL", "HTML/CSS"],
    },
    {
      category: "Tools & Platforms",
      items: [
        "Git/GitHub",
        "VS Code",
        "Postman",
        "Figma",
        "Vercel",
        "Heroku",
      ],
    },
  ];

  const experience = [
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2021 - Present",
      description:
        "Creating and selling custom websites for clients using MERN stack and modern UI design.",
      icon: Briefcase,
    },
    {
      title: "BCA Graduate",
      company: "LNMI Patna",
      period: "2020 - 2023",
      description:
        "Completed Bachelor of Computer Applications with focus on web development.",
      icon: BookOpen,
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: "50+ Projects",
      description: "Successfully completed projects",
    },
    {
      icon: Target,
      title: "30+ Clients",
      description: "Satisfied clients",
    },
    {
      icon: Heart,
      title: "100% Satisfaction",
      description: "Dedicated to quality work",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            About <span className="text-indigo-500">Me</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Learn more about my background, skills, and journey as a freelance web developer.
          </p>
        </motion.div>

        {/* Intro Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="overflow-hidden rounded-3xl border border-indigo-500 shadow-2xl max-w-md w-full">
              
              {/* Correct Image */}
              <img
                src={profileImage}
                alt="Ankit Kumar"
                className="w-full h-[500px] object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Hello, I'm{" "}
              <span className="text-pink-500">
                Ankit Kumar 👋
              </span>
            </h2>

            <p className="text-gray-300 mb-4 leading-relaxed">
              I'm a passionate freelance web developer from Patna, India.
              I specialize in creating beautiful and responsive websites using modern technologies.
            </p>

            <p className="text-gray-300 mb-4 leading-relaxed">
              I have experience in MERN stack development and love building portfolios,
              dashboards, and web applications.
            </p>

            <p className="text-gray-300 mb-6 leading-relaxed">
              My goal is to create high-quality digital experiences with modern UI and smooth performance.
            </p>

            <div className="flex gap-4">
              <a
                href="mailto:anks7132@gmail.com"
                className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold transition"
              >
                Contact Me
              </a>

              <a
                href="#"
                className="border border-pink-500 hover:bg-pink-500 px-6 py-3 rounded-xl font-semibold transition"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        </div>

        {/* Experience */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400">
            Experience & Education
          </h2>

          <div className="space-y-6">
            {experience.map((exp, index) => {
              const Icon = exp.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gray-900 border border-gray-700 rounded-2xl p-6"
                >
                  <div className="flex gap-4">
                    <div className="bg-indigo-600 p-3 rounded-xl">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold">{exp.title}</h3>
                      <p className="text-pink-400">{exp.company}</p>
                      <p className="text-sm text-gray-500 mb-2">
                        {exp.period}
                      </p>
                      <p className="text-gray-300">{exp.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-700 rounded-2xl p-6 hover:border-indigo-500 transition"
              >
                <div className="flex items-center gap-3 mb-5">
                  <Code className="text-indigo-400" />
                  <h3 className="text-xl font-bold">
                    {skillGroup.category}
                  </h3>
                </div>

                <div className="space-y-3">
                  {skillGroup.items.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-pink-500"></div>

                      <span className="text-gray-300">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400">
            Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;

              return (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-700 rounded-2xl p-8 text-center hover:border-pink-500 transition"
                >
                  <Icon
                    size={40}
                    className="mx-auto text-pink-500 mb-4"
                  />

                  <h3 className="text-2xl font-bold mb-2">
                    {achievement.title}
                  </h3>

                  <p className="text-gray-400">
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;