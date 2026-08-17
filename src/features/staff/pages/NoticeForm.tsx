import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import TranslationWidget from '../../../components/common/TranslationWidget';

export default function NoticeForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = id && id !== 'new';

  const [englishFields, setEnglishFields] = useState({ title: '', summary: '' });
  const [assameseFields, setAssameseFields] = useState({ title: '', summary: '' });
  const [isEmergency, setIsEmergency] = useState(false);

  const handleSave = () => {
    // Here we will eventually send the payload to the backend
    console.log('Saving Notice:', {
      english: englishFields,
      translations: { as: assameseFields },
      isEmergency,
    });
    navigate('/staff/notices');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-600"
        >
          <ICONS.leftside style={{ fontSize: 20 }} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Edit Notice' : 'Create Notice'}
          </h2>
          <p className="text-gray-500 mt-1">Fill in the details below to publish a public notice.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        
        {/* Toggle Important / Emergency */}
        <label className="flex items-start gap-3 p-4 border border-red-100 bg-red-50/50 rounded-xl cursor-pointer">
          <input 
            type="checkbox" 
            checked={isEmergency}
            onChange={(e) => setIsEmergency(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-red-300 text-red-600 focus:ring-red-500" 
          />
          <div>
            <span className="font-bold text-red-900 block mb-1">Mark as Important / Emergency</span>
            <span className="text-sm text-red-700 leading-snug block">
              This notice will be highlighted in red and pushed to the top of the citizen's feed.
            </span>
          </div>
        </label>

        <div className="space-y-4">
          <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-2">English Content (Base)</h3>
          
          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">Title <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={englishFields.title}
              onChange={(e) => setEnglishFields(p => ({ ...p, title: e.target.value }))}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900 focus:border-orange-300 focus:bg-white transition-colors"
              placeholder="Enter notice title in English"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">Summary / Body <span className="text-red-500">*</span></label>
            <textarea
              value={englishFields.summary}
              onChange={(e) => setEnglishFields(p => ({ ...p, summary: e.target.value }))}
              rows={4}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900 resize-none focus:border-orange-300 focus:bg-white transition-colors"
              placeholder="Enter the full notice details..."
            />
          </div>
        </div>

        {/* Dynamic Translation Widget */}
        <div className="py-2">
          <TranslationWidget 
            fields={englishFields}
            onTranslate={(translated, lang) => {
              if (lang === 'as') {
                setAssameseFields(prev => ({
                  title: translated.title || prev.title,
                  summary: translated.summary || prev.summary,
                }));
              }
            }}
          />
        </div>

        <div className="space-y-4 pt-2">
          <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-2">Assamese Content</h3>
          
          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">শিৰোনাম (Title)</label>
            <input
              type="text"
              value={assameseFields.title}
              onChange={(e) => setAssameseFields(p => ({ ...p, title: e.target.value }))}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900 focus:border-orange-300 focus:bg-white transition-colors"
              placeholder="অসমীয়া শিৰোনাম"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">বিৱৰণ (Summary)</label>
            <textarea
              value={assameseFields.summary}
              onChange={(e) => setAssameseFields(p => ({ ...p, summary: e.target.value }))}
              rows={4}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900 resize-none focus:border-orange-300 focus:bg-white transition-colors"
              placeholder="অসমীয়া বিৱৰণ"
            />
          </div>
        </div>

      </div>

      <button
        onClick={handleSave}
        className="w-full bg-[#E08538] text-white py-4 rounded-xl font-bold text-lg shadow-sm active:scale-[0.98] transition-transform"
      >
        Save Notice
      </button>

    </div>
  );
}
