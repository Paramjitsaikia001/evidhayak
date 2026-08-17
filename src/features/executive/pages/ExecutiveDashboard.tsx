import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ICONS } from "../../../constants/icons";
import { useLanguage } from "../../../contexts/LanguageContext";

export default function ExecutiveDashboard() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("tasks");

  const tabs = [
    {
      id: "tasks",
      label: language === "as" ? "মোৰ কাম" : "My Tasks",
      icon: ICONS.document,
    },
    {
      id: "contents",
      label: language === "as" ? "সমল" : "Contents",
      icon: ICONS.document,
    },
    {
      id: "profile",
      label: language === "as" ? "প্ৰফাইল" : "Profile",
      icon: ICONS.user,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-poppins pb-20">
      <div className="bg-white px-4 pt-4 pb-4 shadow-sm z-10 sticky top-0 flex items-center justify-between">
        <div>
          <h1 className="text-[17px] font-bold text-gray-900">
            {language === "as" ? "নমস্কাৰ, কাৰ্যবাহী" : "Welcome, Executive"}
          </h1>
          <p className="text-xs text-gray-500">Executive · Dispur</p>
        </div>
        <button className="relative p-2 text-gray-600 bg-gray-100 rounded-full">
          <ICONS.notification className="text-xl" />
        </button>
      </div>

      <div className="flex-1 px-4 py-6">
        {activeTab === "tasks" && (
          <div className="space-y-4">
            {/* Tasks List */}
            <h2 className="text-lg font-bold text-gray-900">Assigned Tasks</h2>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Grievance #492
                </h3>
                <p className="text-xs text-gray-500">
                  Water logging in GS Road
                </p>
              </div>
              <span className="bg-yellow-50 text-yellow-600 px-2 py-1 rounded text-[10px] font-bold">
                Pending
              </span>
            </div>
          </div>
        )}

        {activeTab === "contents" && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Manage Content
            </h2>
            {[
              {
                title: "Home & Communication",
                desc: "Banners, alerts, announcements",
                path: "/staff/home",
              },
              {
                title: "Development",
                desc: "Schemes, projects, services",
                path: "/staff/development",
              },
              {
                title: "Directory",
                desc: "Manage contact directory",
                path: "/staff/directory",
              },
              {
                title: "Reports & Budget",
                desc: "Annual reports and budget",
                path: "/staff/reports",
              },
            ].map((mod, i) => (
              <button
                key={i}
                onClick={() => navigate(mod.path)}
                className="w-full text-left bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border border-gray-100"
              >
                <div>
                  <h4 className="font-bold text-[15px] text-gray-900">
                    {mod.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">{mod.desc}</p>
                </div>
                <ICONS.rightside className="text-gray-400" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Executive Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe pt-2 px-2 flex justify-around items-center z-40">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center justify-center w-20 h-14"
            >
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full mb-1 transition-colors ${isActive ? "bg-brand-orange/10 text-brand-orange" : "text-gray-400"}`}
              >
                <tab.icon
                  style={{ fontSize: 20 }}
                  className={isActive ? "font-bold" : ""}
                />
              </div>
              <span
                className={`text-[9px] font-semibold tracking-wide ${isActive ? "text-brand-orange" : "text-gray-400"}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
