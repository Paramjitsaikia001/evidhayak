import { motion } from "framer-motion";
import { useState } from "react";
import FeaturedImg01 from "../../assets/images/01featured_image.png";
import FeaturedImg02 from "../../assets/images/02featured_image.png";

const slides = [
  {
    image: FeaturedImg01,
    title: "Welcome to e-Vidhayak Dispur",
  },
  {
    image: FeaturedImg02,
    title: "Connect with your MLA",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);



  return (
    <div className="px-4 py-2 bg-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full aspect-[4/3] relative rounded-2xl h-[25vh] overflow-hidden shadow-sm bg-brand-light"
      >
        {/* Slider Images */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Text Overlay at bottom */}
        <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent">
          <h3 className="text-white font-bold text-lg">
            {slides[currentSlide].title}
          </h3>
        </div>

       
      </motion.div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`rounded-full transition-all ${
              index === currentSlide
                ? "w-6 h-2 bg-brand-orange"
                : "w-2 h-2 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
