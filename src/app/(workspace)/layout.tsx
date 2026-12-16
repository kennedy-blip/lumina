"use client";

import { SidebarNav } from "@/components/layout/SidebarNav";
import { BottomNav } from "@/components/layout/BottomNav";
import { TopBar } from "@/components/layout/TopBar";
import { RoleGuard } from "@/components/shared/RoleGuard";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex min-w-0 flex-1 flex-col pb-24 md:pb-8">
        <TopBar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-2 md:px-6">
          <RoleGuard minRole="user">{children}</RoleGuard>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
