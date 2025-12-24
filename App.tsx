
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Members from './components/Members';
import Finance from './components/Finance';
import Donations from './components/Donations';
import Salary from './components/Salary';
import Auth from './components/Auth';
import { Settings as SettingsIcon } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Check storage for pseudo-session
  useEffect(() => {
    const auth = localStorage.getItem('nurmasjid_auth');
    if (auth === 'true') setIsAuthenticated(true);
  }, []);

  const handleLogin = () => {
    localStorage.setItem('nurmasjid_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('nurmasjid_auth');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'members':
        return <Members />;
      case 'finance':
        return <Finance />;
      case 'donations':
        return <Donations />;
      case 'salary':
        return <Salary />;
      case 'settings':
        return (
          <div className="max-w-4xl mx-auto space-y-8 pb-20 lg:pb-0 animate-in fade-in duration-500">
             <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500">
                    <SettingsIcon size={20} />
                  </div>
                  <span>Masjid Profile Settings</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-600 ml-1">Masjid Name</label>
                    <input type="text" defaultValue="Grand Masjid Al-Noor" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-600 ml-1">Official Email</label>
                    <input type="email" defaultValue="contact@alnoormasjid.org" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-600 ml-1">Phone Number</label>
                    <input type="text" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-600 ml-1">Preferred Currency</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all appearance-none cursor-pointer">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>SAR (SR)</option>
                      <option>PKR (Rs)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-3">
                    <label className="text-sm font-semibold text-slate-600 ml-1">Physical Address</label>
                    <textarea rows={3} defaultValue="123 Faith Avenue, Islamic District, City 90210" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"></textarea>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-100 flex justify-end space-x-4">
                  <button className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all">
                    Reset Changes
                  </button>
                  <button className="px-10 py-3 bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-700/20 font-bold hover:bg-emerald-800 transition-all">
                    Update Profile
                  </button>
                </div>
             </div>

             <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Notification Preferences</h3>
                <p className="text-sm text-slate-500 mb-8">Control what updates you receive via email and dashboard</p>
                
                <div className="space-y-6">
                  {[
                    { title: 'New Donation Alerts', desc: 'Get notified as soon as a donation is recorded' },
                    { title: 'Monthly Salary Reminders', desc: 'Alerts for upcoming and pending staff salaries' },
                    { title: 'Weekly Financial Summaries', desc: 'Receive a report every Friday of mosque income/expenses' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-800">{item.title}</p>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                      <div className="w-12 h-6 bg-emerald-100 rounded-full relative cursor-pointer border-2 border-emerald-700 transition-all">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-emerald-700 rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout}>
      {renderContent()}
    </Layout>
  );
};

export default App;
