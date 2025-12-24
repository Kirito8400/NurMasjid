
import React from 'react';
import { MOCK_NOTIFICATIONS } from '../constants';
import { X, Bell, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface NotificationsProps {
  isOpen: boolean;
  onClose: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell size={20} className="text-emerald-700" />
            <h3 className="text-lg font-bold text-slate-800">Notifications</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto h-full pb-24">
          {MOCK_NOTIFICATIONS.length > 0 ? (
            <div className="divide-y divide-slate-50">
              {MOCK_NOTIFICATIONS.map((notif) => (
                <div key={notif.id} className={`p-6 hover:bg-slate-50 transition-colors ${!notif.isRead ? 'bg-emerald-50/30' : ''}`}>
                  <div className="flex space-x-4">
                    <div className={`mt-1 p-2 rounded-lg shrink-0 ${
                      notif.type === 'WARNING' ? 'bg-amber-100 text-amber-600' :
                      notif.type === 'SUCCESS' ? 'bg-emerald-100 text-emerald-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {notif.type === 'WARNING' ? <AlertTriangle size={18} /> :
                       notif.type === 'SUCCESS' ? <CheckCircle2 size={18} /> :
                       <Info size={18} />}
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-slate-800 text-sm">{notif.title}</h4>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">{notif.time}</span>
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed">{notif.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center p-8">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-4">
                <Bell size={32} />
              </div>
              <p className="text-slate-400 font-medium">All caught up!</p>
              <p className="text-xs text-slate-300 mt-1">No new notifications.</p>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100">
          <button className="w-full py-3 bg-slate-50 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-100 transition-colors">
            Mark all as read
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
