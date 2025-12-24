
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Members from './components/Members';
import Finance from './components/Finance';
import { HeartHandshake, Briefcase, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'members':
        return <Members />;
      case 'finance':
        return <Finance />;
      case 'donations':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2">
              <HeartHandshake size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Donations Module</h2>
            <p className="text-slate-500 max-w-sm">Manage Zakat, Sadaqah, and General donations. This module is under active refinement for a better user experience.</p>
            <button className="px-8 py-3 bg-emerald-700 text-white rounded-xl shadow-lg font-semibold hover:bg-emerald-800 transition-all">
              Initialize Fundraiser
            </button>
          </div>
        );
      case 'salary':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-2">
              <Briefcase size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Salary Management</h2>
            <p className="text-slate-500 max-w-sm">Track salaries for Imams, Muezzins, and Staff members with automated reminders and receipt generation.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-4xl mx-auto space-y-8 pb-20 lg:pb-0">
             <div className="glass p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
                  <Settings size={22} className="text-slate-400" />
                  <span>General Settings</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-500 ml-1">Masjid Name</label>
                    <input type="text" defaultValue="Grand Masjid Al-Noor" className="w-full px-4 py-2.5 glass border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-500 ml-1">Contact Email</label>
                    <input type="email" defaultValue="admin@alnoormasjid.org" className="w-full px-4 py-2.5 glass border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-500 ml-1">Address</label>
                    <input type="text" defaultValue="123 Faith Street, Cityville" className="w-full px-4 py-2.5 glass border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-500 ml-1">Currency</label>
                    <select className="w-full px-4 py-2.5 glass border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>SAR (SR)</option>
                      <option>AED (DH)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
                  <button className="px-10 py-3 bg-emerald-700 text-white rounded-xl shadow-lg font-semibold hover:bg-emerald-800 transition-all">
                    Save Changes
                  </button>
                </div>
             </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
