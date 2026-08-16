import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';

const MOCK_REPORTS = [
  {
    id: 'r1',
    title: 'Annual Progress Report 2025-26',
    year: '2025-2026',
    summary: 'Comprehensive overview of all development initiatives, fund utilization, and civic improvements achieved during the 2025-26 fiscal year.',
    date: 'March 31, 2026',
  },
  {
    id: 'r2',
    title: 'Annual Progress Report 2024-25',
    year: '2024-2025',
    summary: 'Detailed statistics and project completion status for infrastructural upgrades and social welfare schemes introduced in 2024.',
    date: 'March 31, 2025',
  }
];

export default function AnnualReports() {
  const { language } = useLanguage();
  const navigate = useNavigate();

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
        {MOCK_REPORTS.map((report) => (
          <div 
            key={report.id} 
            onClick={() => navigate(`/report/${report.id}`)}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <ICONS.scheme className="text-[#FF6B35] text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-[15px] leading-tight">{report.title}</h3>
                <span className="text-[11px] font-semibold text-gray-400 mt-0.5 block">{report.date}</span>
              </div>
            </div>
            
            <p className="text-[13px] text-gray-600 line-clamp-3 leading-relaxed mb-3">
              {report.summary}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-50">
              <span className="text-xs font-bold text-[#8B7355] bg-[#FDF8F3] px-2 py-1 rounded">
                {report.year}
              </span>
              <span className="text-[#FF6B35] text-xs font-bold flex items-center">
                {language === 'as' ? 'বিতং চাওক' : 'View Details'} <ICONS.arrowForward style={{ fontSize: 14 }} className="ml-0.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
