import { motion } from 'framer-motion';

const About = () => {
  return (
    <section
      id="about"
      role="region"
      aria-labelledby="about-heading"
      className="py-16 px-4"
      tabIndex={-1}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 id="about-heading" className="text-3xl font-medium text-text mb-6 text-center">
          About Me
        </h2>
        <div className="max-w-3xl mx-auto">
          <p id="about-content" className="text-text-dim text-lg leading-relaxed text-center">
            I'm a passionate full-stack developer with over 5 years of experience building clean, performant, and accessible web applications. I believe in crafting digital experiences that are not only beautiful but also inclusive and easy to use for everyone.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;