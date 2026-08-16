import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MobileQuickActions from '../../../components/home-page/MobileQuickActions';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { submissionsApi } from '../../../api/submissionsApi';
import Loader from '../../../components/common/Loader';

export default function Connect() {
  const { t, language } = useLanguage();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await submissionsApi.listMine();
        if (response?.data?.content) {
          setSubmissions(response.data.content);
        }
      } catch (err) {
        console.error("Failed to load submissions", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, []);

  return (
    <div className="min-h-screen bg-white pt-10 px-4">
      
      {/* Connect Header Section */}
      <section className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">{t('profileConnect')}</h1>
        <p className="text-gray-500 text-sm">
          {t('connectHeaderSubtitle')}
        </p>
      </section>

      {/* Quick Actions Component Reused */}
      <div className="-mx-4 mb-10">
        <MobileQuickActions hideTitle={true} />
      </div>

      {/* My Submissions Section */}
      <section>
        <div className="flex items-center mb-6">
          <h3 className="text-[18px] font-bold text-gray-900">{t('mySubmissions')}</h3>
          {!loading && submissions.length > 0 && (
            <div className="ml-3 px-2 py-0.5 bg-orange-50 text-[#e07a3e] text-[12px] font-bold rounded-full">
              {submissions.length}
            </div>
          )}
        </div>
        
        {loading ? (
          <div className="flex justify-center p-8">
            <Loader size={32} />
          </div>
        ) : submissions.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-12 mb-20 text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center mb-4">
              <ICONS.connect style={{ fontSize: 32 }} className="text-white"  />
            </div>
            <h4 className="text-gray-400 font-bold text-lg mb-1">
              {language === 'as' ? 'কোনো দাখিল নাই' : 'No submissions yet'}
            </h4>
            <p className="text-gray-400 text-sm">
              {language === 'as' ? 'আৰম্ভ কৰিবলৈ ওপৰৰ বিকল্প ব্যৱহাৰ কৰক।' : 'Use the actions above to get started.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-20">
            {submissions.map((sub: any) => {
              // Determine Type styling based on submissionTypeCode
              const isGrievance = sub.submissionTypeCode === 'GRIEVANCE';
              const typeLabel = isGrievance 
                ? (language === 'as' ? 'অভিযোগ' : 'Grievance') 
                : sub.submissionTypeName || 'Grievance';
              const TypeIcon = isGrievance ? ICONS.raise : ICONS.idea; 
              
              const statusText = language === 'as' ? 'প্ৰক্ৰিয়াধীন' : 'Processing'; 

              // The backend sometimes sets subject to the full taxonomy path if the user didn't enter a custom subject.
              // We'll prefer categoryName, or if subject is present and doesn't look like a path, we use it.
              const isPathLike = sub.subject && sub.subject.includes(' > ');
              const displayTitle = (sub.subject && !isPathLike) ? sub.subject : (sub.categoryName || sub.subject);

              return (
                <Link to={`/submissions/${sub.id}`} key={sub.id} className="block">
                  <div className="bg-white p-4 rounded-[16px] border border-gray-100 shadow-sm flex flex-col relative">
                    
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center px-2 py-1 bg-[#fff3ec] text-[#e07a3e] rounded-md">
                          <TypeIcon className="text-[12px] mr-1" />
                          <span className="text-[11px] font-bold uppercase tracking-wider">{typeLabel}</span>
                        </div>
                        
                        <div className="px-2 py-1 bg-gray-50 text-gray-700 text-[11px] font-bold rounded-md tracking-wider">
                          {sub.submissionNumber || 'PENDING'}
                        </div>
                      </div>
                      
                      <span className="text-[11px] text-gray-400 font-medium">
                        {statusText}
                      </span>
                    </div>
                    
                    <h4 className="font-bold text-gray-900 text-[16px] leading-tight mb-4">
                      {displayTitle}
                    </h4>
                    
                    <div className="flex justify-end">
                      <div className="text-[#e07a3e] text-[13px] font-bold flex items-center hover:opacity-80 transition-opacity">
                        {language === 'as' ? 'বিৱৰণ চাওক' : 'View Details'} 
                        <span className="ml-1 text-[14px]">›</span>
                      </div>
                    </div>
                    
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
}
