// src/components/Testimonials.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Web Dev Intern @ TechNova",
    quote: "Internee.pk gave me real projects that helped me land my first job. The tasks were challenging and very practical!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Bilal Ahmed",
    role: "AI/ML Intern @ DataPulse",
    quote: "Completed 5 tasks and built a strong portfolio. The certifications look great on LinkedIn.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sara Malik",
    role: "Marketing Intern",
    quote: "Virtual internships were perfect for my university schedule. Gained real skills without leaving home!",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Hamza Raza",
    role: "Design Intern",
    quote: "The feedback on tasks was super helpful. Now I have professional-level work in my portfolio.",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg",
  },
];

function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-indigo-50 dark:from-gray-950 dark:to-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            What Our Interns Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Real experiences from students who launched their careers with Internee.pk
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="pb-12"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 h-full flex flex-col transition-colors duration-300">
                <div className="flex items-center mb-6">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">{t.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic flex-grow">"{t.quote}"</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;