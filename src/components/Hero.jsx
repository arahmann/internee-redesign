// src/components/Hero.jsx
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-purple-950 py-20 md:py-32 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Headline with animation */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 leading-tight"
          >
            Launch Your Tech Career <br className="hidden md:block" />
            <span className="text-indigo-600 dark:text-indigo-400">with Pakistan's #1</span><br />
            Virtual Internship Platform
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-10 max-w-3xl mx-auto"
          >
            Gain real-world experience, build your portfolio, earn certifications — completely virtual & free for students.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row justify-center gap-6 mb-16"
          >
            <a
              href="#"
              className="bg-indigo-600 text-white px-10 py-5 rounded-xl text-lg font-semibold hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition shadow-lg hover:shadow-xl"
            >
              Find Internships
            </a>
            <a
              href="#"
              className="bg-white text-indigo-600 border-2 border-indigo-600 px-10 py-5 rounded-xl text-lg font-semibold hover:bg-indigo-50 dark:bg-gray-800 dark:text-indigo-400 dark:border-indigo-500 dark:hover:bg-gray-700 transition"
            >
              Explore Tasks Portal
            </a>
          </motion.div>

          {/* Stats / Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 text-center"
          >
            <div>
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">7,000+</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Internships Completed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">15,000+</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Community Members</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">19+</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Courses & Tasks</p>
            </div>
            <div className="flex items-center">
              <span className="text-yellow-500 dark:text-yellow-400 text-3xl">🏆</span>
              <p className="text-gray-600 dark:text-gray-400 ml-3">Google Cloud Winner</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Optional subtle background decoration */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-300 dark:bg-indigo-900 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-300 dark:bg-purple-900 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}

export default Hero;