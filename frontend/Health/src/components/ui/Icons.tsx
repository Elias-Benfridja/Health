import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ArrowLeftIcon = (props: IconProps) => (
  <svg {...base} width={24} height={24} {...props}>
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

export const XIcon = (props: IconProps) => (
  <svg {...base} width={24} height={24} {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const SettingsIcon = (props: IconProps) => (
  <svg {...base} width={24} height={24} {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const CalendarIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

export const ClockIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export const SaveIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
    <path d="M17 21v-8H7v8M7 3v5h8" />
  </svg>
);

export const MoonIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </svg>
);

export const BrainIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M9.5 2a3.5 3.5 0 0 0-3.5 3.5v.55A3.5 3.5 0 0 0 4 9.5a3.5 3.5 0 0 0 1.24 2.67A3.5 3.5 0 0 0 4 15a3.5 3.5 0 0 0 3.5 3.5H8v1a2.5 2.5 0 0 0 5 0v-14A3.5 3.5 0 0 0 9.5 2Z" />
    <path d="M14.5 2a3.5 3.5 0 0 1 3.5 3.5v.55A3.5 3.5 0 0 1 20 9.5a3.5 3.5 0 0 1-1.24 2.67A3.5 3.5 0 0 1 20 15a3.5 3.5 0 0 1-3.5 3.5H16v1a2.5 2.5 0 0 1-5 0v-14A3.5 3.5 0 0 1 14.5 2Z" />
  </svg>
);

export const PillIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <rect x="4.5" y="4.5" width="15" height="15" rx="7.5" transform="rotate(45 12 12)" />
    <path d="M8.5 15.5 15.5 8.5" />
  </svg>
);

export const LockIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export const MailIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);

export const UserIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-1a7 7 0 0 1 14 0v1" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...base} width={24} height={24} {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const ChevronDownIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const FileTextIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6M9 13h6M9 17h6" />
  </svg>
);

export const HeartIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  </svg>
);

export const CheckCircleIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const BoltIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} fill="currentColor" stroke="none" {...props}>
    <path d="M13 2 3 14h7l-1 8 11-14h-7l1-6z" />
  </svg>
);

export const EditNoteIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

export const DropletIcon = (props: IconProps) => (
  <svg {...base} width={20} height={20} {...props}>
    <path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z" />
  </svg>
);

export const DashboardIcon = (props: IconProps) => (
  <svg {...base} width={22} height={22} {...props}>
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </svg>
);

export const HistoryIcon = (props: IconProps) => (
  <svg {...base} width={22} height={22} {...props}>
    <path d="M3 3v6h6M3.5 9a9 9 0 1 0 2.6-5.8" />
    <path d="M12 7v5l4 2" />
  </svg>
);

export const AnalyticsIcon = (props: IconProps) => (
  <svg {...base} width={22} height={22} {...props}>
    <path d="M3 3v18h18" />
    <path d="M7 15v3M12 10v8M17 6v12" />
  </svg>
);

export const MedicalIcon = (props: IconProps) => (
  <svg {...base} width={22} height={22} {...props}>
    <rect x="3" y="6" width="18" height="14" rx="2" />
    <path d="M12 10v6M9 13h6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);
