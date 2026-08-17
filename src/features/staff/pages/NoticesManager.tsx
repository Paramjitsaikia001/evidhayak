import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminListCard from '../components/AdminListCard';

// Dummy data for initial layout testing until we hook up the real API
const DUMMY_NOTICES = [
  { id: '1', title: 'Road Closure Notice', summary: 'Main street will be closed tomorrow for repairs.', status: 'published', timeAgo: '2 hours ago' },
  { id: '2', title: 'Town Hall Meeting', summary: 'Join us for the monthly town hall.', status: 'draft', timeAgo: '1 day ago' },
];

export default function NoticesManager() {
  const navigate = useNavigate();
  const [notices, setNotices] = useState(DUMMY_NOTICES);

  const togglePublish = (id: string) => {
    setNotices(prev => prev.map(n => 
      n.id === id ? { ...n, status: n.status === 'published' ? 'draft' : 'published' } : n
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Notices</h2>
          <p className="text-gray-500 mt-1">Manage public notices and announcements.</p>
        </div>
        <button
          onClick={() => navigate('/staff/notices/new')}
          className="bg-[#E08538] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#D57B30] transition-colors shadow-sm"
        >
          + Create New
        </button>
      </div>

      <div className="space-y-4">
        {notices.map(notice => (
          <AdminListCard
            key={notice.id}
            title={notice.title}
            subtitle={notice.summary}
            status={notice.status}
            timeAgo={notice.timeAgo}
            onEdit={() => navigate(`/staff/notices/${notice.id}`)}
            onPublishToggle={() => togglePublish(notice.id)}
          />
        ))}
      </div>
    </div>
  );
}
