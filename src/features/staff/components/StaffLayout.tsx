
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { ICONS } from '../../../constants/icons';

export default function StaffLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isStaff = user?.roles?.includes('staff') || user?.roles?.includes('admin');
  
  if (!isStaff) {
    // Ideally redirect to home if they somehow got here without staff roles
    // navigate('/home');
  }

  const menuItems = [
    { name: 'Dashboard', path: '/staff', icon: ICONS.home },
    { name: 'Notices', path: '/staff/notices', icon: ICONS.announcement },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-poppins">
      {/* Sidebar (Desktop) / Bottom Nav (Mobile logic can be handled later) */}
      <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <h1 className="font-bold text-xl text-gray-900">Admin Panel</h1>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
                  isActive 
                    ? 'bg-orange-50 text-[#E08538] border-r-4 border-[#E08538]' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="mr-3" style={{ fontSize: 20 }} />
                <span className="font-medium text-sm">{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header (Only visible on small screens) */}
        <header className="md:hidden h-14 bg-white border-b border-gray-200 flex items-center px-4 justify-between">
          <h1 className="font-bold text-lg text-gray-900">Admin Panel</h1>
          <button onClick={() => navigate('/staff')} className="text-gray-600">
            <ICONS.home style={{ fontSize: 22 }} />
          </button>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
