import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';

export default function PrivacyPolicy() {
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
          {t('privacyPolicy')}
        </h1>
      </div>

      <div className="px-5 py-6">
        <div className="prose prose-sm text-gray-600 leading-relaxed space-y-6">
          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">1. Information Collection</h2>
            <p>
              We collect information to provide better services to all our users. When you register on {t('eVidhayakName')}, we ask for personal information, such as your name, phone number, address, and EPIC (Voter ID) details.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">2. Use of Information</h2>
            <p>
              The information we collect is used to verify your identity as a citizen of the Dispur constituency and to properly route your grievances and suggestions to the appropriate authorities. We may use your contact details to communicate updates regarding your submissions.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">3. Location Data</h2>
            <p>
              To effectively address civic issues, we collect GPS location data when you submit a grievance or report an eye sore. This helps field executives locate and resolve the issue accurately.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">4. Data Security</h2>
            <p>
              We work hard to protect {t('eVidhayakName')} and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. We use secure protocols and encryption to safeguard your personal data.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">5. Data Sharing</h2>
            <p>
              We do not share personal information with companies, organizations, and individuals outside of the administrative framework required to resolve your grievance. Non-personally identifiable information may be aggregated for analytical purposes.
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
