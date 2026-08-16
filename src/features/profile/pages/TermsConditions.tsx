import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';

export default function TermsConditions() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white font-poppins pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-10 pb-4 sticky top-0 z-10 border-b border-gray-100 flex items-center">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ICONS.leftside className="text-xl" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 ml-2">
          {t('termsConditions')}
        </h1>
      </div>

      <div className="px-5 py-6">
        <div className="prose prose-sm text-gray-600 leading-relaxed space-y-6">
          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the {t('eVidhayakName')} application, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">2. Description of Service</h2>
            <p>
              {t('eVidhayakName')} provides a platform for citizens of the Dispur constituency to submit public grievances, share suggestions, and stay updated on local development. It is intended for public issues only, not personal grievances that fall outside the scope of civic governance.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">3. User Conduct</h2>
            <p>
              Users agree to use the application only for lawful purposes. You are prohibited from posting or transmitting any unlawful, threatening, defamatory, obscene, or otherwise objectionable material.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">4. Privacy Policy</h2>
            <p>
              Your use of the application is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding your personal data.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">5. Modification of Terms</h2>
            <p>
              We reserve the right to change these conditions from time to time as we see fit and your continued use of the app will signify your acceptance of any adjustment to these terms.
            </p>
          </section>
        </div>
        
        <div className="mt-10 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
          Last updated: August 2026
        </div>
      </div>
    </div>
  );
}
