import { NavLink } from "react-router-dom";
import {
  AnalyticsIcon,
  DashboardIcon,
  HistoryIcon,
  MedicalIcon,
} from "../ui/Icons";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", Icon: DashboardIcon },
  { to: "/activity", label: "Activity", Icon: HistoryIcon },
  { to: "/report", label: "Insights", Icon: AnalyticsIcon },
  { to: "/profile", label: "Safety", Icon: MedicalIcon },
];


export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-xl bg-surface-container shadow-[0_-4px_30px_rgba(0,0,0,0.4)] flex justify-around items-center px-4 py-3 pb-[max(env(safe-area-inset-bottom),12px)]">
      {NAV_ITEMS.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-5 py-1 rounded-full transition-all duration-200 active:scale-[0.98] ${
              isActive
                ? "bg-primary-container text-on-primary-container"
                : "text-on-surface-variant hover:bg-surface-container-highest"
            }`
          }
        >
          <Icon />
          <span className="text-xs mt-1">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
