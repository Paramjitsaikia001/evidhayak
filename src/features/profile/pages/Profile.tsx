import { ICONS } from "../../../constants/icons";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import LanguageSelection from "./LanguageSelection";

export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const [showLangModal, setShowLangModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pt-10 px-4 pb-24 font-poppins">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        {t("navProfile")}
      </h1>

      {/* User Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-brand-bg-secondary text-xl font-bold">
            {(user?.displayName || (user as any)?.fullName || "C")
              .substring(0, 2)
              .toUpperCase()}
          </div>
          <div>
            <h2 className="font-bold text-gray-900 text-lg">
              {user?.displayName || (user as any)?.fullName || "Citizen"}
            </h2>
            <div className="flex items-center gap-1 text-gray-400 text-xs font-medium mb-1.5 mt-0.5">
              <ICONS.profile style={{ fontSize: 12 }} />
              <span>{user?.phone || user?.mobile}</span>
            </div>
            <div className="bg-orange-50 text-brand-bg-secondary text-[10px] font-bold px-2 py-0.5 rounded-md inline-block">
              {t("profileWard").replace("{wardId}", user?.wardId || "--")}
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/profile/edit")}
          className="flex items-center gap-1 bg-orange-50 text-brand-bg-secondary px-3 py-1.5 rounded-full text-xs font-bold hover:bg-orange-100 transition-colors"
        >
          <ICONS.edit style={{ fontSize: 12 }} />
          {t("actionEdit")}
        </button>
      </motion.div>

      {/* Preferences Section */}
      <div className="mb-6">
        <h3 className="text-gray-400 text-xs font-bold tracking-wider mb-3 px-2 uppercase">
          {t("prefPreferences")}
        </h3>
        <div
          onClick={() => setShowLangModal(true)}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500">
              <ICONS.language style={{ fontSize: 20 }} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">
                {t("prefLanguage")}
              </h4>
              <p className="text-gray-400 text-xs">
                {t("prefLanguageSubtitle")}
              </p>
            </div>
          </div>
          <div className="bg-indigo-50 text-indigo-500 px-3 py-1 rounded-full text-xs font-bold">
            {language === "as" ? "অসমীয়া" : "English"}
          </div>
        </div>

      
      </div>

      {/* Connect Section */}
      <div className="mb-6">
        <h3 className="text-gray-400 text-xs font-bold tracking-wider mb-3 px-2 uppercase">
          {t("profileConnect")}
        </h3>
        <div
          onClick={() => navigate("/directory")}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-500">
              <ICONS.emergencycall style={{ fontSize: 20 }} />
            </div>
            <h4 className="font-bold text-gray-900 text-sm">
              {t("emergencyContacts")}
            </h4>
          </div>
          <ICONS.arrowForward
            style={{ fontSize: 18 }}
            className="text-gray-300"
          />
        </div>
      </div>

      {/* App Section */}
      <div className="mb-10">
        <h3 className="text-gray-400 text-xs font-bold tracking-wider mb-3 px-2 uppercase">
          {t("appSection")}
        </h3>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          {/* About */}
          <div className="p-4 flex items-center justify-between border-b border-gray-100 cursor-pointer active:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
                <ICONS.about style={{ fontSize: 20 }} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">
                  {t("aboutApp")}
                </h4>
                <p className="text-gray-400 text-xs">
                  {t("appVersion").replace("{version}", "1.0.6")}
                </p>
              </div>
            </div>
            <ICONS.arrowForward
              style={{ fontSize: 18 }}
              className="text-gray-300"
            />
          </div>

          {/* Privacy */}
          <div
            onClick={() => navigate("/privacy")}
            className="p-4 flex items-center justify-between border-b border-gray-100 cursor-pointer active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
                <ICONS.shield style={{ fontSize: 20 }} />
              </div>
              <h4 className="font-bold text-gray-900 text-sm">
                {t("privacyPolicy")}
              </h4>
            </div>
            <ICONS.arrowForward
              style={{ fontSize: 18 }}
              className="text-gray-300"
            />
          </div>

          {/* Terms */}
          <div
            onClick={() => navigate("/terms")}
            className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
                <ICONS.connect style={{ fontSize: 20 }} />
              </div>
              <h4 className="font-bold text-gray-900 text-sm">
                {t("termsConditions")}
              </h4>
            </div>
            <ICONS.arrowForward
              style={{ fontSize: 18 }}
              className="text-gray-300"
            />
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={() => {
          localStorage.removeItem("access_token");
          navigate("/login");
        }}
        className="w-full bg-red-50 text-brand-orange border border-px border-brand-bg-secondary/50 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
      >
        <ICONS.logout style={{ fontSize: 18 }} />
        {t("navLogout")}
      </button>

      {/* Language Selection Modal */}
      <AnimatePresence>
        {showLangModal && (
          <div className="fixed inset-0 z-40 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLangModal(false)}
              className="absolute inset-0 bg-black/40"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full z-10"
            >
              <LanguageSelection onClose={() => setShowLangModal(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
