import { motion } from 'framer-motion';
// import FeaturedImg from ""
export default function AppPromo() {
  return (
    <section className="px-6 py-16">
      <div className="max-w-5xl mx-auto bg-brand-orange/20 rounded-3xl p-8 md:p-16 text-center shadow-xl border border-brand-light/10">
        <h2 className="text-3xl font-serif font-bold mb-4">DOWNLOAD THE APP</h2>
        <p className="text-brand-light/90 mb-8 font-medium">Available on</p>
        
        <div className="flex justify-center gap-4 mb-12">
          <button className="bg-black text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform">
            <div className="w-6 h-6 bg-gray-400 rounded-sm" />
            <div className="text-left">
              <div className="text-[10px] uppercase">Get it on</div>
              <div className="text-sm font-bold leading-tight">Google Play</div>
            </div>
          </button>
          
          <button className="bg-black text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform">
             <div className="w-6 h-6 bg-gray-400 rounded-full" />
            <div className="text-left">
              <div className="text-[10px] uppercase">Download on the</div>
              <div className="text-sm font-bold leading-tight">App Store</div>
            </div>
          </button>
        </div>

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto h-64 md:h-96 bg-brand-light/10 rounded-t-3xl border-t-8 border-x-8 border-white/20 overflow-hidden shadow-2xl backdrop-blur-sm"
        >
           <div className="absolute inset-0 flex items-center justify-center text-brand-light/50 font-serif text-2xl">
             App Interface Mockup
           </div>
        </motion.div>
      </div>
    </section>
  );
}
