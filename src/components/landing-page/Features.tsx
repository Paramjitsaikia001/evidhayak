import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Features() {
  const { t } = useLanguage();

  const features = [
    {
      title: t('shareSuggestionTitle'),
      description: 'Share ideas and suggestions for a better Dispur.',
    },
    {
      title: t('reportEyeSoreTitle'),
      description: 'Report damaged, neglected, or unsafe public spaces and infrastructure.',
    },
    {
      title: 'Development Work',
      description: 'Stay informed about government initiatives and development projects in Dispur.',
    },
    {
      title: 'Government Scheme',
      description: 'Discover government schemes/benefits and learn how to secure assistance for eligible citizens.',
    },
  ];

  return (
    <section className="px-6 py-16 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="inline-block bg-brand-light text-brand-dark px-8 py-3 rounded-full text-2xl font-serif shadow-sm">
          How <span className="text-brand-orange font-bold">e-Vidhayak</span> Helps You
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="md:col-span-1 bg-gradient-to-br from-brand-orange to-brand-card p-8 rounded-2xl shadow-lg border border-brand-light/10 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-2xl font-serif mb-2">Raise a</h3>
            <h2 className="text-4xl font-serif font-bold mb-6">Complaint</h2>
            <p className="text-brand-light/90 text-lg mb-8">
              Report public issues and grievances in your area.
            </p>
          </div>
          <button className="bg-gradient-to-r from-gray-800 to-black text-white px-6 py-3 rounded-full w-full hover:shadow-xl transition-shadow font-medium">
            {t('raiseComplaint')}
          </button>
        </motion.div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-brand-card/50 hover:bg-brand-card/80 transition-colors p-6 rounded-2xl border border-brand-light/5 shadow-md flex flex-col justify-center"
            >
              <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
              <p className="text-brand-light/80 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
