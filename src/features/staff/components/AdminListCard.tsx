
import { ICONS } from '../../../constants/icons';

interface AdminListCardProps {
  title: string;
  subtitle?: string | null;
  status?: string;
  timeAgo?: string | null;
  onEdit: () => void;
  onPublishToggle: () => void;
}

export default function AdminListCard({
  title,
  subtitle,
  status,
  timeAgo,
  onEdit,
  onPublishToggle,
}: AdminListCardProps) {
  const isPublished = status === 'published';

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 transition-shadow hover:shadow-md">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-bold text-gray-900 text-lg truncate">{title}</h3>
          <span 
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {isPublished ? 'PUBLISHED' : 'DRAFT'}
          </span>
        </div>
        
        {subtitle && (
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-3">
            {subtitle}
          </p>
        )}

        {timeAgo && (
          <div className="text-xs text-gray-400 font-medium mt-auto">
            {timeAgo}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          onClick={onEdit}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-50 text-[#E08538] hover:bg-orange-100 transition-colors"
          title="Edit"
        >
          <ICONS.edit style={{ fontSize: 18 }} />
        </button>
        <button
          onClick={onPublishToggle}
          className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
            isPublished 
              ? 'bg-red-50 text-red-600 hover:bg-red-100' 
              : 'bg-green-50 text-green-600 hover:bg-green-100'
          }`}
          title={isPublished ? 'Unpublish' : 'Publish'}
        >
          {isPublished ? (
            <ICONS.close style={{ fontSize: 18 }} />
          ) : (
            <ICONS.eye style={{ fontSize: 18 }} />
          )}
        </button>
      </div>
    </div>
  );
}
