import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { format } from 'date-fns';

export default function ItemDetail() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const location = useLocation();

  // Retrieve dynamic item data passed via navigation state
  const item = location.state?.item;

  // Fallback / mapping for UI
  const detail = {
    title: item?.title || 'Development Project / Scheme Detail',
    description: item?.body || 'This is a detailed description of the project, scheme, or service. It provides comprehensive information on eligibility, benefits, and application procedures.',
    date: item?.createdAt ? format(new Date(item.createdAt), 'MMMM dd, yyyy') : 'April 15, 2026',
    status: item?.visible !== false ? 'Active' : 'Inactive',
    category: item?.sectionName || item?.payload?.category || 'Welfare',
    contact: '0361-2364900',
    type: item?.type || item?.payload?.type || 'development'
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-poppins pb-20">
      {/* Header Image Area */}
      <div className="relative h-64 bg-gray-200">
        {item?.imageUrl ? (
          <img src={item.imageUrl} alt={detail.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-orange-400 to-[#E65C00]"></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-black/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black/40 transition-colors"
        >
          <ICONS.leftside className="text-xl" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <span className="bg-brand-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase mb-2 inline-block">
            {detail.category}
          </span>
          <h1 className="text-xl font-bold text-white leading-tight">
            {detail.title}
          </h1>
        </div>
      </div>

      <div className="px-5 py-6">
        {/* Meta Info */}
        <div className="flex items-center gap-4 border-b border-gray-100 pb-5 mb-5">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Status</span>
            <span className={`text-sm font-bold ${detail.status === 'Active' ? 'text-green-600' : 'text-gray-500'}`}>
              {detail.status}
            </span>
          </div>
          <div className="w-px h-8 bg-gray-200"></div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Date</span>
            <span className="text-sm font-bold text-gray-900">{detail.date}</span>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-[15px] font-bold text-gray-900 mb-2">
          {language === 'as' ? 'বিৱৰণ' : 'Description'}
        </h3>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-8 whitespace-pre-wrap">
          {detail.description}
        </p>

        {/* Action Call (Only for Services/Schemes) */}
        {detail.type.toLowerCase() === 'service' || detail.type.toLowerCase() === 'sewa' ? (
          <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
            <h4 className="font-bold text-brand-orange mb-1">
              {language === 'as' ? 'অধিক জানিবলৈ' : 'Need more information?'}
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Contact the department helpdesk for queries regarding this service.
            </p>
            <button
              onClick={() => window.location.href = `tel:${detail.contact}`}
              className="flex items-center justify-center w-full gap-2 bg-white text-gray-900 border border-gray-200 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <ICONS.connect style={{ fontSize: 18 }} /> 
              {language === 'as' ? 'যোগাযোগ কৰক' : 'Call Helpdesk'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
