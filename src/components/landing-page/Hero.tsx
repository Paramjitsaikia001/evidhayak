import { motion } from 'framer-motion';

import Main_bg from '../../utils/main_bg';
export default function Hero() {
  return (
    <section className="relative pt-32 pb-48 px-6 min-h-screen text-center overflow-hidden">
   <Main_bg/>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 mt-24 items-center flex flex-col gap-3"
      >
        <h1 className="text-4xl font-serif text-brand-orange">
          CONNECT WITH YOUR MLA
        </h1>
        <div className='h-px w-84  bg-brand-orange'></div>
        <p className="text-lg md:text-xl text-black max-w-2xl mx-auto font-serif italic">
          Your Voice, Our Commitment
        </p>
      </motion.div>
    </section>
  );
}
