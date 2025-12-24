
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_CHART_DATA, MOCK_DONATIONS } from '../constants';
import { ArrowUpRight, ArrowDownRight, Users, Wallet, CreditCard, Clock, HeartHandshake, ChevronRight } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, isPositive }: any) => (
  <div className="bg-white p-6 rounded-3xl flex flex-col justify-between shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group">
    <div className="flex items-start justify-between">
      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
        <Icon size={24} />
      </div>
      <div className={`flex items-center space-x-1 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        <span>{change}</span>
      </div>
    </div>
    <div className="mt-6">
      <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</h3>
      <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6 pb-20 lg:pb-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Donations" value="$24,500" change="+12.5%" icon={Wallet} isPositive={true} />
        <StatCard title="Active Members" value="1,240" change="+3.2%" icon={Users} isPositive={true} />
        <StatCard title="Monthly Expenses" value="$4,200" change="-4.1%" icon={CreditCard} isPositive={false} />
        <StatCard title="Pending Payments" value="12" change="5 New" icon={Clock} isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Financial Trends</h3>
              <p className="text-sm text-slate-400">Monthly overview of income vs. expenses</p>
            </div>
            <select className="bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold uppercase tracking-wider px-4 py-2 text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer">
              <option>Last 6 Months</option>
              <option>Year 2023</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#065f46" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#065f46" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Area type="monotone" dataKey="income" stroke="#059669" strokeWidth={4} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#e11d48" strokeWidth={2} strokeDasharray="5 5" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Live Activity</h3>
            <button className="p-2 hover:bg-slate-50 rounded-xl text-emerald-700">
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="space-y-8">
            {MOCK_DONATIONS.slice(0, 5).map((donation) => (
              <div key={donation.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                    <HeartHandshake size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{donation.donorName}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{donation.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">+${donation.amount}</p>
                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{donation.category}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-widest rounded-2xl hover:bg-slate-100 hover:text-slate-700 transition-all">
            View All Transactions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
