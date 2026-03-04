// src/components/InternshipCard.jsx
function InternshipCard({ internship }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
            {internship.title}
          </h3>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm font-medium rounded-full">
            {internship.mode}
          </span>
        </div>

        <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-2">
          {internship.company}
        </p>

        <div className="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
          <div><span className="font-medium">Category:</span> {internship.category}</div>
          <div><span className="font-medium">Duration:</span> {internship.duration}</div>
          <div><span className="font-medium">Skills:</span> {internship.skills.join(', ')}</div>
        </div>

        <button
          onClick={() => {
            const user = JSON.parse(localStorage.getItem('user'));
            if (user) {
              alert(`Application submitted for ${internship.title}! (Fake success)`);
            } else {
              alert("Please login to apply for this internship!");
            }
          }}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default InternshipCard;