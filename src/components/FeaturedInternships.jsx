// src/components/FeaturedInternships.jsx
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const internships = [
  {
    id: 1,
    title: "Frontend Development Intern",
    company: "TechNova Solutions",
    category: "Web Development",
    duration: "3 Months",
    mode: "Virtual",
    skills: "React, Tailwind, JavaScript",
  },
  {
    id: 2,
    title: "AI/ML Research Intern",
    company: "DataPulse AI",
    category: "Artificial Intelligence",
    duration: "4 Months",
    mode: "Virtual",
    skills: "Python, TensorFlow, Data Analysis",
  },
  {
    id: 3,
    title: "Digital Marketing Intern",
    company: "GrowEasy Marketing",
    category: "Marketing",
    duration: "2 Months",
    mode: "Virtual",
    skills: "SEO, Social Media, Content Creation",
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "CreativeFlow Studio",
    category: "Design",
    duration: "3 Months",
    mode: "Virtual",
    skills: "Figma, Adobe XD, User Research",
  },
];

function FeaturedInternships() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Featured Internship Opportunities
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Start your journey with real-world projects from top companies — all virtual!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-500 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {internship.title}
                  </h3>
                  <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-sm font-medium rounded-full">
                    {internship.mode}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4">{internship.company}</p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium">Category:</span>
                    <span className="ml-2">{internship.category}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium">Duration:</span>
                    <span className="ml-2">{internship.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium">Skills:</span>
                    <span className="ml-2">{internship.skills}</span>
                  </div>
                </div>

                <button className="w-full bg-indigo-600 dark:bg-indigo-500 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 transition">
                  Apply Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-white dark:bg-gray-800 border-2 border-indigo-600 dark:border-indigo-500 text-indigo-600 dark:text-indigo-400 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-50 dark:hover:bg-gray-700 transition">
            View All Internships →
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedInternships;