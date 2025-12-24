
import React, { useState } from 'react';
import { Plus, Download, Filter, TrendingUp, TrendingDown, Receipt } from 'lucide-react';

const Finance = () => {
  const [activeTab, setActiveTab] = useState<'INCOME' | 'EXPENSE'>('INCOME');

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex bg-slate-200/50 p-1 rounded-xl w-fit">
          <button 
            onClick={() => setActiveTab('INCOME')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'INCOME' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Income
          </button>
          <button 
            onClick={() => setActiveTab('EXPENSE')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'EXPENSE' ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Expenses
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-2.5 glass text-slate-600 rounded-xl hover:bg-slate-100 transition-colors">
            <Download size={20} />
          </button>
          <button className="p-2.5 glass text-slate-600 rounded-xl hover:bg-slate-100 transition-colors">
            <Filter size={20} />
          </button>
          <button className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-white shadow-lg transition-all ${activeTab === 'INCOME' ? 'bg-emerald-600 shadow-emerald-600/20 hover:bg-emerald-700' : 'bg-rose-600 shadow-rose-600/20 hover:bg-rose-700'}`}>
            <Plus size={20} />
            <span className="font-semibold">Add {activeTab === 'INCOME' ? 'Income' : 'Expense'}</span>
          </button>
        </div>
      </div>

      {/* Finance Table */}
      <div className="glass rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Description</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">Oct 2{i}, 2023</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeTab === 'INCOME' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        {activeTab === 'INCOME' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      </div>
                      <span className="text-sm font-medium text-slate-800">
                        {activeTab === 'INCOME' ? 'Friday Donation Collection' : 'Electricity Bill Payment'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-500 rounded-full">
                      {activeTab === 'INCOME' ? 'General' : 'Utility'}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm font-bold ${activeTab === 'INCOME' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {activeTab === 'INCOME' ? '+' : '-'}${450 + i * 20}
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></div>
                      <span>Completed</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                      <Receipt size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <span>Showing 10 of 42 transactions</span>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 glass rounded hover:bg-white transition-colors">Prev</button>
            <button className="px-3 py-1 glass rounded bg-white shadow-sm font-bold text-emerald-700">1</button>
            <button className="px-3 py-1 glass rounded hover:bg-white transition-colors">2</button>
            <button className="px-3 py-1 glass rounded hover:bg-white transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;
