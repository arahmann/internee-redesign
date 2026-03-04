// src/components/Footer.jsx
function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand & Description */}
          <div>
            <h3 className="text-2xl font-bold text-white dark:text-gray-100 mb-6">Internee.pk</h3>
            <p className="text-gray-400 dark:text-gray-500 mb-6">
              Pakistan's leading virtual internship platform helping students gain real skills, build portfolios, and launch tech careers.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition">
                <span className="text-2xl">𝕏</span> {/* X/Twitter */}
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition">
                <span className="text-2xl">in</span> {/* LinkedIn */}
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition">
                <span className="text-2xl">📘</span> {/* Facebook */}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white dark:text-gray-100 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Home</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Internships</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Tasks Portal</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Courses</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">About Us</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white dark:text-gray-100 mb-6">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Blog</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Success Stories</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">FAQ</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Contact Support</a></li>
              <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold text-white dark:text-gray-100 mb-6">Stay Updated</h4>
            <p className="text-gray-400 dark:text-gray-500 mb-4">
              Subscribe to get the latest internships, courses, and career tips.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-3 rounded-lg bg-gray-800 dark:bg-gray-800 border border-gray-700 dark:border-gray-600 text-white focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400"
              />
              <button
                type="submit"
                className="bg-indigo-600 dark:bg-indigo-500 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8 text-center text-gray-500 dark:text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Internee.pk. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ in Pakistan</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;