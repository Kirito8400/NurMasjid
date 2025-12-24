
import React, { useState } from 'react';
import { MOCK_MEMBERS } from '../constants';
import { Search, UserPlus, MoreVertical, Phone, MapPin } from 'lucide-react';

const Members = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search members by name or phone..." 
            className="w-full pl-10 pr-4 py-2.5 glass border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center justify-center space-x-2 px-6 py-2.5 bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-700/20 hover:bg-emerald-800 transition-all">
          <UserPlus size={18} />
          <span className="font-semibold">Add New Member</span>
        </button>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_MEMBERS.map((member) => (
          <div key={member.id} className="glass p-6 rounded-2xl shadow-sm group hover:border-emerald-200 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-xl font-bold text-slate-400">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{member.name}</h4>
                  <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${member.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                    {member.status}
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
                <MoreVertical size={18} />
              </button>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center space-x-3 text-sm text-slate-500">
                <Phone size={16} />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-500">
                <MapPin size={16} />
                <span className="truncate">{member.address}</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-emerald-50 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-emerald-700 uppercase">Total Contribution</p>
                <p className="text-xl font-bold text-emerald-900">${member.totalContributed.toLocaleString()}</p>
              </div>
              <button className="text-xs font-bold text-emerald-700 hover:underline">
                View History
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Members;
