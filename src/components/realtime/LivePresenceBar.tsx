"use client";

import { useSaaSStore } from "@/store/useSaaSStore";

export function LivePresenceBar() {
  const presence = useSaaSStore((s) => s.presence);
  const onlineUsers = presence.filter((p) => p.online);
  const typingUser = onlineUsers.find((p) => p.typingIn);

  return (
    <div className="hidden items-center gap-2 lg:flex">
      <div className="flex -space-x-2">
        {onlineUsers.map((u) => (
          <div
            key={u.id}
            title={`${u.name} (${u.role})`}
            className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-background text-[10px] font-bold text-white"
            style={{ backgroundColor: u.color }}
          >
            {u.name.slice(0, 2).toUpperCase()}
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-background bg-[#00FFA3]" />
          </div>
        ))}
      </div>
      {typingUser ? (
        <span className="text-[11px] text-[#00D4FF]">
          {typingUser.name.split(" ")[0]} typing in {typingUser.typingIn}...
        </span>
      ) : null}
    </div>
  );
}
