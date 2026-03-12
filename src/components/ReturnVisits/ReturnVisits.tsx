import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Users, Plus, Trash2, CreditCard as Edit2, X, Calendar } from 'lucide-react';

interface ReturnVisit {
  id: string;
  name: string;
  location: string;
  topic: string;
  notes: string;
  next_visit_date: string | null;
}

export default function ReturnVisits() {
  const { user } = useAuth();
  const [visits, setVisits] = useState<ReturnVisit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingVisit, setEditingVisit] = useState<ReturnVisit | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    topic: '',
    notes: '',
    next_visit_date: '',
  });

  useEffect(() => {
    if (user) {
      loadVisits();
    }
  }, [user]);

  const loadVisits = async () => {
    try {
      const { data, error } = await supabase
        .from('return_visits')
        .select('*')
        .eq('user_id', user!.id)
        .order('next_visit_date', { ascending: true });

      if (error) throw error;
      setVisits(data || []);
    } catch (error) {
      console.error('Error loading visits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingVisit) {
        const { error } = await supabase
          .from('return_visits')
          .update({
            name: formData.name,
            location: formData.location,
            topic: formData.topic,
            notes: formData.notes,
            next_visit_date: formData.next_visit_date || null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingVisit.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('return_visits')
          .insert([{
            user_id: user!.id,
            name: formData.name,
            location: formData.location,
            topic: formData.topic,
            notes: formData.notes,
            next_visit_date: formData.next_visit_date || null,
          }]);

        if (error) throw error;
      }

      setFormData({ name: '', location: '', topic: '', notes: '', next_visit_date: '' });
      setShowForm(false);
      setEditingVisit(null);
      loadVisits();
    } catch (error) {
      console.error('Error saving visit:', error);
    }
  };

  const handleEdit = (visit: ReturnVisit) => {
    setEditingVisit(visit);
    setFormData({
      name: visit.name,
      location: visit.location,
      topic: visit.topic,
      notes: visit.notes,
      next_visit_date: visit.next_visit_date || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this return visit?')) return;

    try {
      const { error } = await supabase
        .from('return_visits')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadVisits();
    } catch (error) {
      console.error('Error deleting visit:', error);
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Not scheduled';
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const isUpcoming = (dateString: string | null) => {
    if (!dateString) return false;
    const date = new Date(dateString + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return date >= today && date <= weekFromNow;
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Return Visits</h1>
          <p className="text-gray-600 text-lg">Track your return visits</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingVisit(null);
            setFormData({ name: '', location: '', topic: '', notes: '', next_visit_date: '' });
          }}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Visit
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center">
            <Users className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Return Visits</p>
            <p className="text-4xl font-bold text-gray-900">{visits.length}</p>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingVisit ? 'Edit Return Visit' : 'Add Return Visit'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingVisit(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location (Optional)
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  placeholder="Address or description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Topic Discussed
                </label>
                <input
                  type="text"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Next Visit Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.next_visit_date}
                  onChange={(e) => setFormData({ ...formData, next_visit_date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
              >
                {editingVisit ? 'Update Visit' : 'Save Visit'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">All Return Visits</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {visits.length > 0 ? (
            visits.map((visit) => (
              <div key={visit.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{visit.name}</h3>
                      {isUpcoming(visit.next_visit_date) && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Upcoming
                        </span>
                      )}
                    </div>
                    {visit.location && (
                      <p className="text-gray-600 mb-2">{visit.location}</p>
                    )}
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Topic:</span> {visit.topic}
                    </p>
                    {visit.notes && (
                      <p className="text-gray-600 mb-2">{visit.notes}</p>
                    )}
                    {visit.next_visit_date && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Next visit: {formatDate(visit.next_visit_date)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(visit)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(visit.id)}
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
              No return visits yet. Start adding people you'd like to visit again!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
