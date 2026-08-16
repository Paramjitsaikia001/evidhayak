import { useParams, useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';


export default function StaffContentManagement() {
  const { category } = useParams();
  const navigate = useNavigate();

  const getTitle = () => {
    switch(category) {
      case 'home': return 'Home & Communication';
      case 'development': return 'Development & Services';
      case 'directory': return 'Directory Management';
      case 'reports': return 'Reports & Budget';
      default: return 'Content Management';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-poppins pb-20">
      <div className="bg-white px-4 pt-4 pb-4 shadow-sm z-10 sticky top-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ICONS.leftside className="text-xl" />
            </button>
            <h1 className="text-[17px] font-bold text-gray-900 ml-1">
              {getTitle()}
            </h1>
          </div>
          <button className="bg-brand-orange text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">
            + New
          </button>
        </div>
      </div>

      <div className="flex-1 px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Mock List */}
          {[1, 2, 3].map((i) => (
             <div key={i} className="p-4 border-b border-gray-100 flex items-center justify-between last:border-0">
                <div>
                  <h3 className="font-bold text-sm text-gray-900">Sample {category} item {i}</h3>
                  <p className="text-xs text-gray-500 mt-1">Last updated: Aug 15, 2026</p>
                </div>
                <div className="flex gap-3 text-gray-400">
                   <button><ICONS.edit className="text-lg hover:text-blue-500" /></button>
                   <button><ICONS.close className="text-lg hover:text-red-500" /></button>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
