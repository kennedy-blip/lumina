"use client";

import { useState } from "react";
import { Building2, Copy, Link2, Mail, QrCode, ShieldAlert, UserPlus } from "lucide-react";
import { toast } from "sonner";
import type { InviteMethod, OrgRole } from "@/types/saas";
import { useSaaSStore } from "@/store/useSaaSStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";

export default function OrganizationPage() {
  const organizations = useSaaSStore((s) => s.organizations);
  const activeOrgId = useSaaSStore((s) => s.activeOrgId);
  const members = useSaaSStore((s) => s.members);
  const invites = useSaaSStore((s) => s.invites);
  const auditLogs = useSaaSStore((s) => s.auditLogs);
  const createOrg = useSaaSStore((s) => s.createOrg);
  const inviteMember = useSaaSStore((s) => s.inviteMember);
  const updateMemberRole = useSaaSStore((s) => s.updateMemberRole);

  const [newOrgName, setNewOrgName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<OrgRole>("member");
  const [inviteMethod, setInviteMethod] = useState<InviteMethod>("email");

  const activeOrg = organizations.find((o) => o.id === activeOrgId) ?? organizations[0];
  const orgMembers = members.filter((m) => m.orgId === activeOrg?.id);
  const orgInvites = invites.filter((i) => i.orgId === activeOrg?.id);

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Organization & Teams</h1>
        <p className="text-xs text-muted-foreground">
          Multi-tenant workspace · Role-based permissions & invitations
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Create Org */}
        <GlassCard hover={false}>
          <div className="mb-3 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#7C3AED]" />
            <h2 className="text-base font-semibold">Create Organization</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newOrgName.trim()) return;
              createOrg(newOrgName, "Collaborative AI workspace");
              setNewOrgName("");
              toast.success("Organization created & switched");
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={newOrgName}
              onChange={(e) => setNewOrgName(e.target.value)}
              placeholder="Organization name..."
              className="flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
            />
            <MagneticButton type="submit" size="sm">
              Create
            </MagneticButton>
          </form>
        </GlassCard>

        {/* Invite Member */}
        <GlassCard hover={false}>
          <div className="mb-3 flex items-center gap-2">
            <UserPlus className="h-4 w-4 text-[#00D4FF]" />
            <h2 className="text-base font-semibold">Invite Member</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!inviteEmail.trim()) return;
              const inv = inviteMember(inviteEmail, inviteRole, inviteMethod);
              setInviteEmail("");
              toast.success(`Invite created (${inv.method.toUpperCase()})`);
            }}
            className="flex flex-wrap gap-2"
          >
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="teammate@company.com"
              className="min-w-[180px] flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
            />
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as OrgRole)}
              className="rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2 text-xs outline-none"
            >
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="member">Member</option>
              <option value="guest">Guest</option>
            </select>
            <div className="flex gap-1">
              {[
                { id: "email", icon: Mail },
                { id: "link", icon: Link2 },
                { id: "qr", icon: QrCode },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setInviteMethod(m.id as InviteMethod)}
                    className={`rounded-xl p-2 ${inviteMethod === m.id ? "bg-[#7C3AED]/25 text-foreground" : "bg-foreground/5 text-muted-foreground"}`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            <MagneticButton type="submit" size="sm">
              Send Invite
            </MagneticButton>
          </form>
        </GlassCard>

        {/* Members */}
        <GlassCard hover={false}>
          <h2 className="mb-3 text-base font-semibold">
            Members ({orgMembers.length})
          </h2>
          <div className="space-y-2">
            {orgMembers.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between rounded-2xl border border-foreground/10 bg-foreground/5 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-[11px] text-muted-foreground">{m.email}</p>
                </div>
                <select
                  value={m.role}
                  disabled={m.role === "owner"}
                  onChange={(e) => updateMemberRole(m.id, e.target.value as OrgRole)}
                  className="rounded-xl border border-foreground/15 bg-foreground/5 px-2.5 py-1 text-[11px] capitalize outline-none disabled:opacity-60"
                >
                  <option value="owner">Owner</option>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="member">Member</option>
                  <option value="guest">Guest</option>
                </select>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Invites & Audit */}
        <GlassCard hover={false} className="space-y-4">
          <div>
            <h2 className="mb-2 text-base font-semibold">Pending Invitations</h2>
            {orgInvites.length === 0 ? (
              <p className="text-xs text-muted-foreground">No pending invites.</p>
            ) : (
              <div className="space-y-2">
                {orgInvites.map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between rounded-xl border border-foreground/10 bg-foreground/5 px-3 py-2 text-xs"
                  >
                    <span>{inv.email} ({inv.role})</span>
                    <button
                      onClick={() => {
                        void navigator.clipboard?.writeText(`https://lumina.app/invite/${inv.token}`);
                        toast.success("Invite link copied");
                      }}
                      className="flex items-center gap-1 text-[#00D4FF]"
                    >
                      <Copy className="h-3 w-3" />
                      {inv.status}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-foreground/10 pt-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold">
              <ShieldAlert className="h-3.5 w-3.5 text-[#FFB649]" />
              <span>Audit Logs</span>
            </div>
            <div className="space-y-1 text-[11px] text-muted-foreground">
              {auditLogs.slice(0, 4).map((a) => (
                <p key={a.id}>
                  <strong>{a.actor}</strong> · {a.action} · {a.target}
                </p>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
