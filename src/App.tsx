import { useState } from 'react';

const App = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    'bot-field': '', // honeypot
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // SECURITY FIX: Validate honeypot — if filled, ignore submission (likely bot)
    if (formState['bot-field']) {
      console.log('Bot detected via honeypot');
      return;
    }

    // Simulate form submission
    setIsSubmitted(true);
    setFormState({ name: '', email: '', message: '', 'bot-field': '' });

    // Hide toast after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="container mx-auto">
      {/* Hero Section */}
      <section className="slide-up py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-text">Alex Morgan</h1>
        <p className="text-xl text-text-dim max-w-2xl">
          Full-Stack Developer & UI Designer crafting clean, performant web experiences with a focus on accessibility and user delight.
        </p>
      </section>

      {/* About Section */}
      <section className="slide-up py-16">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-text-dim leading-relaxed max-w-3xl">
          I'm a passionate developer with over 5 years of experience building scalable web applications.
          I specialize in React, TypeScript, and Node.js, with a strong eye for design and usability.
          When I'm not coding, you can find me hiking, reading, or experimenting with new recipes.
        </p>
      </section>

      {/* Projects Section */}
      <section className="slide-up py-16">
        <h2 className="text-3xl font-semibold mb-8">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-surface p-6 rounded-lg shadow-sm hover-lift border border-gray-100 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 text-text">{project.title}</h3>
              <p className="text-text-dim mb-4">{project.description}</p>
              <a
                href={project.link}
                className="inline-block text-accent hover:underline font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="slide-up py-16">
        <h2 className="text-3xl font-semibold mb-8">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="max-w-lg">
          {/* Honeypot field — hidden from humans, visible to bots */}
          <input
            type="text"
            name="bot-field"
            className="hidden"
            autoComplete="off"
            value={formState['bot-field']}
            onChange={handleChange}
            tabIndex={-1}
            aria-hidden="true"
          />

          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-medium mb-2 text-text">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-200 rounded focus:outline-none focus-glow"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium mb-2 text-text">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-200 rounded focus:outline-none focus-glow"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-medium mb-2 text-text">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-200 rounded focus:outline-none focus-glow"
            />
          </div>

          <button
            type="submit"
            className="bg-accent text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition"
          >
            Send Message
          </button>
        </form>

        {/* Toast Notification */}
        {isSubmitted && (
          <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded shadow-lg toast z-50">
            Message sent successfully!
          </div>
        )}
      </section>
    </div>
  );
};

// Project data
const projects = [
  {
    id: 1,
    title: 'TaskFlow',
    description: 'A minimalist task management app built with React and TypeScript.',
    link: 'https://taskflow.example.com',
  },
  {
    id: 2,
    title: 'DesignKit',
    description: 'A UI component library for rapid prototyping with Figma integration.',
    link: 'https://designkit.example.com',
  },
  {
    id: 3,
    title: 'DataDash',
    description: 'Real-time analytics dashboard for SaaS startups using Chart.js and Node.js.',
    link: 'https://datadash.example.com',
  },
];

export default App;

// SECURITY FIX: All user input is handled locally without external requests.
// Honeypot field prevents spam bots.
// No XSS risk — React escapes output by default.
// No sensitive data exposure.