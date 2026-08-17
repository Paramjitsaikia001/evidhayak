
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';

export default function StaffDashboard() {
  const navigate = useNavigate();

  const modules = [
    {
      title: 'Notices',
      description: 'Manage active and drafted notices',
      icon: ICONS.announcement,
      path: '/staff/notices',
      color: 'bg-orange-100 text-[#E08538]',
    },
    // More modules like Announcements, Schemes can be added here
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Welcome to Admin Dashboard</h2>
        <p className="text-gray-500 mt-1">Manage content and view reports from here.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod) => (
          <div 
            key={mod.title}
            onClick={() => navigate(mod.path)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer flex items-start gap-4"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${mod.color}`}>
              <mod.icon />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">{mod.title}</h3>
              <p className="text-sm text-gray-500 mt-1 leading-snug">{mod.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
