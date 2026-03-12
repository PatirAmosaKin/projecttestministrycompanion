import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Bell, Check, X } from 'lucide-react';

export default function Reminders() {
  const { user } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      const enabled = localStorage.getItem('notifications-enabled') === 'true';
      setNotificationsEnabled(enabled);

      if (enabled && Notification.permission === 'granted') {
        startDailyCheck();
      }
    }
  }, []);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support notifications');
      return;
    }

    try {
      const result = await Notification.requestPermission();
      setPermission(result);

      if (result === 'granted') {
        setNotificationsEnabled(true);
        localStorage.setItem('notifications-enabled', 'true');
        startDailyCheck();
        new Notification('Ministry Companion', {
          body: 'Notifications enabled! You will receive reminders for your return visits and Bible studies.',
          icon: '/vite.svg',
        });
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const disableNotifications = () => {
    setNotificationsEnabled(false);
    localStorage.setItem('notifications-enabled', 'false');
  };

  const startDailyCheck = () => {
    checkUpcomingActivities();

    setInterval(() => {
      checkUpcomingActivities();
    }, 24 * 60 * 60 * 1000);
  };

  const checkUpcomingActivities = async () => {
    if (!user || Notification.permission !== 'granted') return;

    try {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const todayStr = today.toISOString().split('T')[0];
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const [returnVisitsToday, returnVisitsTomorrow, studiesToday, studiesTomorrow] = await Promise.all([
        supabase
          .from('return_visits')
          .select('name')
          .eq('user_id', user.id)
          .eq('next_visit_date', todayStr),

        supabase
          .from('return_visits')
          .select('name')
          .eq('user_id', user.id)
          .eq('next_visit_date', tomorrowStr),

        supabase
          .from('bible_studies')
          .select('student_name')
          .eq('user_id', user.id)
          .eq('next_study_date', todayStr),

        supabase
          .from('bible_studies')
          .select('student_name')
          .eq('user_id', user.id)
          .eq('next_study_date', tomorrowStr),
      ]);

      if (returnVisitsToday.data && returnVisitsToday.data.length > 0) {
        new Notification('Return Visit Today', {
          body: `You have ${returnVisitsToday.data.length} return visit(s) scheduled for today.`,
          icon: '/vite.svg',
        });
      }

      if (returnVisitsTomorrow.data && returnVisitsTomorrow.data.length > 0) {
        new Notification('Return Visit Tomorrow', {
          body: `You have ${returnVisitsTomorrow.data.length} return visit(s) scheduled for tomorrow.`,
          icon: '/vite.svg',
        });
      }

      if (studiesToday.data && studiesToday.data.length > 0) {
        new Notification('Bible Study Today', {
          body: `You have ${studiesToday.data.length} Bible study/studies scheduled for today.`,
          icon: '/vite.svg',
        });
      }

      if (studiesTomorrow.data && studiesTomorrow.data.length > 0) {
        new Notification('Bible Study Tomorrow', {
          body: `You have ${studiesTomorrow.data.length} Bible study/studies scheduled for tomorrow.`,
          icon: '/vite.svg',
        });
      }
    } catch (error) {
      console.error('Error checking activities:', error);
    }
  };

  const sendTestNotification = () => {
    if (Notification.permission === 'granted') {
      new Notification('Test Notification', {
        body: 'This is a test notification from Ministry Companion!',
        icon: '/vite.svg',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reminders</h1>
        <p className="text-gray-600 text-lg">Manage your notification preferences</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
            <Bell className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Browser Notifications</h2>
            <p className="text-gray-600">Get reminders for your ministry activities</p>
          </div>
        </div>

        <div className="space-y-6">
          {permission === 'denied' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-start gap-3">
                <X className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-2 text-lg">
                    Notifications Blocked
                  </h3>
                  <p className="text-red-800 mb-3">
                    You have blocked notifications for this site. To enable them:
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-red-800 text-sm">
                    <li>Click the lock icon in your browser's address bar</li>
                    <li>Find the Notifications setting</li>
                    <li>Change it to "Allow"</li>
                    <li>Refresh this page</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {permission === 'granted' && notificationsEnabled && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-green-900 mb-2 text-lg">
                    Notifications Enabled
                  </h3>
                  <p className="text-green-800 mb-4">
                    You will receive reminders for upcoming return visits and Bible studies.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={sendTestNotification}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Send Test Notification
                    </button>
                    <button
                      onClick={disableNotifications}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Disable Notifications
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {permission === 'default' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-2 text-lg">
                Enable Notifications
              </h3>
              <p className="text-blue-800 mb-4">
                Allow notifications to receive reminders for your return visits and Bible studies.
              </p>
              <button
                onClick={requestNotificationPermission}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
              >
                Enable Notifications
              </button>
            </div>
          )}

          {permission === 'granted' && !notificationsEnabled && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                Notifications Disabled
              </h3>
              <p className="text-gray-700 mb-4">
                Click below to re-enable notifications.
              </p>
              <button
                onClick={requestNotificationPermission}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
              >
                Enable Notifications
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4 text-lg">What You'll Be Reminded About</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
            <div>
              <p className="font-medium text-gray-900">Return Visits</p>
              <p className="text-sm text-gray-600">
                Get notified when you have return visits scheduled for today or tomorrow
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
            <div>
              <p className="font-medium text-gray-900">Bible Studies</p>
              <p className="text-sm text-gray-600">
                Get notified when you have Bible studies scheduled for today or tomorrow
              </p>
            </div>
          </div>
        </div>
      </div>

      {!('Notification' in window) && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-yellow-900 mb-2 text-lg">
            Notifications Not Supported
          </h3>
          <p className="text-yellow-800">
            Your browser does not support notifications. Please use a modern browser like Chrome,
            Firefox, or Safari to enable this feature.
          </p>
        </div>
      )}
    </div>
  );
}
