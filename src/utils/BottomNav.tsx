import { ICONS } from "../constants/icons";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { AppStrings } from "../constants/language";

export default function BottomNav() {
  const { language } = useLanguage();

  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 px-2 py-3 flex justify-between items-center z-40 pb-safe">
      <NavLink
        to="/home"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 w-1/5 ${isActive ? "text-brand-bg-secondary" : "text-gray-500 hover:text-gray-900"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`py-1.5 px-3 rounded-2xl ${isActive ? "bg-orange-100" : ""}`}
            >
              <ICONS.home
                fontSize="medium"
                sx={{
                  "& path": {
                    fill: "none",
                    strokeWidth: "2px",
                    stroke: "currentColor",
                  },
                }}
                className={
                  isActive
                    ? "fill-brand-bg-secondary stroke-brand-bg-secondary"
                    : ""
                }
              />
            </div>
            <span className="text-[10px] font-medium">
              {AppStrings.get("navHome", language)}
            </span>
          </>
        )}
      </NavLink>
      <NavLink
        to="/connect"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 w-1/5 ${isActive ? "text-brand-bg-secondary" : "text-gray-500 hover:text-gray-900"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`py-1.5 px-3 rounded-xl ${isActive ? "bg-orange-100" : ""}`}
            >
              <ICONS.connect
                fontSize="medium"
                className={
                  isActive
                    ? "fill-brand-bg-secondary stroke-brand-bg-secondary"
                    : ""
                }
              />
            </div>
            <span className="text-[10px] font-medium">
              {AppStrings.get("navConnect", language)}
            </span>
          </>
        )}
      </NavLink>
      <NavLink
        to="/development"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 w-1/5 ${isActive ? "text-brand-bg-secondary" : "text-gray-500 hover:text-gray-900"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`py-1.5 px-3 rounded-xl ${isActive ? "bg-orange-100" : ""}`}
            >
              <ICONS.development
                fontSize="medium"
                className={
                  isActive
                    ? "fill-brand-bg-secondary stroke-brand-bg-secondary"
                    : ""
                }
              />
            </div>
            <span className="text-[10px] font-medium">
              {AppStrings.get("navDevelopment", language)}
            </span>
          </>
        )}
      </NavLink>
      <NavLink
        to="/esewa"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 w-1/5 ${isActive ? "text-brand-bg-secondary" : "text-gray-500 hover:text-gray-900"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`py-1.5 px-3 rounded-xl ${isActive ? "bg-orange-100" : ""}`}
            >
              <ICONS.esewa
                fontSize="medium"
                className={
                  isActive
                    ? "fill-brand-bg-secondary stroke-brand-bg-secondary"
                    : ""
                }
              />
            </div>
            <span className="text-[10px] font-medium">
              {AppStrings.get("navESewa", language)}
            </span>
          </>
        )}
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 w-1/5 ${isActive ? "text-brand-bg-secondary" : "text-gray-500 hover:text-gray-900"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`py-1.5 px-3 rounded-xl ${isActive ? "bg-orange-100" : ""}`}
            >
              <ICONS.profile
                fontSize="medium"
                className={
                  isActive
                    ? "fill-brand-bg-secondary stroke-brand-bg-secondary"
                    : ""
                }
              />
            </div>
            <span className="text-[10px] font-medium">
              {AppStrings.get("navProfile", language)}
            </span>
          </>
        )}
      </NavLink>
    </div>
  );
}
