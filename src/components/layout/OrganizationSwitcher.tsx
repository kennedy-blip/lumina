"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Check, ChevronDown, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSaaSStore } from "@/store/useSaaSStore";
import { cn } from "@/utils/cn";

export function OrganizationSwitcher() {
  const [open, setOpen] = useState(false);
  const organizations = useSaaSStore((s) => s.organizations);
  const activeOrgId = useSaaSStore((s) => s.activeOrgId);
  const members = useSaaSStore((s) => s.members);
  const switchOrg = useSaaSStore((s) => s.switchOrg);

  const activeOrg =
    organizations.find((o) => o.id === activeOrgId) ?? organizations[0];
  const myMembership = members.find(
    (m) => m.orgId === activeOrg?.id && m.userId === "user-demo"
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="glass-pill flex items-center gap-2.5 rounded-2xl px-3 py-1.5 text-left transition-colors hover:bg-foreground/10"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-[11px] font-bold text-white">
          {activeOrg?.logo ?? "LM"}
        </span>
        <div className="hidden sm:block">
          <p className="text-xs font-semibold leading-tight">{activeOrg?.name}</p>
          <p className="text-[10px] capitalize text-muted-foreground">
            {myMembership?.role ?? "member"} · {activeOrg?.tier}
          </p>
        </div>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="glass-strong absolute left-0 top-12 z-50 w-64 rounded-2xl p-2 shadow-2xl"
          >
            <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Organizations
            </p>
            <div className="space-y-1">
              {organizations.map((org) => {
                const active = org.id === activeOrgId;
                return (
                  <button
                    key={org.id}
                    onClick={() => {
                      switchOrg(org.id);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors",
                      active ? "bg-[#7C3AED]/20 text-foreground" : "hover:bg-foreground/10"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-foreground/10 text-[10px] font-bold">
                        {org.logo}
                      </span>
                      <div>
                        <p className="font-semibold">{org.name}</p>
                        <p className="text-[10px] capitalize text-muted-foreground">
                          {org.tier}
                        </p>
                      </div>
                    </div>
                    {active ? <Check className="h-3.5 w-3.5 text-[#00FFA3]" /> : null}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 border-t border-foreground/10 pt-2">
              <Link
                href="/org"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium text-[#00D4FF] hover:bg-foreground/10"
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>Manage Organization</span>
                <Plus className="ml-auto h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
