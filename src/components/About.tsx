import { motion } from 'framer-motion';

const About = () => {
  return (
    <section
      id="about"
      role="region"
      aria-labelledby="about-heading"
      className="py-16"
      tabIndex={-1}
    >
      {/* a11y fix: Proper heading level after h1 in hero */}
      <h2 id="about-heading" className="text-3xl font-medium text-text mb-6 text-center">
        About Me
      </h2>
      <div className="container mx-auto px-4">
        <p id="about-content" className="text-text-dim text-lg leading-relaxed">
          I'm a passionate full-stack developer with over 5 years of experience building clean, performant, and accessible web applications. I believe in crafting digital experiences that are not only beautiful but also inclusive and easy to use for everyone.
        </p>
      </div>
    </section>
  );
};

export default About;