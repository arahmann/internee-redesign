// src/pages/Contact.jsx
import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Get in Touch
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Have questions about internships, tasks, courses, or anything else?  
          We're here to help — drop us a message!
        </p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
        <ContactForm />
      </div>

      <div className="mt-16 text-center text-gray-600">
        <p>Or email us directly at: <strong>support@internee.pk</strong></p>
      </div>
    </div>
  );
}

export default Contact;