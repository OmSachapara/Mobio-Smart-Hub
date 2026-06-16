import React from 'react';
import { Bell, Mail, Smartphone, Megaphone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NotificationsModule = ({ onUpdatePreferences }) => {
  const { user } = useAuth();
  const STORAGE_KEY = `profile_notifications_${user?._id}`;

  const [prefs, setPrefs] = React.useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      order_updates: { email: true, sms: true },
      promotions: { email: false, sms: false },
      security_alerts: { email: true, sms: true },
      newsletter: { email: false, sms: false }
    };
  });

  const categories = [
    {
      id: 'order_updates',
      title: 'Order Tracking & Updates',
      description: 'Receive real-time notifications for order confirmation, shipping, and delivery.',
      icon: <Bell size={20} />,
    },
    {
      id: 'promotions',
      title: 'Promotions & Offers',
      description: 'Get notified about sales, exclusive deals, and upcoming product launches.',
      icon: <Megaphone size={20} />,
    },
    {
      id: 'security_alerts',
      title: 'Security & Account Alerts',
      description: 'Important alerts about password changes and unrecognized login attempts.',
      icon: <ShieldCheck size={20} />,
      locked: true,
    },
    {
      id: 'newsletter',
      title: 'Weekly Newsletter',
      description: 'The latest tech news and blog posts from the MOBIO SMART HUB community.',
      icon: <Mail size={20} />,
    }
  ];

  const handleToggle = (catId, type) => {
    const newPrefs = {
      ...prefs,
      [catId]: { ...prefs[catId], [type]: !prefs[catId][type] }
    };
    setPrefs(newPrefs);
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    alert('Subscription matrix updated successfully!');
  };

  return (
    <div className="notifications-module">
      {/* Global Preference Banner */}
      <div className="global-pref-banner mb-8">
        <div className="mute-action">
          <h4>Global Focus Mode</h4>
          <p>Mute all non-essential marketing communications for 30 days.</p>
        </div>
        <button className="btn-mute-all" onClick={() => alert('Focus Mode Activated for this account')}>
          Pause Marketing
        </button>
      </div>

      <div className="notifications-list flex flex-col gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="preference-card-premium">
            <div className="pref-info-box">
              <div className="pref-icon-v2">
                {cat.icon}
              </div>
              <div className="pref-text">
                <div className="flex items-center">
                  <h4>{cat.title}</h4>
                  {cat.locked && <span className="mandatory-badge">Mandatory</span>}
                </div>
                <p>{cat.description}</p>
              </div>
            </div>
            
            <div className="channel-matrix">
              <div className="channel-option">
                <span className="channel-label-mini">Email</span>
                <label className="signature-switch">
                  <input 
                    type="checkbox" 
                    checked={prefs[cat.id]?.email || false} 
                    onChange={() => !cat.locked && handleToggle(cat.id, 'email')}
                    disabled={cat.locked}
                  />
                  <span className="srv-slider"></span>
                </label>
              </div>
              
              <div className="channel-option">
                <span className="channel-label-mini">SMS</span>
                <label className="signature-switch">
                  <input 
                    type="checkbox" 
                    checked={prefs[cat.id]?.sms || false} 
                    onChange={() => !cat.locked && handleToggle(cat.id, 'sms')}
                    disabled={cat.locked}
                  />
                  <span className="srv-slider"></span>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="notification-actions mt-12 flex justify-end">
        <button className="btn btn-primary px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition-transform" onClick={handleSave}>
          Save Subscription Matrix
        </button>
      </div>
    </div>
  );
};

export default NotificationsModule;
