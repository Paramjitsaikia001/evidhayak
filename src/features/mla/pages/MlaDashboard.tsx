import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ICONS } from "../../../constants/icons";
import { useLanguage } from "../../../contexts/LanguageContext";

export default function MlaDashboard() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  const tabs = [
    {
      id: "dashboard",
      label: language === "as" ? "ডেচবৰ্ড" : "Dashboard",
      icon: ICONS.home,
    },
    {
      id: "issues",
      label: language === "as" ? "সমস্যাসমূহ" : "Issues",
      icon: ICONS.complaint,
    },
    {
      id: "contents",
      label: language === "as" ? "সমল" : "Contents",
      icon: ICONS.document,
    },
    {
      id: "users",
      label: language === "as" ? "ব্যৱহাৰকাৰী" : "Users",
      icon: ICONS.users,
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
            {language === "as" ? "নমস্কাৰ, বিধায়ক মহোদয়" : "Welcome, MLA"}
          </h1>
          <p className="text-xs text-gray-500">
            {language === "as" ? "বিধায়ক · দিছপুৰ" : "MLA · Dispur"}
          </p>
        </div>
        <button className="relative p-2 text-gray-600 bg-gray-100 rounded-full">
          <ICONS.notification className="text-xl" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      <div className="flex-1 px-4 py-6">
        {activeTab === "dashboard" && (
          <div className="space-y-4">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  title: "Total Issues",
                  count: "142",
                  color: "bg-orange-50 text-brand-orange",
                },
                {
                  title: "Resolved",
                  count: "89",
                  color: "bg-green-50 text-green-600",
                },
                {
                  title: "Pending",
                  count: "53",
                  color: "bg-yellow-50 text-yellow-600",
                },
                {
                  title: "Active Schemes",
                  count: "12",
                  color: "bg-blue-50 text-blue-600",
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-2xl ${stat.color} border border-white/50 shadow-sm`}
                >
                  <p className="text-xs font-semibold opacity-80 mb-1">
                    {stat.title}
                  </p>
                  <h3 className="text-2xl font-bold">{stat.count}</h3>
                </div>
              ))}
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

      {/* MLA Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe pt-2 px-2 flex justify-around items-center z-40">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center justify-center w-16 h-14"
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
