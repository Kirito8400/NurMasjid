
import React from 'react';
import { MOCK_SALARIES } from '../constants';
import { Briefcase, CheckCircle2, XCircle, Clock, Calendar, Plus, MoreVertical } from 'lucide-react';

const Salary = () => {
  return (
    <div className="space-y-6 pb-20 lg:pb-0 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Payroll Management</h3>
          <p className="text-sm text-slate-500">Manage monthly salaries for mosque staff</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-2.5 bg-emerald-700 text-white rounded-xl shadow-lg hover:bg-emerald-800 transition-all">
          <Plus size={18} />
          <span className="font-semibold">Add Staff</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_SALARIES.map((salary) => (
          <div key={salary.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-emerald-200 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                <Briefcase size={24} />
              </div>
              <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                salary.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
              }`}>
                {salary.status}
              </span>
            </div>
            
            <h4 className="font-bold text-slate-800 text-lg">{salary.employeeName}</h4>
            <p className="text-sm text-slate-500">{salary.role}</p>
            
            <div className="mt-6 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Monthly Amount</span>
                <span className="font-bold text-slate-800">${salary.amount}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Month</span>
                <span className="flex items-center space-x-1 text-slate-700">
                  <Calendar size={14} />
                  <span>{salary.month.split(' ')[0]}</span>
                </span>
              </div>
              {salary.status === 'PAID' && (
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Paid On</span>
                  <span className="text-slate-700">{salary.paymentDate}</span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-50 flex gap-2">
              {salary.status === 'UNPAID' ? (
                <button className="flex-1 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-emerald-800 transition-all">
                  Pay Now
                </button>
              ) : (
                <button className="flex-1 py-2 bg-slate-50 text-slate-600 text-sm font-semibold rounded-lg border border-slate-100 hover:bg-slate-100 transition-all">
                  View Receipt
                </button>
              )}
              <button className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-slate-100">
                <MoreVertical size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Salary;
