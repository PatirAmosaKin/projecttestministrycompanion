import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Clock, Plus, Trash2, CreditCard as Edit2, X } from 'lucide-react';

interface MinistryLog {
  id: string;
  date: string;
  hours: number;
  minutes: number;
  notes: string;
}

export default function MinistryTime() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<MinistryLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLog, setEditingLog] = useState<MinistryLog | null>(null);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    hours: 0,
    minutes: 0,
    notes: '',
  });

  useEffect(() => {
    if (user) {
      loadLogs();
    }
  }, [user]);

  const loadLogs = async () => {
    try {
      const { data, error } = await supabase
        .from('ministry_logs')
        .select('*')
        .eq('user_id', user!.id)
        .order('date', { ascending: false });

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error('Error loading logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingLog) {
        const { error } = await supabase
          .from('ministry_logs')
          .update({
            date: formData.date,
            hours: formData.hours,
            minutes: formData.minutes,
            notes: formData.notes,
          })
          .eq('id', editingLog.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('ministry_logs')
          .insert([{
            user_id: user!.id,
            date: formData.date,
            hours: formData.hours,
            minutes: formData.minutes,
            notes: formData.notes,
          }]);

        if (error) throw error;
      }

      setFormData({ date: new Date().toISOString().split('T')[0], hours: 0, minutes: 0, notes: '' });
      setShowForm(false);
      setEditingLog(null);
      loadLogs();
    } catch (error) {
      console.error('Error saving log:', error);
    }
  };

  const handleEdit = (log: MinistryLog) => {
    setEditingLog(log);
    setFormData({
      date: log.date,
      hours: log.hours,
      minutes: log.minutes,
      notes: log.notes,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this entry?')) return;

    try {
      const { error } = await supabase
        .from('ministry_logs')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadLogs();
    } catch (error) {
      console.error('Error deleting log:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const calculateMonthlyTotal = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyLogs = logs.filter(log => {
      const logDate = new Date(log.date + 'T00:00:00');
      return logDate.getMonth() === currentMonth && logDate.getFullYear() === currentYear;
    });

    const totalMinutes = monthlyLogs.reduce((acc, log) => {
      return acc + (log.hours * 60) + log.minutes;
    }, 0);

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return { hours, minutes };
  };

  const monthlyTotal = calculateMonthlyTotal();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ministry Time</h1>
          <p className="text-gray-600 text-lg">Track your ministry hours</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingLog(null);
            setFormData({ date: new Date().toISOString().split('T')[0], hours: 0, minutes: 0, notes: '' });
          }}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Log Time
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">This Month's Total</p>
            <p className="text-4xl font-bold text-gray-900">
              {monthlyTotal.hours}h {monthlyTotal.minutes}m
            </p>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingLog ? 'Edit Entry' : 'Log Ministry Time'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingLog(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hours</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.hours}
                    onChange={(e) => setFormData({ ...formData, hours: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Minutes</label>
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={formData.minutes}
                    onChange={(e) => setFormData({ ...formData, minutes: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
              >
                {editingLog ? 'Update Entry' : 'Save Entry'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Recent Entries</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {logs.length > 0 ? (
            logs.map((log) => (
              <div key={log.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <p className="text-lg font-semibold text-gray-900">{formatDate(log.date)}</p>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {log.hours}h {log.minutes}m
                      </span>
                    </div>
                    {log.notes && (
                      <p className="text-gray-600">{log.notes}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(log)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(log.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-gray-500">
              No entries yet. Start logging your ministry time!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
