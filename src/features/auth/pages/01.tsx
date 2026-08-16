import WelcomeImage from "../../../assets/images/welcome_image.png"
import PMImg from "../../../assets/images/narendra_modi.png"
import CMImg from "../../../assets/images/himanta_biswa_sarma.png"
import MLAImg from "../../../assets/images/MLA_dispur.png"
import LanguageSelection from '../../profile/pages/LanguageSelection';
import { useLanguage } from "../../../contexts/LanguageContext";

const Chooselanguage = () => {
  const { t } = useLanguage();

  return (
    <div className="w-screen h-screen overflow-hidden">
      {/* Background Section */}
      <div className="flex-1 relative w-full h-full flex flex-col items-center pt-4 px-4">
        <div className="absolute inset-0 h-full w-full  flex flex-col">
          <div className="w-full relative h-[60vh] fitting bg-[#fcd39a]"></div>
          <div className="w-full object-contain">
            <img src={WelcomeImage} alt="Background" className=" object-cover object-center" /> 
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
<LanguageSelection/>
    </div>
  );
};

export default Chooselanguage;

