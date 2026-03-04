// src/components/ContactForm.jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
});

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    // Simulate API call (replace with real fetch/axios later)
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    alert('Thank you! Your message has been sent.');
    reset();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Full Name *
        </label>
        <input
          id="fullName"
          type="text"
          {...register('fullName')}
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition
            ${errors.fullName 
              ? 'border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:ring-red-400' 
              : 'border-gray-300 focus:ring-indigo-500 dark:border-gray-600 dark:focus:ring-indigo-400 dark:bg-gray-800 dark:text-gray-100'}`}
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.fullName.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Email Address *
        </label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition
            ${errors.email 
              ? 'border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:ring-red-400' 
              : 'border-gray-300 focus:ring-indigo-500 dark:border-gray-600 dark:focus:ring-indigo-400 dark:bg-gray-800 dark:text-gray-100'}`}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>
        )}
      </div>

      {/* Phone (optional) */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Phone Number (optional)
        </label>
        <input
          id="phone"
          type="tel"
          {...register('phone')}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 dark:bg-gray-800 dark:text-gray-100"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Your Message *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition
            ${errors.message 
              ? 'border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:ring-red-400' 
              : 'border-gray-300 focus:ring-indigo-500 dark:border-gray-600 dark:focus:ring-indigo-400 dark:bg-gray-800 dark:text-gray-100'}`}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-4 px-6 rounded-xl text-white font-medium transition
          ${isSubmitting
            ? 'bg-indigo-400 dark:bg-indigo-600 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600'}`}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </motion.form>
  );
}

export default ContactForm;