import { ICONS } from "../../../constants/icons";


import WelcomeImage from "../../../assets/images/welcome_image.png";
import PMImg from "../../../assets/images/narendra_modi.png";
import CMImg from "../../../assets/images/himanta_biswa_sarma.png";
import MLAImg from "../../../assets/images/MLA_dispur.png";
import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../contexts/LanguageContext";


const Intro = () => {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  
  return (
    <div className="w-screen h-screen overflow-hidden">
      {/* Background Section */}
      <div className="flex-1 relative w-full h-full flex flex-col items-center pt-4 px-4">
        <div className="absolute inset-0 h-full w-full  flex flex-col">
          <div className="w-full relative h-[60vh] fitting bg-[#fcd39a]"></div>
          <div className="w-full object-contain">
            <img
              src={WelcomeImage}
              alt="Background"
              className=" object-cover object-center"
            />
          </div>

          <div className="w-full h-full fitting bg-[#bb4707]"></div>
        </div>
        {/* Assamese Text Headers */}
        <div className="title z-10 flex items-center flex-col">
          <h1 className="text-3xl font-bold text-brand-bg-secondary mb-2 font-sans">
            {t('eVidhayakName')}
          </h1>
          <div className="flex items-center gap-4 text-[#000] text-sm mb-3">
            <div className="h-px w-12 bg-[#8A4A24]"></div>
            <span className="font-bold tracking-widest">{t('dispur')}</span>
            <div className="h-px w-12 bg-[#8A4A24]"></div>
          </div>
        </div>

        {/* Portraits */}
        <div className="flex justify-center items-end gap-5 mb-10 relative">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border-4 border-[#f4e0cc] shadow-lg overflow-hidden bg-white z-10 mb-2">
              <img src={MLAImg} alt="mlaimg" />
            </div>
            <span className="text-[10px] font-bold text-black uppercase">
              {t('mlaDispur')}
            </span>
          </div>

          <div className="flex flex-col items-center z-20">
            <div className="w-28 h-28 rounded-full border-3 border-brand-bg-secondary shadow-2xl overflow-hidden bg-white mb-2">
              <img src={PMImg} alt="PMimg" />
            </div>
            <span className="text-xs font-bold text-brand-bg-secondary uppercase">
              {t('primeMinister')}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border-4 border-[#f4e0cc] shadow-lg overflow-hidden bg-white z-10 mb-2">
              <img src={CMImg} alt="cmimg" />
            </div>
            <span className="text-[10px] font-bold text-black uppercase">
              {t('chiefMinister')}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200, delay: 0.1 }}
        className="bg-gradient-to-b from-white/70  to-white from-5% sticky bottom-0 rounded-t-4xl border border-white/50 px-6 pt-4 pb-4 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] z-30 "
      >
        <div className="w-12 h-1 bg-brand-bg-secondary rounded-full mx-auto mb-6"></div>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-2xl shadow-sm">
           <ICONS.hello className="text-brand-bg-secondary fill-brand-bg-secondary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{t('welcomeBack')}</h2>
            <p className="text-gray-500 text-sm">{t('pleaseLogin')}</p>
          </div>
        </div>
        {/* Language Toggle */}
        <div className="bg-white/50 p-1 rounded-xl flex items-center mb-4">
          <button
            onClick={() => setLanguage("as")}
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
              language === "as"
                ? "bg-[#E68A3D] text-white shadow-md"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Assamese
          </button>
          <button
            onClick={() => setLanguage("en")}
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
              language === "en"
                ? "bg-[#E68A3D] text-white shadow-md"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            {t('english')}
          </button>
        </div>
        <p className="text-center text-gray-600 text-xs leading-relaxed mb-6 px-2">
          {t('description')}
        </p>
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-[#E68A3D] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#D57B30] transition-colors shadow-md flex items-center justify-center gap-2"
        >
          <ICONS.login style={{ fontSize: 20 }} />
          {t('login')}
        </button>
      </motion.div>
    </div>
  );
};

export default Intro;
