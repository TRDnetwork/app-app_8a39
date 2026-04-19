import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="hero"
      role="region"
      aria-labelledby="hero-heading"
      className="py-20 text-center px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 id="hero-heading" className="text-4xl sm:text-5xl md:text-6xl font-medium text-text mb-4 leading-tight">
          Alex Turner
        </h1>
        <p className="text-text-dim text-lg sm:text-xl" id="hero-subtitle">
          Full-Stack Developer & Designer
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;