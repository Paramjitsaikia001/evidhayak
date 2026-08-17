import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { submissionsApi } from '../../../api/submissionsApi';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import Loader from '../../../components/common/Loader';
import PageTransition from '../../../utils/pageTransition';

export default function SubmissionDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [submission, setSubmission] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        if (id) {
          const res = await submissionsApi.getMine(id);
          setSubmission(res.data);
        }
      } catch (err) {
        console.error("Failed to load details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <Loader size={40} />
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Submission Not Found</h2>
        <button onClick={() => navigate(-1)} className="px-6 py-2 bg-brand-orange text-white rounded-lg">Go Back</button>
      </div>
    );
  }

  const isGrievance = submission.submissionTypeCode === 'GRIEVANCE';
  const typeLabel = isGrievance 
    ? (language === 'as' ? 'অভিযোগ' : 'Grievance') 
    : submission.submissionTypeName || 'Grievance';
  const TypeIcon = isGrievance ? ICONS.raise : ICONS.idea;
  const statusText = language === 'as' ? 'প্ৰক্ৰিয়াধীন' : 'Processing'; 
  
  const isPathLike = submission.subject && submission.subject.includes(' > ');
  const displayTitle = (submission.subject && !isPathLike) ? submission.subject : (submission.categoryName || submission.subject);

  return (
    <PageTransition>
    <div className="min-h-screen bg-gray-50 pb-20 font-poppins">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ICONS.leftside className="text-xl" />
          </button>
          <h1 className="text-[18px] font-bold text-gray-900 ml-1">
            {language === 'as' ? 'বিৱৰণ' : 'Details'}
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Status Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col space-y-1">
              <span className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
                {language === 'as' ? 'আবেদন নম্বৰ' : 'Application Number'}
              </span>
              <span className="text-[18px] font-bold text-gray-900">
                {submission.submissionNumber || 'PENDING'}
              </span>
            </div>
            
            <div className="px-3 py-1 bg-orange-50 text-[#e07a3e] rounded-full text-[13px] font-bold">
              {statusText}
            </div>
          </div>
          
          <div className="w-full h-px bg-gray-100 my-4"></div>
          
          <div className="flex items-center text-[13px] text-gray-500">
            <span className="font-medium mr-2">Submitted on:</span>
            {new Date(submission.submittedAt).toLocaleDateString(language === 'as' ? 'as-IN' : 'en-IN', {
              day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
            })}
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
           <div className="flex items-center px-2 py-1 bg-[#fff3ec] text-[#e07a3e] rounded-md inline-flex mb-3">
             <TypeIcon className="text-[12px] mr-1" />
             <span className="text-[11px] font-bold uppercase tracking-wider">{typeLabel}</span>
           </div>
           
           <h2 className="text-[20px] font-bold text-gray-900 mb-2 leading-tight">
             {displayTitle}
           </h2>
           
           {submission.taxonomyPathLabel && (
             <div className="text-[13px] font-medium text-gray-500 mb-4 bg-gray-50 p-3 rounded-xl leading-relaxed">
               <span className="text-gray-400 mr-2">Path:</span> 
               {submission.taxonomyPathLabel.replace(/ > /g, ' • ')}
             </div>
           )}

           {submission.description && (
             <div className="mt-4">
               <h4 className="text-[14px] font-bold text-gray-800 mb-2">
                 {language === 'as' ? 'বিৱৰণ' : 'Description'}
               </h4>
               <p className="text-[15px] text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl">
                 {submission.description}
               </p>
             </div>
           )}
        </div>

        {/* Location Card */}
        {submission.gpsLat && submission.gpsLng && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4">
              <LocationOnRoundedIcon className="text-blue-500" />
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-gray-900">GPS Coordinates</h4>
              <p className="text-[13px] text-gray-500 mt-0.5">
                {submission.gpsLat.toFixed(6)}, {submission.gpsLng.toFixed(6)}
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
    </PageTransition>
  );
}
