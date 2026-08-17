import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../contexts/LanguageContext';
import { ICONS } from '../../../constants/icons';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import EmergencyRoundedIcon from '@mui/icons-material/EmergencyRounded';
import PageTransition from '../../../utils/pageTransition';

import Loader from '../../../components/common/Loader';
import { directoryApi } from '../../../api/directoryApi';
import type { Contact } from '../../../api/directoryApi';

export default function Directory() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContacts = async () => {
      setIsLoading(true);
      const res = await directoryApi.getContacts(language);
      if (res.success && res.data) {
        setContacts(res.data);
        setFilteredContacts(res.data);
      }
      setIsLoading(false);
    };
    fetchContacts();
  }, [language]);

  useEffect(() => {
    const q = query.toLowerCase().trim();
    if (q === '') {
      setFilteredContacts(contacts);
    } else {
      setFilteredContacts(
        contacts.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            (c.subtitle && c.subtitle.toLowerCase().includes(q)) ||
            (c.phoneNumber && c.phoneNumber.includes(q))
        )
      );
    }
  }, [query, contacts]);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <PageTransition>
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-poppins pb-20">
      {/* App Bar */}
      <div className="bg-[#F8F9FA] px-4 pt-4 pb-2 z-10 sticky top-0">
        <div className="flex items-center mb-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
          >
            <ICONS.leftside className="text-xl" />
          </button>
          <h1 className="text-[17px] font-bold text-gray-900 ml-1">
            {language === 'as' ? 'প্ৰয়োজনীয় যোগাযোগ' : 'Important Contacts'}
          </h1>
        </div>

        {/* Search Field */}
        <div className="relative mt-2">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <SearchRoundedIcon fontSize="small" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={language === 'as' ? 'নাম, ফোন বা বিভাগ বিচাৰক' : 'Search by name, phone or dept'}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none text-[15px] text-gray-800 placeholder-gray-400 focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-all"
          />
        </div>
      </div>

      {/* Results Area */}
      <div className="flex-1 px-4 py-2">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <Loader size={32} />
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
              <ICONS.users className="text-gray-400 text-3xl" />
            </div>
            <p className="text-gray-500 font-medium">
              {language === 'as' ? 'কোনো যোগাযোগ পোৱা নগ’ল' : 'No contacts found'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {filteredContacts.map((contact, index) => (
              <div key={contact.id}>
                <div className="flex items-start p-4 hover:bg-gray-50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                    {contact.emergency ? (
                      <EmergencyRoundedIcon className="text-gray-600 text-[24px]" />
                    ) : (
                      <PersonRoundedIcon className="text-gray-600 text-[24px]" />
                    )}
                  </div>
                  
                  <div className="ml-3.5 flex-1 min-w-0 pt-0.5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[15px] font-bold text-gray-900 truncate">
                        {contact.name}
                      </h3>
                      {contact.emergency && (
                        <span className="px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold rounded-md shrink-0">
                          {language === 'as' ? 'জৰুৰীকালীন' : 'EMERGENCY'}
                        </span>
                      )}
                    </div>
                    {contact.subtitle && (
                      <p className="text-[12px] text-gray-500 mt-0.5 line-clamp-1">
                        {contact.subtitle}
                      </p>
                    )}
                    <p className="text-[13px] font-semibold text-[#8B7355] mt-1">
                      {contact.phoneNumber}
                    </p>
                  </div>

                  <button
                    onClick={() => handleCall(contact.phoneNumber)}
                    className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center ml-2 shrink-0 hover:bg-orange-100 transition-colors"
                    aria-label="Call"
                  >
                    <CallRoundedIcon className="text-[#FF6B35] text-[20px]" />
                  </button>
                </div>
                {index < filteredContacts.length - 1 && (
                  <div className="h-[1px] bg-gray-100 ml-[72px]" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </PageTransition>
  );
}
