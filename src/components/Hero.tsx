import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="hero"
      role="region"
      aria-labelledby="hero-heading"
      className="py-20 text-center"
    >
      {/* a11y fix: Use semantic heading hierarchy */}
      <h1 id="hero-heading" className="text-4xl md:text-5xl font-medium text-text mb-4">
        Alex Turner
      </h1>
      <p className="text-text-dim text-lg" id="hero-subtitle">
        Full-Stack Developer & Designer
      </p>
    </section>
  );
};

export default Hero;