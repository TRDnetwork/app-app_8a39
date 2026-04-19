import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formState.message.trim()) newErrors.message = 'Message is required';
    if (formState.honeypot) newErrors.honeypot = 'Spam detected';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);
      setFormState({ name: '', email: '', message: '', honeypot: '' });
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 800);
  };

  return (
    <section
      id="contact"
      role="region"
      aria-labelledby="contact-heading"
      className="py-16"
    >
      <h2 id="contact-heading" className="text-3xl font-medium text-text mb-8 text-center">
        Get In Touch
      </h2>
      {isSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 text-center"
          role="alert"
          aria-live="polite"
        >
          Message sent successfully!
        </motion.div>
      )}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="container mx-auto px-4 max-w-2xl"
        aria-describedby="form-instructions"
      >
        <p id="form-instructions" className="sr-only">
          All fields are required. Please fill out the form and press Send Message to submit.
        </p>

        <div className="sr-only">
          <label htmlFor="honeypot">Don't fill this out if you're human</label>
          <input
            id="honeypot"
            type="text"
            name="honeypot"
            value={formState.honeypot}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="name"
            className="block text-text-dim mb-2"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="focus-glow w-full min-h-11 p-3 border border-gray-300 rounded-md bg-white text-text placeholder:text-text-dim"
          />
          {errors.name && (
            <p
              id="name-error"
              className="text-red-600 text-sm mt-1"
              role="alert"
              aria-live="assertive"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label
            htmlFor="email"
            className="block text-text-dim mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="focus-glow w-full min-h-11 p-3 border border-gray-300 rounded-md bg-white text-text placeholder:text-text-dim"
          />
          {errors.email && (
            <p
              id="email-error"
              className="text-red-600 text-sm mt-1"
              role="alert"
              aria-live="assertive"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label
            htmlFor="message"
            className="block text-text-dim mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formState.message}
            onChange={handleChange}
            required
            rows={5}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="focus-glow w-full p-3 border border-gray-300 rounded-md bg-white text-text placeholder:text-text-dim min-h-11"
          />
          {errors.message && (
            <p
              id="message-error"
              className="text-red-600 text-sm mt-1"
              role="alert"
              aria-live="assertive"
            >
              {errors.message}
            </p>
          )}
        </div>

        <motion.button
          type="submit"
          className="w-full bg-accent text-white py-3 rounded-md pulse-hover font-medium min-h-11 flex items-center justify-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Send your message"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </motion.button>
      </form>
    </section>
  );
};

export default Contact;