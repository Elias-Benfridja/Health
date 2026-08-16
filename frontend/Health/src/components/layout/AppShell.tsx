import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { SideNav } from "./SideNav";


export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <SideNav />
      <div className="md:pl-64">{children}</div>
      <BottomNav />
    </div>
  );
}
