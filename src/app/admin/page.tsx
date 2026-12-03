"use client";

import { 
  Users, UserCheck, Activity, DollarSign, ShoppingBag, 
  ArrowUpRight, ArrowDownRight, PhoneCall, Compass 
} from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area
} from "recharts";

const revenueData = [
  { name: 'Mon', chat: 4000, call: 2400, reports: 2400 },
  { name: 'Tue', chat: 3000, call: 1398, reports: 2210 },
  { name: 'Wed', chat: 2000, call: 9800, reports: 2290 },
  { name: 'Thu', chat: 2780, call: 3908, reports: 2000 },
  { name: 'Fri', chat: 1890, call: 4800, reports: 2181 },
  { name: 'Sat', chat: 2390, call: 3800, reports: 2500 },
  { name: 'Sun', chat: 3490, call: 4300, reports: 2100 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-slate-500">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-200 text-sm text-slate-700 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20">
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-colors">
            Download Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value="125,430" trend="+12.4%" isPositive={true} icon={Users} />
        <StatCard title="Total Revenue" value="$42,890" trend="+8.2%" isPositive={true} icon={DollarSign} />
        <StatCard title="Consultations Today" value="1,248" trend="-3.1%" isPositive={false} icon={PhoneCall} />
        <StatCard title="Kundli Generated Today" value="45,912" trend="+22.4%" isPositive={true} icon={Compass} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Revenue Analytics</h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Chat</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-rose-400" /> Call</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Reports</div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorChat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '13px' }}
                />
                <Area type="monotone" dataKey="chat" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorChat)" />
                <Area type="monotone" dataKey="call" stroke="#fb7185" strokeWidth={2} fillOpacity={0} />
                <Area type="monotone" dataKey="reports" stroke="#34d399" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Operations */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Live Operations
            </h3>
          </div>
          
          <div className="space-y-6 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                  <PhoneCall className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="text-sm font-medium">Active Calls</span>
              </div>
              <span className="font-semibold text-slate-900">42</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium">Active Chats</span>
              </div>
              <span className="font-semibold text-slate-900">128</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-sm font-medium">Online Astrologers</span>
              </div>
              <span className="font-semibold text-slate-900">86</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center">
                  <Users className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-sm font-medium">Waiting Users</span>
              </div>
              <span className="font-semibold text-slate-900">14</span>
            </div>
          </div>
          
          <button className="w-full mt-6 text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
            View Live Monitor →
          </button>
        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, trend, isPositive, icon: Icon }: { title: string, value: string, trend: string, isPositive: boolean, icon: any }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
          <Icon className="w-5 h-5 text-slate-500" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <div>
        <div className="text-3xl font-semibold text-slate-900 mb-1">{value}</div>
        <div className="text-sm text-slate-500">{title}</div>
      </div>
    </div>
  );
}
