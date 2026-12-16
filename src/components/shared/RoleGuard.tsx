"use client";

import type { Role } from "@/types";

interface RoleGuardProps {
  minRole?: Role;
  children: React.ReactNode;
}

export function RoleGuard({ children }: RoleGuardProps) {
  return <>{children}</>;
}
