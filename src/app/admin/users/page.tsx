"use client";

import React, { useState } from "react";
import { Search, ShieldOff, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function UsersAdminPage() {
  const { registeredUsers, toggleUserBlock } = useAuth();
  const [query, setQuery] = useState("");

  const filteredUsers = registeredUsers.filter((u) => {
    const q = query.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-[28px] font-medium text-[var(--ink)]">User Management</h1>
        <p className="text-[14px] text-[var(--ink-muted)]">
          Search registered users, inspect saved birth details, and manage account access (no wallet or payment data).
        </p>
      </div>

      {/* Search Bar */}
      <div className="astro-card !p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or mobile..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px] text-[var(--ink)]"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="astro-card !p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--surface-alt)] border-b border-[var(--line)] text-[12px] font-utility font-semibold uppercase text-[var(--ink-muted)]">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-5">Contact</th>
                <th className="py-3.5 px-5">Birth Details</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-[14px]">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-[var(--surface-alt)]/50">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="w-9 h-9 rounded-full object-cover border border-[var(--line)]"
                      />
                      <div>
                        <div className="font-semibold text-[var(--ink)]">{u.name}</div>
                        <div className="text-[12px] text-[var(--ink-muted)]">{u.id} · Joined {u.joinedAt}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <div className="text-[var(--ink)]">{u.email}</div>
                    <div className="text-[12px] text-[var(--ink-muted)]">{u.phone}</div>
                  </td>
                  <td className="py-4 px-5 text-[13px] text-[var(--ink-muted)]">
                    {u.dob ? `${u.dob} · ${u.tob || ""} (${u.pob || ""})` : "Not added yet"}
                  </td>
                  <td className="py-4 px-5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[12px] font-semibold ${
                        u.status === "Active"
                          ? "bg-[#2cb459]/10 text-[#2cb459]"
                          : "bg-[#d94b3d]/10 text-[#d94b3d]"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleUserBlock(u.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold border cursor-pointer ${
                        u.status === "Active"
                          ? "bg-[var(--card)] border-[var(--line)] text-[#d94b3d] hover:bg-[#d94b3d]/10"
                          : "bg-[#f7ee7a] border-[#c97812] text-[#1a1208]"
                      }`}
                    >
                      {u.status === "Active" ? (
                        <>
                          <ShieldOff className="w-3.5 h-3.5" />
                          <span>Block</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Unblock</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
