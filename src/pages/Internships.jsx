// src/pages/Internships.jsx
import { useState } from 'react';
import InternshipCard from '../components/InternshipCard';

// Sample data
const allInternships = [
  { id: 1, title: "Frontend Development Intern", company: "TechNova", category: "Web Development", duration: "3 Months", mode: "Virtual", skills: ["React", "Tailwind", "JavaScript"] },
  { id: 2, title: "AI/ML Research Intern", company: "DataPulse AI", category: "Artificial Intelligence", duration: "4 Months", mode: "Virtual", skills: ["Python", "TensorFlow", "ML Basics"] },
  { id: 3, title: "Digital Marketing Intern", company: "GrowEasy", category: "Marketing", duration: "2 Months", mode: "Virtual", skills: ["SEO", "Social Media", "Content"] },
  { id: 4, title: "UI/UX Design Intern", company: "CreativeFlow", category: "Design", duration: "3 Months", mode: "Virtual", skills: ["Figma", "Adobe XD", "User Research"] },
  { id: 5, title: "Data Analyst Intern", company: "InsightHub", category: "Data Science", duration: "3 Months", mode: "Virtual", skills: ["Excel", "SQL", "Power BI"] },
  { id: 6, title: "Graphic Design Intern", company: "VisualEdge", category: "Design", duration: "2 Months", mode: "Virtual", skills: ["Photoshop", "Illustrator", "Branding"] },
  { id: 7, title: "Backend Development Intern", company: "ServerSync", category: "Web Development", duration: "4 Months", mode: "Virtual", skills: ["Node.js", "Express", "MongoDB"] },
  { id: 8, title: "Content Writing Intern", company: "StoryForge", category: "Marketing", duration: "2 Months", mode: "Virtual", skills: ["SEO Writing", "Blogging", "Copywriting"] },
  { id: 9, title: "Chatbot Development Intern", company: "BotBuilders", category: "Artificial Intelligence", duration: "3 Months", mode: "Virtual", skills: ["Dialogflow", "Python", "NLP"] },
  { id: 10, title: "Cloud Computing Intern", company: "CloudPeak", category: "DevOps", duration: "3 Months", mode: "Virtual", skills: ["AWS", "Azure", "Docker"] },
];

function Internships() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [sortOption, setSortOption] = useState('newest');
  const [visibleCount, setVisibleCount] = useState(6); // start with 6 cards

  const categories = ['All', 'Web Development', 'Artificial Intelligence', 'Marketing', 'Design', 'Data Science', 'DevOps'];
  const durations = ['All', '2 Months', '3 Months', '4 Months'];

  // First: filter
  const filteredInternships = allInternships.filter(intern => {
    const matchesSearch =
      intern.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      intern.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      intern.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || intern.category === selectedCategory;
    const matchesDuration = selectedDuration === 'All' || intern.duration === selectedDuration;

    return matchesSearch && matchesCategory && matchesDuration;
  });

  // Second: sort the filtered results
  let displayedInternships = [...filteredInternships];

  if (sortOption === 'duration-asc') {
    displayedInternships.sort((a, b) => {
      const getMonths = (dur) => parseInt(dur.split(' ')[0]) || 999;
      return getMonths(a.duration) - getMonths(b.duration);
    });
  } else if (sortOption === 'duration-desc') {
    displayedInternships.sort((a, b) => {
      const getMonths = (dur) => parseInt(dur.split(' ')[0]) || 0;
      return getMonths(b.duration) - getMonths(a.duration);
    });
  } else if (sortOption === 'newest') {
    displayedInternships.reverse(); // simulates "newest" by reversing order
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
        All Internship Opportunities
      </h1>
      <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
        Discover virtual internships tailored for Pakistani students – gain skills, build portfolio, get certified.
      </p>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-2xl shadow-md mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Search */}
          <div className="md:col-span-2 lg:col-span-2">
            <input
              type="text"
              placeholder="Search by title, company, or skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={`
              w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500
              ${selectedCategory !== 'All'
                ? 'bg-indigo-50 border-indigo-500 text-indigo-900'
                : 'border-gray-300 text-gray-900'}
            `}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Duration Filter */}
          <select
            value={selectedDuration}
            onChange={(e) => setSelectedDuration(e.target.value)}
            className={`
              w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500
              ${selectedDuration !== 'All'
                ? 'bg-indigo-50 border-indigo-500 text-indigo-900'
                : 'border-gray-300 text-gray-900'}
            `}
          >
            {durations.map(dur => (
              <option key={dur} value={dur}>{dur}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className={`
              w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500
              ${sortOption !== 'newest'
                ? 'bg-indigo-50 border-indigo-500 text-indigo-900'
                : 'border-gray-300 text-gray-900'}
            `}
          >
            <option value="newest">Newest First</option>
            <option value="duration-asc">Duration: Short → Long</option>
            <option value="duration-desc">Duration: Long → Short</option>
          </select>
        </div>

        {/* Clear All */}
        {(searchTerm || selectedCategory !== 'All' || selectedDuration !== 'All' || sortOption !== 'newest') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedDuration('All');
              setSortOption('newest');
              setVisibleCount(6); // reset to initial load
            }}
            className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Clear All Filters & Sort
          </button>
        )}
      </div>

      {/* Results */}
      {filteredInternships.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">No internships found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedDuration('All');
              setSortOption('newest');
              setVisibleCount(6);
            }}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
          >
            Reset Everything
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedInternships.slice(0, visibleCount).map(intern => (
              <InternshipCard key={intern.id} internship={intern} />
            ))}
          </div>

          {visibleCount < displayedInternships.length && (
            <div className="text-center mt-12">
              <button
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="bg-indigo-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition shadow-md"
              >
                Load More Internships
              </button>
            </div>
          )}

          <div className="text-center mt-8">
            <p className="text-gray-600">
              Showing {Math.min(visibleCount, displayedInternships.length)} of {displayedInternships.length} opportunities
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default Internships;