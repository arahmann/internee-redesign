// src/components/CoursesSection.jsx
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const courses = [
  {
    id: 1,
    title: "React & Modern Frontend",
    level: "Beginner → Intermediate",
    duration: "8 Weeks",
    icon: "⚛️",
    description: "Build real projects with React, Tailwind, hooks, and state management.",
  },
  {
    id: 2,
    title: "Python for Data Science",
    level: "Beginner",
    duration: "6 Weeks",
    icon: "🐍",
    description: "Learn Python, Pandas, NumPy, visualization, and intro to ML.",
  },
  {
    id: 3,
    title: "Digital Marketing Essentials",
    level: "All Levels",
    duration: "4 Weeks",
    icon: "📈",
    description: "SEO, social media strategy, content creation, and analytics.",
  },
  {
    id: 4,
    title: "UI/UX Design Fundamentals",
    level: "Beginner",
    duration: "5 Weeks",
    icon: "🎨",
    description: "Figma, wireframing, user research, prototyping, and design systems.",
  },
];

function CoursesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Skill-Building Courses & Tasks
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Complete practical courses, earn certificates, and strengthen your portfolio — all virtual.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 flex flex-col"
            >
              <div className="text-5xl mb-4">{course.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {course.title}
              </h3>
              <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full">
                  {course.level}
                </span>
                <span>{course.duration}</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                {course.description}
              </p>
              <button className="mt-auto bg-indigo-600 dark:bg-indigo-500 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 transition">
                Start Learning
              </button>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-indigo-600 dark:bg-indigo-500 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition shadow-md">
            Browse All Courses →
          </button>
        </div>
      </div>
    </section>
  );
}

export default CoursesSection;