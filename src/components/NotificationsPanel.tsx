import React from 'react';
import { Bell, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

interface NotificationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsPanel: React.FC<NotificationsPanelProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: '1',
      title: 'High Risk Alert: TechCorp Inc.',
      time: '10 mins ago',
      desc: 'Alex Johnson (#10245) churn risk escalated to 92% following 4 support tickets in 30 days.',
      type: 'high'
    },
    {
      id: '2',
      title: 'Dataset Analysis Complete',
      time: '1 hour ago',
      desc: 'Telecom Customer Churn Q3 dataset parsed: 5,240 records processed.',
      type: 'info'
    },
    {
      id: '3',
      title: 'Outreach Dispatched: Acme Startup',
      time: '3 hours ago',
      desc: '15% Discount on Annual Lock-in email sent to Sarah Chen.',
      type: 'success'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-[#1c1b1b] border-l border-[#2e2e2e] h-full p-6 flex flex-col justify-between shadow-2xl">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#262626] pb-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#4d8eff]" />
              <h2 className="text-lg font-black text-white">System Notifications</h2>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg text-[#8e8d8a] hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n.id} className="p-4 rounded-xl bg-[#222121] border border-[#2d2d2d] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">{n.title}</span>
                  <span className="text-[10px] text-[#8e8d8a]">{n.time}</span>
                </div>
                <p className="text-xs text-[#a3a19e]">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-[#282828] hover:bg-[#333] text-xs font-bold text-white border border-[#383838]"
        >
          Close Notifications
        </button>
      </div>
    </div>
  );
};
