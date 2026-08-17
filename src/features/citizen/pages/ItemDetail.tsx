import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { format } from 'date-fns';
import { AccessTime } from '@mui/icons-material';

export default function ItemDetail() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve dynamic item data passed via navigation state
  const item = location.state?.item;

  // Format the date like "12 Aug 2026, 5:37 AM"
  const formattedDate = item?.createdAt 
    ? format(new Date(item.createdAt), "dd MMM yyyy, h:mm a") 
    : '12 Aug 2026, 5:37 AM';

  const title = item?.title || 'Ongoing Construction of Community Water Purification Plant';
  const description = item?.body || 'To combat the issue of iron and arsenic contamination in our groundwater, the construction of a state-of-the-art Community Water Purification Plant has commenced near the daily market area. The civil works are 60% complete, and we expect the plant to be fully operational by the end of next month.';

  return (
    <div className="min-h-screen bg-white flex flex-col font-poppins pb-20">
      
      {/* Top Header - Back Button */}
      <div className="pt-6 px-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-start text-gray-900"
        >
          <ICONS.leftside className="text-[22px]" />
        </button>
      </div>

      {/* Title */}
      <div className="px-4 mt-2">
        <h1 className="text-[22px] font-bold text-gray-900 leading-tight">
          {title}
        </h1>
      </div>

      {/* Meta Date */}
      <div className="px-4 mt-3 flex items-center text-gray-400 gap-1.5">
        <AccessTime style={{ fontSize: 16 }} />
        <span className="text-[13px]">{formattedDate}</span>
      </div>

      {/* Description Content */}
      <div className="px-4 mt-6">
        <p className="text-[15px] text-gray-600 leading-[1.6] whitespace-pre-wrap">
          {description}
        </p>
      </div>

    </div>
  );
}
