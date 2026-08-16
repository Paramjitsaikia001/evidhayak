import { motion } from 'framer-motion';
import MLAImg from "../../assets/images/MLA_dispur.png"
export default function Profile() {
  return (
    <section className="px-6 py-16 max-w-5xl mx-auto -mt-24 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#FFFFFF]/30 rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12"
      >
        <div className="w-64 h-64 md:w-80 md:h-80 shrink-0 bg-brand-light/30 rounded-2xl overflow-hidden shadow-inner">
           <div className="w-full h-full bg-brand-light/20 flex items-center justify-center text-brand-dark/50">
             <img src={MLAImg} alt='mla image' className='w-full h-full'/>
           </div>
        </div>
        
        <div className="text-brand-dark">
          <h2 className="text-3xl font-serif mb-4">Hello,</h2>
          <p className="text-xl leading-relaxed font-serif">
            Pradyut Bordoloi is a Bharatiya Janata Party politician from Assam serving as the MLA for Dispur in the Assam Legislative Assembly since 2026. He was formerly a member of the Indian National Congress.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
