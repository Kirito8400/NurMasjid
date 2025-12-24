
import React, { useState } from 'react';
import { NAVIGATION, COLORS } from '../constants';
// Added LogOut to the imports from lucide-react
import { Menu, X, Bell, User as UserIcon, LogOut } from 'lucide-react';

interface LayoutProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 glass lg:static lg:block transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white shadow-lg shadow-emerald-700/20">
              <span className="font-bold text-xl">N</span>
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">NurMasjid</h1>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1">
            {NAVIGATION.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${activeTab === item.id 
                    ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100' 
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'}
                `}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-y-auto scrollbar-hide">
        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 glass">
          <div className="flex items-center space-x-4">
            <button 
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h2 className="text-lg font-semibold text-slate-800">
              {NAVIGATION.find(n => n.id === activeTab)?.name}
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center space-x-3 px-2 py-1 hover:bg-slate-100 rounded-full cursor-pointer transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                <UserIcon size={18} />
              </div>
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">Admin User</span>
            </div>
          </div>
        </header>

        <div className="p-6">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 glass h-16 flex items-center justify-around px-4 border-t border-slate-200 z-40">
        {NAVIGATION.slice(0, 4).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center space-y-1 ${activeTab === item.id ? 'text-emerald-700' : 'text-slate-400'}`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
