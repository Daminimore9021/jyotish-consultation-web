"use client";

import { useState } from "react";
import { DataTable } from "@/components/admin/ui/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { Search, Filter, Download, MoreHorizontal, CheckCircle2, XCircle, Clock, Star } from "lucide-react";

type Astrologer = {
  id: string;
  name: string;
  expertise: string[];
  experience: number;
  rating: number;
  pricePerMin: number;
  status: "Verified" | "Pending" | "Rejected";
  onlineStatus: "Online" | "Offline" | "Busy";
};

const mockAstrologers: Astrologer[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `AST-${1000 + i}`,
  name: i % 3 === 0 ? "Dr. Sharma" : i % 2 === 0 ? "Astro Priya" : "Pandit Kumar",
  expertise: i % 2 === 0 ? ["Vedic", "Vastu"] : ["Numerology", "Tarot"],
  experience: Math.floor(Math.random() * 20) + 2,
  rating: Number((Math.random() * 1 + 4).toFixed(1)),
  pricePerMin: Math.floor(Math.random() * 50) + 15,
  status: i % 5 === 0 ? "Pending" : i % 8 === 0 ? "Rejected" : "Verified",
  onlineStatus: i % 4 === 0 ? "Busy" : i % 3 === 0 ? "Online" : "Offline",
}));

export default function AstrologersPage() {
  const [data] = useState<Astrologer[]>(mockAstrologers);

  const columns: any[] = [
    {
      accessorKey: "name",
      header: "Astrologer",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
             <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${row.getValue("name")}`} alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-slate-900">{row.getValue("name")}</span>
            <span className="text-xs text-slate-500">{row.original.id}</span>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "expertise",
      header: "Expertise",
      cell: ({ row }: any) => {
        const expertise = row.getValue("expertise") as string[];
        return (
          <div className="flex flex-wrap gap-1">
            {expertise.map(exp => (
              <span key={exp} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-medium rounded">
                {exp}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      accessorKey: "experience",
      header: "Experience",
      cell: ({ row }: any) => <span className="text-slate-600">{row.getValue("experience")} Yrs</span>,
    },
    {
      accessorKey: "rating",
      header: "Rating",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1 text-slate-700 font-medium">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          {row.getValue("rating")}
        </div>
      ),
    },
    {
      accessorKey: "pricePerMin",
      header: "Price/Min",
      cell: ({ row }: any) => <span className="font-medium text-slate-900">₹{row.getValue("pricePerMin")}</span>,
    },
    {
      accessorKey: "status",
      header: "Verification",
      cell: ({ row }: any) => {
        const status = row.getValue("status") as string;
        return (
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
            status === 'Verified' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
            status === 'Rejected' ? 'bg-red-50 text-red-700 border border-red-200' :
            'bg-amber-50 text-amber-700 border border-amber-200'
          }`}>
            {status === 'Verified' && <CheckCircle2 className="w-3 h-3" />}
            {status === 'Rejected' && <XCircle className="w-3 h-3" />}
            {status === 'Pending' && <Clock className="w-3 h-3" />}
            {status}
          </div>
        )
      },
    },
    {
      accessorKey: "onlineStatus",
      header: "Status",
      cell: ({ row }: any) => {
        const status = row.getValue("onlineStatus") as string;
        return (
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${
              status === 'Online' ? 'bg-emerald-500' : 
              status === 'Busy' ? 'bg-rose-500' : 'bg-slate-300'
            }`} />
            <span className="text-sm text-slate-600">{status}</span>
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <button className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-lg hover:bg-slate-100">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col space-y-6 max-w-[1400px] mx-auto">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Astrologers</h1>
          <p className="text-sm text-slate-500">Manage astrologer onboarding, verifications, and performance.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-colors">
            Add Astrologer
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center shrink-0">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name, expertise, or ID..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap">
            <Filter className="w-4 h-4" /> All Expertise
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap">
            Verification Status
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 min-h-[500px]">
        <DataTable columns={columns} data={data} />
      </div>

    </div>
  );
}
