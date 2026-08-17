import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { annualReportApi } from '../../../api/annualReportApi';
import type { AnnualReport } from '../../../api/annualReportApi';
import Loader from '../../../components/common/Loader';
import { format } from 'date-fns';

export default function AnnualReports() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [reports, setReports] = useState<AnnualReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      setIsLoading(true);
      const res = await annualReportApi.getReports(language);
      if (res.success && res.data) {
        setReports(res.data);
      }
      setIsLoading(false);
    };
    fetchReports();
  }, [language]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-poppins pb-20">
      <div className="bg-white px-4 pt-4 pb-4 shadow-sm z-10 sticky top-0">
        <div className="flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ICONS.leftside className="text-xl" />
          </button>
          <h1 className="text-[17px] font-bold text-gray-900 ml-1">
            {language === 'as' ? 'বাৰ্ষিক প্ৰতিবেদন' : 'Annual Reports'}
          </h1>
        </div>
      </div>

      <div className="px-4 py-5 space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <Loader size={32} />
          </div>
        ) : reports.length === 0 ? (
          <div className="text-center py-20 text-gray-500 font-medium">
            {language === 'as' ? 'কোনো প্ৰতিবেদন পোৱা নগ’ল' : 'No reports found'}
          </div>
        ) : (
          reports.map((report) => {
            const dateStr = report.publishedAt ? format(new Date(report.publishedAt), 'MMM dd, yyyy') : '';
            const yearStr = report.publishedAt ? format(new Date(report.publishedAt), 'yyyy') : '';
            return (
              <div 
                key={report.id} 
                onClick={() => report.documentUrl ? window.open(report.documentUrl, '_blank') : navigate(`/report/${report.id}`, { state: { item: report } })}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    <ICONS.scheme className="text-[#FF6B35] text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-[15px] leading-tight">{report.title}</h3>
                    <span className="text-[11px] font-semibold text-gray-400 mt-0.5 block">{dateStr}</span>
                  </div>
                </div>
                
                <p className="text-[13px] text-gray-600 line-clamp-3 leading-relaxed mb-3">
                  {report.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <span className="text-xs font-bold text-[#8B7355] bg-[#FDF8F3] px-2 py-1 rounded">
                    {yearStr}
                  </span>
                  <span className="text-[#FF6B35] text-xs font-bold flex items-center">
                    {language === 'as' ? 'বিতং চাওক' : 'View Details'} <ICONS.arrowForward style={{ fontSize: 14 }} className="ml-0.5" />
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
