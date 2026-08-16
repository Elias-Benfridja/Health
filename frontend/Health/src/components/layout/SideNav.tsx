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


export function SideNav() {
  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 bg-surface-container pt-20 px-4 border-r border-card-border z-30">
      <div className="space-y-2 mt-8">
        {NAV_ITEMS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary-container text-on-primary-container"
                  : "text-on-surface-variant hover:bg-surface-container-highest"
              }`
            }
          >
            <Icon />
            {label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
