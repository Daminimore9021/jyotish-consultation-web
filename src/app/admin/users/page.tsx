"use client";

import { useState } from "react";
import { DataTable } from "@/components/admin/ui/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { Search, Filter, Download, MoreHorizontal, ShieldAlert, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationDate: Date;
  status: "Active" | "Blocked" | "Inactive";
  totalConsultations: number;
  walletBalance: number;
};

const mockUsers: User[] = Array.from({ length: 45 }).map((_, i) => ({
  id: `USR-${1000 + i}`,
  name: i % 3 === 0 ? "Rahul Sharma" : i % 2 === 0 ? "Priya Patel" : "Amit Kumar",
  email: `user${i}@example.com`,
  phone: "+91 98765 43210",
  registrationDate: new Date(Date.now() - Math.random() * 10000000000),
  status: i % 7 === 0 ? "Blocked" : i % 5 === 0 ? "Inactive" : "Active",
  totalConsultations: Math.floor(Math.random() * 50),
  walletBalance: Math.floor(Math.random() * 5000),
}));

export default function UsersPage() {
  const [data] = useState<User[]>(mockUsers);

  const columns: any[] = [
    {
      accessorKey: "id",
      header: "User ID",
      cell: ({ row }: any) => <span className="font-medium text-indigo-600">{row.getValue("id")}</span>,
    },
    {
      accessorKey: "name",
      header: "User Details",
      cell: ({ row }: any) => (
        <div className="flex flex-col">
          <span className="font-medium text-slate-900">{row.getValue("name")}</span>
          <span className="text-xs text-slate-500">{row.original.email}</span>
        </div>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
    },
    {
      accessorKey: "registrationDate",
      header: "Joined",
      cell: ({ row }: any) => (
        <span className="text-slate-600">
          {format(row.getValue("registrationDate"), "MMM d, yyyy")}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => {
        const status = row.getValue("status") as string;
        return (
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
            status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
            status === 'Blocked' ? 'bg-red-50 text-red-700 border border-red-200' :
            'bg-slate-100 text-slate-700 border border-slate-200'
          }`}>
            {status === 'Active' && <CheckCircle2 className="w-3 h-3" />}
            {status === 'Blocked' && <ShieldAlert className="w-3 h-3" />}
            {status}
          </div>
        )
      },
    },
    {
      accessorKey: "totalConsultations",
      header: "Consults",
      cell: ({ row }: any) => <span className="font-medium">{row.getValue("totalConsultations")}</span>,
    },
    {
      accessorKey: "walletBalance",
      header: "Wallet",
      cell: ({ row }: any) => (
        <span className="font-medium text-slate-900">
          ₹{row.getValue("walletBalance")}
        </span>
      ),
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
          <h1 className="text-2xl font-semibold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500">Manage your platform's customers, their wallets, and history.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center shrink-0">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name, email, or phone..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap">
            <Filter className="w-4 h-4" /> All Status
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap">
            Registration Date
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
