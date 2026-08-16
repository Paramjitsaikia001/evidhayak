import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import FeaturedImg01 from "../../assets/images/01featured_image.png";
import FeaturedImg02 from "../../assets/images/02featured_image.png";

export default function WelcomeSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [FeaturedImg01, FeaturedImg02];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="px-6 py-12 max-w-5xl font-sans mx-auto flex flex-col items-center">
      <div className="w-full mb-6">
        <h1 className="text-xl md:text-2xl font-semibold text-black uppercase">
          WELCOME, PARAMJIT SAIKIA
        </h1>
        <p className="text-brand-dark/80 text-xs font-medium">
          Ward 39, Dispur
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full rounded-3xl overflow-hidden shadow-sm border border-brand-dark/5 aspect-[21/9] md:aspect-[3/1] relative flex items-center h-[60vh] justify-center "
      >
        {/* Slider Container */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          {slides.map((slide, index) => (
            <motion.img
              key={index}
              src={slide}
              alt={`Slide ${index + 1}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: currentSlide === index ? 1 : 0,
                x: currentSlide === index ? 0 : 100,
              }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === index
                  ? "w-8 bg-brand-orange"
                  : "w-2 bg-gray-400 hover:bg-gray-500"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
