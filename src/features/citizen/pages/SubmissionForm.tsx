import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import LockPersonRoundedIcon from '@mui/icons-material/LockPersonRounded';
import RadioButtonCheckedRoundedIcon from '@mui/icons-material/RadioButtonCheckedRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';

import { submissionsApi } from '../../../api/submissionsApi';
import type { TaxonomyNode } from '../../../api/submissionsApi';
import { useToast } from '../../../contexts/ToastContext';
import AlertDialog from '../../../components/common/AlertDialog';

const isLeafNode = (node: TaxonomyNode) => {
  return node.kind === 'PROBLEM' ||
         node.kind === 'PROBLEM_STATEMENT' ||
         node.kind === 'OTHER' ||
         node.other;
};

const isFolderNode = (node: TaxonomyNode) => {
  // If it's explicitly a leaf type, it cannot be a folder regardless of other flags
  if (isLeafNode(node)) {
    return false;
  }
  
  const folderKinds = ['CATEGORY', 'SUBCATEGORY', 'MAIN_CATEGORY'];
  return folderKinds.includes(node.kind) ||
         node.container ||
         node.hasChildren ||
         (node.systemCode !== null && node.systemCode !== '');
};


export default function SubmissionForm() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const initialState = location.state as { type?: string } | null;

  const [type, setType] = useState(initialState?.type || 'GRIEVANCE');
  
  // Cascading Taxonomy State
  const [optionsList, setOptionsList] = useState<TaxonomyNode[][]>([]);
  const [selectedNodes, setSelectedNodes] = useState<TaxonomyNode[]>([]);
  
  // Modal State for Dropdowns
  const [activeDropdown, setActiveDropdown] = useState<number | 'WARD' | null>(null);

  const [description, setDescription] = useState('');
  const [ward, setWard] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [gpsLocation, setGpsLocation] = useState<{lat: number, lng: number} | null>(null);
  const [successData, setSuccessData] = useState<{ submissionId: string } | null>(null);
  const [noSubCategories, setNoSubCategories] = useState(false);

  const { showToast } = useToast();
  const [alertConfig, setAlertConfig] = useState<{isOpen: boolean, title: string, message: string}>({
    isOpen: false,
    title: '',
    message: ''
  });

  const isEyeSore = type === 'EYE_SORE';
  const requireGps = type === 'GRIEVANCE' || type === 'EYE_SORE';
  const requireWard = type === 'GRIEVANCE';

  // Fetch roots on mount or type change
  useEffect(() => {
    if (isEyeSore) return;

    submissionsApi.getCategories(type).then(res => {
      if (res.success) {
        setOptionsList([res.data]);
        setSelectedNodes([]);
      }
    }).catch(console.error);
  }, [type, isEyeSore]);

  useEffect(() => {
    if (requireGps) {
      captureLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requireGps]);

  const handleNodeSelect = async (levelIndex: number, node: TaxonomyNode) => {
    setNoSubCategories(false);
    const newSelected = selectedNodes.slice(0, levelIndex);
    newSelected.push(node);
    setSelectedNodes(newSelected);
    
    // Clear subsequent options
    const newOptionsList = optionsList.slice(0, levelIndex + 1);
    setOptionsList(newOptionsList);
    setActiveDropdown(null);

    console.log("Selected Node:", node);
    console.log("isFolder:", isFolderNode(node), "isLeaf:", isLeafNode(node));

    // Fetch children if it's a container
    if (isFolderNode(node)) {
      try {
        const res = await submissionsApi.getCategories(type, node.id);
        console.log("Fetched children for", node.name, res.data);
        if (res.success && res.data.length > 0) {
          setOptionsList([...newOptionsList, res.data]);
          setActiveDropdown(levelIndex + 1);
        } else if (res.success && res.data.length === 0) {
          setNoSubCategories(true);
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const selectedLeaf = selectedNodes.length > 0 && isLeafNode(selectedNodes[selectedNodes.length - 1])
    ? selectedNodes[selectedNodes.length - 1] 
    : null;

  const captureLocation = () => {
    
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser", "error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGpsLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
      },
      (error) => {
        console.warn("Geolocation failed or denied, using fallback location", error);
        setGpsLocation({ lat: 26.1445, lng: 91.7362 });
        showToast("Location access denied. Using approximate location.", "error");
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const acceptTypes = type === 'SUGGESTION' 
    ? "image/*,audio/*,.pdf,.doc,.docx"
    : "image/*,video/mp4,audio/*";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      if (attachments.length < 3) {
        setAttachments([...attachments, e.target.files[0]]);
      } else {
        showToast("Maximum 3 attachments allowed", "error");
      }
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("SUBMIT CLICKED");
    console.log("selectedNodes:", selectedNodes);
    console.log("selectedLeaf:", selectedLeaf);

    if (isEyeSore) {
      if (!description.trim()) {
        showToast(language === 'as' ? "অনুগ্ৰহ কৰি এটা বিৱৰণ প্ৰদান কৰক।" : "Please provide a description.", "error");
        return;
      }
      if (attachments.length === 0) {
        showToast(language === 'as' ? "অনুগ্ৰহ কৰি অতি কমেও এটা ফাইল সংলগ্ন কৰক।" : "Please attach at least one photo/media for the Eye Sore.", "error");
        return;
      }
    } else {
      if (!selectedLeaf) {
        showToast(language === 'as' ? "অনুগ্ৰহ কৰি দাখিল কৰাৰ আগতে শ্ৰেণী নিৰ্বাচন সম্পূৰ্ণ কৰক।" : "Please complete the category selection before submitting.", "error");
        return;
      }
      if (selectedLeaf?.other && !description.trim()) {
        showToast(language === 'as' ? "অনুগ্ৰহ কৰি এটা বিৱৰণ প্ৰদান কৰক।" : "Please provide a description.", "error");
        return;
      }
    }
    
    if (requireGps && !gpsLocation) {
      showToast(language === 'as' ? "অনুগ্ৰহ কৰি জিপিএছ অৱস্থানৰ বাবে অপেক্ষা কৰক বা পুনৰ চেষ্টা কৰক।" : "Please wait for GPS location or retry.", "error");
      return;
    }
    
    if (requireWard && !ward) {
       showToast(language === 'as' ? "অনুগ্ৰহ কৰি ৱাৰ্ড নিৰ্বাচন কৰক।" : "Please select a ward.", "error");
       return;
    }
    
    let finalCategoryId = undefined;
    let finalSubject = undefined;
    let finalDescription = undefined;

    if (isEyeSore) {
      finalDescription = description.trim();
    } else {
      finalCategoryId = selectedLeaf?.id;
      if (selectedLeaf?.other) {
        finalDescription = description.trim();
      }
    }
    
    try {
      const res = await submissionsApi.create({
        type: type,
        categoryId: finalCategoryId,
        subject: finalSubject,
        description: finalDescription,
        gpsLat: gpsLocation?.lat,
        gpsLng: gpsLocation?.lng,
        wardId: ward.trim() === '' ? undefined : ward.trim(),
        attachments: attachments.map(f => ({ url: URL.createObjectURL(f), mediaType: 'PHOTO' }))
      });
      // Show Success Modal
      setSuccessData({ submissionId: res.data?.applicationNumber || 'EVD-PENDING' });
    } catch (err: any) {
      console.error(err);
      let errorMessage = 'Failed to submit';
      if (err.response && err.response.data) {
        errorMessage += ': ' + JSON.stringify(err.response.data);
      }
      setAlertConfig({
        isOpen: true,
        title: language === 'as' ? 'দাখিল বিফল' : 'Submission Failed',
        message: errorMessage
      });
    }
  };

  const getDropdownLabel = (levelIndex: number) => {
    if (levelIndex === 1) return language === 'as' ? 'বিষয় বাছনি কৰক' : 'Select Topic';
    
    // Check if the options at this level are leaf nodes
    const options = optionsList[levelIndex] || [];
    const isLeafLevel = options.length > 0 && !options[0].hasChildren && !options[0].container;

    if (isLeafLevel) {
      return language === 'as' ? 'নিৰ্দিষ্ট সমস্যা' : 'Specific Problem';
    }
    
    return language === 'as' ? 'উপ-বিষয়' : 'Sub-topic';
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-poppins pb-20 relative">
      <AlertDialog 
        isOpen={alertConfig.isOpen}
        title={alertConfig.title}
        message={alertConfig.message}
        onClose={() => setAlertConfig(prev => ({ ...prev, isOpen: false }))}
      />
      <div className="bg-white px-4 pt-4 pb-4 z-10 sticky top-0">
        <div className="flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ICONS.leftside className="text-xl" />
          </button>
          <h1 className="text-[18px] font-bold text-gray-900 ml-1">
            {type === 'GRIEVANCE' && (language === 'as' ? 'অভিযোগ উত্থাপন কৰক' : 'Submit Grievance')}
            {type === 'SUGGESTION' && (language === 'as' ? 'পৰামৰ্শ ভাগ-বতৰা কৰক' : 'Share Suggestion')}
            {type === 'EYE_SORE' && (language === 'as' ? 'দৃষ্টিকটু সমস্যা জনাওক' : 'Report Eye Sore')}
          </h1>
        </div>
      </div>

      <div className="flex-1 px-4 py-2">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="flex space-x-2 overflow-x-auto pb-2 -mx-4 px-4 hide-scrollbar">
            {[
              { id: 'GRIEVANCE', label: language === 'as' ? 'অভিযোগ দাখিল কৰক' : 'Grievance' },
              { id: 'SUGGESTION', label: language === 'as' ? 'পৰামৰ্শ ভাগ-বতৰা কৰক' : 'Suggestion' },
              { id: 'EYE_SORE', label: language === 'as' ? 'দৃষ্টিকটু সমস্যা জনাওক' : 'Eye Sore' }
            ].map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => { 
                  setType(opt.id); 
                }}
                className={`flex-shrink-0 w-[110px] h-[120px] rounded-[24px] p-4 flex flex-col items-center justify-center transition-all ${
                  type === opt.id 
                    ? 'bg-[#e07a3e] text-white shadow-[0_8px_16px_rgba(224,122,62,0.3)]' 
                    : 'bg-[#f49a62] text-white shadow-[0_8px_16px_rgba(244,154,98,0.3)] opacity-90'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${type === opt.id ? 'bg-white/20' : 'bg-white/20'}`}>
                   {opt.id === 'GRIEVANCE' && <ICONS.raise className="text-white text-2xl" />}
                   {opt.id === 'SUGGESTION' && <ICONS.idea className="text-white text-2xl" />}
                   {opt.id === 'EYE_SORE' && <ICONS.eye className="text-white text-2xl" />}
                </div>
                <span className="text-[11px] font-bold text-center leading-tight">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>

          {!isEyeSore && optionsList.length > 0 && (
            <div className="space-y-6 mt-4">
              {/* Level 1: Public / Private Cards */}
              <div>
                <h3 className="text-[14px] font-bold text-gray-900 mb-4">
                  {language === 'as' ? 'আপোনাৰ অভিযোগটো ৰাজহুৱা নে ব্যক্তিগত?' : 'Is your issue public or private?'}
                </h3>
                <div className="space-y-3">
                  {optionsList[0].map((node) => {
                    const isPublic = node.systemCode === 'PUBLIC' || node.name.toLowerCase().includes('public') || node.name.includes('ৰাজহুৱা');
                    const isSelected = selectedNodes[0]?.id === node.id;
                    
                    return (
                      <div 
                        key={node.id}
                        onClick={() => handleNodeSelect(0, node)}
                        className={`p-4 rounded-2xl border-[1.5px] flex items-center transition-all cursor-pointer ${
                          isSelected ? 'border-brand-orange bg-white' : 'border-gray-100 bg-white'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-[14px] flex items-center justify-center mr-4 ${isPublic ? 'bg-blue-50' : 'bg-orange-50'}`}>
                          {isPublic ? (
                            <PublicRoundedIcon className="text-blue-500" />
                          ) : (
                            <LockPersonRoundedIcon className="text-brand-orange" />
                          )}
                        </div>
                        <div className="flex-1 pr-2">
                          <h3 className="font-bold text-gray-900 text-[16px]">
                            {isPublic ? (t('publicTitle') || 'Public') : (t('privateTitle') || 'Personal')}
                          </h3>
                          <p className="text-[12px] text-gray-500 mt-0.5 leading-snug">
                            {isPublic 
                              ? (language === 'as' ? 'ৰাইজ বা ৰাজহুৱা স্থানক প্ৰভাৱিত কৰা বিষয়সমূহ।' : 'Issues affecting the public or public spaces.')
                              : (language === 'as' ? 'ব্যক্তিগত অভিযোগ বা ব্যক্তিগত উদ্বেগ সমূহ' : 'Personal grievances or personal concerns.')
                            }
                          </p>
                        </div>
                        <div className={`${isSelected ? 'text-brand-orange' : 'text-gray-300'}`}>
                          {isSelected ? <RadioButtonCheckedRoundedIcon /> : <RadioButtonUncheckedRoundedIcon />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Subsequent Levels (Dropdowns) */}
              {optionsList.slice(1).map((_, index) => {
                const levelIndex = index + 1;
                const selectedNode = selectedNodes[levelIndex];
                const label = getDropdownLabel(levelIndex);
                
                return (
                  <div key={levelIndex}>
                    <label className="block text-[14px] font-bold text-gray-800 mb-2">
                      {label}
                    </label>
                    <div 
                      onClick={() => setActiveDropdown(levelIndex)}
                      className="w-full px-4 py-3.5 bg-white border border-gray-100 shadow-sm rounded-xl flex items-center justify-between cursor-pointer"
                    >
                      <span className={`text-[15px] ${selectedNode ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                        {selectedNode ? selectedNode.name : label}
                      </span>
                      <KeyboardArrowDownRoundedIcon className="text-gray-400" />
                    </div>
                  </div>
                );
              })}
              
              {noSubCategories && (
                <div className="mt-5 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <div className="text-red-500 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                  </div>
                  <div className="flex-1 text-[14px] font-medium text-red-800">
                    {language === 'as' 
                      ? 'বিধায়কে এতিয়ালৈকে কোনো শ্ৰেণী যোগ কৰা নাই।' 
                      : 'MLA has not added any categories yet.'}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="w-full h-px bg-gray-200 my-2"></div>

          <div>
            <label className="block text-[14px] font-bold text-gray-800 mb-2">
              {requireWard ? (language === 'as' ? 'ৱাৰ্ড নম্বৰ *' : 'Ward Number *') : (language === 'as' ? 'ৱাৰ্ড নম্বৰ (ঐচ্ছিক)' : 'Ward Number (Optional)')}
            </label>
            <div 
              onClick={() => setActiveDropdown('WARD')}
              className="w-full px-4 py-3.5 bg-white border border-gray-100 shadow-sm rounded-xl flex items-center justify-between cursor-pointer"
            >
              <span className={`text-[15px] ${ward ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                {ward ? ward : (language === 'as' ? 'ৱাৰ্ড বাছনি কৰক' : 'Select Ward')}
              </span>
              <KeyboardArrowDownRoundedIcon className="text-gray-400" />
            </div>
          </div>

          {(isEyeSore || selectedLeaf?.other) && (
            <div>
              <label className="block text-[14px] font-bold text-gray-800 mb-2">
                {isEyeSore ? (language === 'as' ? 'দৃষ্টিকটুৰ বিৱৰণ' : 'Description of Eye Sore') : (language === 'as' ? 'বিৱৰণ' : 'Description')} <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={language === 'as' ? "অধিক বিৱৰণ প্ৰদান কৰক..." : "Provide more details..."}
                className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl outline-none text-[15px] text-gray-800 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all resize-none shadow-sm"
              />
            </div>
          )}

          {/* Optional Description if not required */}
          {(!isEyeSore && selectedLeaf && !selectedLeaf?.other) && (
            <div>
              <label className="block text-[14px] font-bold text-gray-800 mb-2">
                 {language === 'as' ? 'অতিৰিক্ত বিৱৰণ (ঐচ্ছিক)' : 'Additional Details (Optional)'}
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={language === 'as' ? "যিকোনো অন্যান্য প্ৰাসংগিক বিৱৰণ..." : "Any other relevant details..."}
                className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl outline-none text-[15px] text-gray-800 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all resize-none shadow-sm"
              />
            </div>
          )}

          <div className="pt-2">
            <label className="block text-[14px] font-bold text-gray-800 mb-2">
              {isEyeSore 
                ? (language === 'as' ? 'সংলগ্ন ফাইল *' : 'Attachments *') 
                : (language === 'as' ? 'সংলগ্ন ফাইল (ঐচ্ছিক)' : 'Attachments (Optional)')}
            </label>
            <div className="bg-white rounded-[18px] border-[1.5px] border-dashed border-brand-orange bg-orange-50/20 p-4">
              
              <input 
                type="file" 
                accept={acceptTypes} 
                capture="environment" 
                id="attachment-upload" 
                className="hidden" 
                onChange={handleFileChange}
              />
              
              <label 
                htmlFor="attachment-upload"
                className="w-full py-6 flex flex-col items-center justify-center cursor-pointer hover:bg-orange-50/50 transition-colors rounded-xl"
              >
                <div className="w-10 h-10 bg-brand-orange rounded-md text-white flex items-center justify-center mb-3">
                  <CloudUploadRoundedIcon style={{ fontSize: 24 }} />
                </div>
                <span className="text-[16px] font-bold text-gray-900">
                  {language === 'as' ? 'ফাইলসমূহ আপলোড কৰক' : 'Upload Files'}
                </span>
                <span className="text-[12px] text-gray-500 mt-1 text-center px-4 leading-tight">
                  {language === 'as' ? 'সৰ্বাধিক ফাইলৰ আকাৰ: 30MB' : 'Max file size 30MB'}<br/>
                  {type === 'SUGGESTION' 
                    ? (language === 'as' ? 'গ্ৰহণযোগ্য: JPG, PNG, PDF, DOC, MP3, M4A' : 'Accepted files: JPG, PNG, PDF, DOC, MP3, M4A')
                    : (language === 'as' ? 'গ্ৰহণযোগ্য: JPG, PNG, MP4, MP3, M4A' : 'Accepted files: JPG, PNG, MP4, MP3, M4A')}
                </span>
              </label>

              {attachments.length > 0 && (
                <div className="mt-4 pt-4 border-t border-brand-orange/20">
                  <div className="flex items-center text-brand-orange mb-3">
                    <CheckCircleRoundedIcon style={{ fontSize: 14 }} />
                    <span className="text-xs font-semibold ml-1.5">{attachments.length} file(s) attached</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {attachments.map((file, i) => (
                      <div key={i} className="relative w-20 h-20 rounded-xl bg-gray-100 flex flex-col items-center justify-center border border-gray-200 overflow-hidden">
                        <img src={URL.createObjectURL(file)} alt={`attachment ${i}`} className="w-full h-full object-cover" />
                        <div 
                          onClick={() => removeAttachment(i)}
                          className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center cursor-pointer"
                        >
                          <CloseRoundedIcon className="text-white" style={{ fontSize: 12 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4">


            <button
              type="submit"
              className="w-full bg-[#e07a3e] text-white font-bold py-4 rounded-xl hover:bg-[#d57036] active:scale-[0.98] transition-all shadow-md text-[16px]"
            >
              {language === 'as' ? 'দাখিল কৰক' : 'Submit'}
            </button>
          </div>

        </form>
      </div>

      {/* Bottom Sheet for Dropdowns */}
      {activeDropdown !== null && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-end">
          <div 
            className="absolute inset-0 bg-black/40 transition-opacity"
            onClick={() => setActiveDropdown(null)}
          ></div>
          <div className="relative w-full bg-white rounded-t-[24px] max-h-[80vh] flex flex-col shadow-[0_-8px_24px_rgba(0,0,0,0.12)] transform transition-transform duration-300">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="text-[16px] font-bold text-gray-900">
                {activeDropdown === 'WARD' 
                  ? (language === 'as' ? 'ৱাৰ্ড বাছনি কৰক' : 'Select Ward')
                  : getDropdownLabel(activeDropdown as number)}
              </h3>
              <button 
                onClick={() => setActiveDropdown(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
              >
                <CloseRoundedIcon style={{ fontSize: 18 }} />
              </button>
            </div>
            
            <div className="overflow-y-auto px-4 py-2 pb-8 custom-scrollbar">
              {activeDropdown === 'WARD' ? (
                <div className="space-y-1 mt-2">
                  {[...Array(60)].map((_, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setWard(`Ward ${i + 1}`);
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-4 py-3.5 text-[15px] text-gray-800 hover:bg-orange-50 hover:text-brand-orange rounded-xl transition-colors cursor-pointer border border-transparent hover:border-orange-100"
                    >
                      Ward {i + 1}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-1 mt-2">
                  {optionsList[activeDropdown as number]?.map((node) => (
                    <div
                      key={node.id}
                      onClick={() => {
                        handleNodeSelect(activeDropdown as number, node);
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-4 py-3.5 text-[15px] text-gray-800 hover:bg-orange-50 hover:text-brand-orange rounded-xl transition-colors cursor-pointer border border-transparent hover:border-orange-100"
                    >
                      {node.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {successData && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4 transition-opacity">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full flex flex-col items-center text-center shadow-2xl transform scale-100 transition-transform">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircleRoundedIcon className="text-green-500" style={{ fontSize: 40 }} />
            </div>
            <h2 className="text-[20px] font-bold text-gray-900 mb-2">
              {language === 'as' ? 'সফলভাৱে দাখিল কৰা হৈছে!' : 'Successfully Submitted!'}
            </h2>
            <p className="text-gray-500 text-[14px] mb-6">
              {language === 'as' ? 'আপোনাৰ আবেদন সফলতাৰে গ্ৰহণ কৰা হৈছে।' : 'Your application has been received successfully.'}
            </p>
            
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 w-full mb-8">
              <p className="text-[12px] text-gray-500 uppercase tracking-wider font-semibold mb-1">
                {language === 'as' ? 'আবেদন নম্বৰ' : 'Application Number'}
              </p>
              <p className="text-[18px] font-bold text-brand-orange tracking-wide">
                {successData.submissionId}
              </p>
            </div>

            <button
              onClick={() => {
                setSuccessData(null);
                navigate(-1);
              }}
              className="w-full bg-[#e07a3e] text-white font-bold py-3.5 rounded-xl hover:bg-[#d57036] transition-colors"
            >
              OK
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
