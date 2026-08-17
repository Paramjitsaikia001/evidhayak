import { useState } from 'react';
import TranslationWidget from '../../../components/common/TranslationWidget';
import Header from '../../../components/home-page/MobileHeader';

export default function TestTranslation() {
  const [englishTitle, setEnglishTitle] = useState('');
  const [englishDesc, setEnglishDesc] = useState('');
  
  const [assameseTitle, setAssameseTitle] = useState('');
  const [assameseDesc, setAssameseDesc] = useState('');

  return (
    <div className="min-h-screen bg-white pb-20">
      <Header />
      
      <div className="px-5 pt-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Translation Sandbox</h1>
          <p className="text-sm text-gray-500 mb-6">
            Test the backend translation endpoint here. Type in English, click Translate, and see the Assamese fields populate automatically.
          </p>
        </div>

        {/* English Inputs */}
        <div className="space-y-4 p-4 border border-blue-100 bg-blue-50/30 rounded-2xl">
          <h2 className="font-bold text-blue-900">English Content</h2>
          
          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">Title</label>
            <input
              type="text"
              value={englishTitle}
              onChange={(e) => setEnglishTitle(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900"
              placeholder="Enter title in English"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">Description</label>
            <textarea
              value={englishDesc}
              onChange={(e) => setEnglishDesc(e.target.value)}
              rows={3}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900 resize-none"
              placeholder="Enter description in English"
            />
          </div>
        </div>

        {/* The Translation Widget */}
        <TranslationWidget 
          fields={{
            title: englishTitle,
            description: englishDesc,
          }}
          onTranslate={(translatedFields, lang) => {
            if (lang === 'as') {
              if (translatedFields.title) setAssameseTitle(translatedFields.title);
              if (translatedFields.description) setAssameseDesc(translatedFields.description);
            }
          }}
        />

        {/* Assamese Inputs */}
        <div className="space-y-4 p-4 border border-orange-100 bg-orange-50/30 rounded-2xl">
          <h2 className="font-bold text-orange-900">Assamese Preview</h2>
          
          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">শিৰোনাম (Title)</label>
            <input
              type="text"
              value={assameseTitle}
              onChange={(e) => setAssameseTitle(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900"
              placeholder="অসমীয়া শিৰোনাম"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold text-[13px] mb-2">বিৱৰণ (Description)</label>
            <textarea
              value={assameseDesc}
              onChange={(e) => setAssameseDesc(e.target.value)}
              rows={3}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none text-gray-900 resize-none"
              placeholder="অসমীয়া বিৱৰণ"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
