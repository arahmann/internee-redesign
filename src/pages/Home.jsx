// src/pages/Home.jsx
import Hero from '../components/Hero';
import FeaturedInternships from '../components/FeaturedInternships';
import CoursesSection from '../components/CoursesSection';
import Testimonials from '../components/Testimonials';

function Home() {
  return (
    <>
      <Hero />
      <FeaturedInternships />
      <CoursesSection />
      <Testimonials />
    </>
  );
}

export default Home;