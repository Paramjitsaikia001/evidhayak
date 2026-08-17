import { useLocation, useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';

export default function SewaKendraDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const item = location.state?.item;

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <p className="text-gray-500 mb-4">No Kendra details available.</p>
        <button onClick={() => navigate(-1)} className="text-[#E68A3D] font-bold">Go Back</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans pb-10">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-6 px-4 mb-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-start text-gray-900"
        >
          <ICONS.leftside className="text-[22px]" />
        </button>
        <h1 className="text-[17px] font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">
          Sewa Kendra Details
        </h1>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      <div className="px-4">
        <div className="border border-gray-200 rounded-[20px] p-5 flex flex-col bg-white shadow-sm">
          
          {/* Header section */}
          <div className="flex gap-4">
            <div className="w-14 h-14 shrink-0 bg-[#fff4e5] rounded-[14px] flex items-center justify-center text-[#E68A3D]">
              <ICONS.sewakandrasub style={{ fontSize: 24 }} />
            </div>
            <div className="flex flex-col flex-1 pt-0.5">
              <span className="text-[12px] font-bold text-[#E68A3D] leading-none mb-1">
                Sewa Kendra
              </span>
              <h2 className="font-bold text-gray-900 text-[16px] leading-tight">
                {item.name}
              </h2>
            </div>
          </div>

          <hr className="my-5 border-gray-200" />

          {/* Details list */}
          <div className="flex flex-col gap-5">
            
            {/* Operating Days */}
            {item.operatingDays && (
              <div className="flex gap-3">
                <EventOutlinedIcon className="text-gray-500 shrink-0 mt-0.5" style={{ fontSize: 20 }} />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[12px] font-semibold mb-0.5">Operating Days</span>
                  <span className="text-gray-900 text-[14px] font-semibold">{item.operatingDays}</span>
                </div>
              </div>
            )}

            {/* Office Timings */}
            {item.officeTimings && (
              <div className="flex gap-3">
                <AccessTimeOutlinedIcon className="text-gray-500 shrink-0 mt-0.5" style={{ fontSize: 20 }} />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[12px] font-semibold mb-0.5">Office Timings</span>
                  <span className="text-gray-900 text-[14px] font-semibold">{item.officeTimings}</span>
                </div>
              </div>
            )}

            {/* Available Services */}
            {item.availableServices && (
              <div className="flex gap-3">
                <SettingsOutlinedIcon className="text-gray-500 shrink-0 mt-0.5" style={{ fontSize: 20 }} />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[12px] font-semibold mb-0.5">Available Services</span>
                  <span className="text-gray-900 text-[14px] font-semibold whitespace-pre-wrap">{item.availableServices}</span>
                </div>
              </div>
            )}

            {/* Office Address */}
            {item.officeAddress && (
              <div className="flex gap-3">
                <LocationOnOutlinedIcon className="text-gray-500 shrink-0 mt-0.5" style={{ fontSize: 20 }} />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[12px] font-semibold mb-0.5">Office Address</span>
                  <span className="text-gray-900 text-[14px] font-semibold leading-snug">{item.officeAddress}</span>
                </div>
              </div>
            )}

            {/* Contact Number */}
            {item.contactNumber && (
              <div className="flex gap-3 items-start">
                <CallOutlinedIcon className="text-gray-500 shrink-0 mt-0.5" style={{ fontSize: 20 }} />
                <div className="flex flex-col flex-1">
                  <span className="text-gray-400 text-[12px] font-semibold mb-0.5">Contact Number</span>
                  <span className="text-gray-900 text-[14px] font-semibold">{item.contactNumber}</span>
                </div>
                <button 
                  onClick={() => window.location.href = `tel:${item.contactNumber}`}
                  className="flex items-center gap-1.5 px-3 py-1 bg-[#fff4e5] text-[#E68A3D] rounded-full text-[12px] font-bold"
                >
                  <CallOutlinedIcon style={{ fontSize: 14 }} />
                  Call
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
