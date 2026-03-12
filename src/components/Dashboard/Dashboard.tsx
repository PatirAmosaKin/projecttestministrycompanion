import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Clock, Users, BookOpen, Plus, Calendar } from 'lucide-react';

interface DashboardStats {
  monthlyHours: number;
  upcomingReturnVisits: number;
  activeBibleStudies: number;
  todayReminders: Array<{ type: string; name: string; date: string }>;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    monthlyHours: 0,
    upcomingReturnVisits: 0,
    activeBibleStudies: 0,
    todayReminders: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      const today = now.toISOString().split('T')[0];
      const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      const [logsResult, returnVisitsResult, bibleStudiesResult, upcomingReturnVisits, upcomingStudies] = await Promise.all([
        supabase
          .from('ministry_logs')
          .select('hours, minutes')
          .eq('user_id', user!.id)
          .gte('date', firstDayOfMonth.toISOString().split('T')[0])
          .lte('date', lastDayOfMonth.toISOString().split('T')[0]),

        supabase
          .from('return_visits')
          .select('id')
          .eq('user_id', user!.id),

        supabase
          .from('bible_studies')
          .select('id')
          .eq('user_id', user!.id),

        supabase
          .from('return_visits')
          .select('name, next_visit_date')
          .eq('user_id', user!.id)
          .gte('next_visit_date', today)
          .lte('next_visit_date', nextWeek)
          .order('next_visit_date'),

        supabase
          .from('bible_studies')
          .select('student_name, next_study_date')
          .eq('user_id', user!.id)
          .gte('next_study_date', today)
          .lte('next_study_date', nextWeek)
          .order('next_study_date')
      ]);

      const totalMinutes = (logsResult.data || []).reduce((acc, log) => {
        return acc + (log.hours * 60) + log.minutes;
      }, 0);
      const monthlyHours = Math.floor(totalMinutes / 60) + (totalMinutes % 60) / 60;

      const reminders: Array<{ type: string; name: string; date: string }> = [];

      (upcomingReturnVisits.data || []).forEach(visit => {
        reminders.push({
          type: 'Return Visit',
          name: visit.name,
          date: visit.next_visit_date
        });
      });

      (upcomingStudies.data || []).forEach(study => {
        reminders.push({
          type: 'Bible Study',
          name: study.student_name,
          date: study.next_study_date
        });
      });

      reminders.sort((a, b) => a.date.localeCompare(b.date));

      setStats({
        monthlyHours: Math.round(monthlyHours * 10) / 10,
        upcomingReturnVisits: returnVisitsResult.data?.length || 0,
        activeBibleStudies: bibleStudiesResult.data?.length || 0,
        todayReminders: reminders,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 text-lg">Welcome back! Here's your ministry overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-3xl font-bold text-gray-900">{stats.monthlyHours}</p>
              <p className="text-sm text-gray-500">hours</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Return Visits</p>
              <p className="text-3xl font-bold text-gray-900">{stats.upcomingReturnVisits}</p>
              <p className="text-sm text-gray-500">total</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Bible Studies</p>
              <p className="text-3xl font-bold text-gray-900">{stats.activeBibleStudies}</p>
              <p className="text-sm text-gray-500">active</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-bold text-gray-900">Upcoming This Week</h2>
        </div>
        {stats.todayReminders.length > 0 ? (
          <div className="space-y-3">
            {stats.todayReminders.map((reminder, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900 text-lg">{reminder.name}</p>
                  <p className="text-sm text-gray-600">{reminder.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-blue-600">{formatDate(reminder.date)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No upcoming activities this week</p>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/ministry-time"
            className="flex items-center gap-3 p-6 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-6 h-6" />
            <span className="font-semibold text-lg">Log Time</span>
          </Link>

          <Link
            to="/return-visits"
            className="flex items-center gap-3 p-6 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
          >
            <Plus className="w-6 h-6" />
            <span className="font-semibold text-lg">Add Return Visit</span>
          </Link>

          <Link
            to="/bible-studies"
            className="flex items-center gap-3 p-6 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-colors"
          >
            <Plus className="w-6 h-6" />
            <span className="font-semibold text-lg">Add Bible Study</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
