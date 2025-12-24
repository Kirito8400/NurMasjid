
import React, { useState } from 'react';
import { MOCK_DONATIONS } from '../constants';
import { Search, Plus, Filter, Download, Receipt, Heart, CreditCard, Banknote } from 'lucide-react';

const Donations = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 pb-20 lg:pb-0 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search donors..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={20} />
          </button>
          <button className="flex items-center space-x-2 px-6 py-2.5 bg-emerald-700 text-white rounded-xl shadow-lg hover:bg-emerald-800 transition-all">
            <Plus size={18} />
            <span className="font-semibold">Add Donation</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Zakat Received</span>
            <Heart size={20} className="text-emerald-400" />
          </div>
          <p className="text-3xl font-bold text-emerald-900">$12,450</p>
          <p className="text-xs text-emerald-600 mt-1">+12% from last month</p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">Sadaqah Received</span>
            <Heart size={20} className="text-amber-400" />
          </div>
          <p className="text-3xl font-bold text-amber-900">$8,210</p>
          <p className="text-xs text-amber-600 mt-1">+5% from last month</p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Construction Fund</span>
            <Banknote size={20} className="text-slate-400" />
          </div>
          <p className="text-3xl font-bold text-slate-900">$45,000</p>
          <p className="text-xs text-slate-600 mt-1">Goal: $100,000</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Donation History</h3>
          <button className="text-emerald-700 text-sm font-semibold hover:underline flex items-center space-x-1">
            <Download size={16} />
            <span>Export PDF</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Donor Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_DONATIONS.map((donation) => (
                <tr key={donation.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-800">{donation.donorName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      donation.category === 'ZAKAT' ? 'bg-emerald-100 text-emerald-700' :
                      donation.category === 'SADAQAH' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {donation.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-slate-800">${donation.amount}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{donation.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1 text-slate-500">
                      {donation.paymentMethod === 'ONLINE' ? <CreditCard size={14} /> : <Banknote size={14} />}
                      <span className="text-xs font-medium">{donation.paymentMethod}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="View Receipt">
                        <Receipt size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Donations;
