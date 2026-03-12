import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { BookOpen, Plus, Trash2, CreditCard as Edit2, X, Calendar } from 'lucide-react';

interface BibleStudy {
  id: string;
  student_name: string;
  publication: string;
  current_lesson: string;
  notes: string;
  next_study_date: string | null;
}

const publications = [
  'Enjoy Life Forever!',
  'What Can the Bible Teach Us?',
  'Bible Study Course',
  'Other',
];

export default function BibleStudies() {
  const { user } = useAuth();
  const [studies, setStudies] = useState<BibleStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingStudy, setEditingStudy] = useState<BibleStudy | null>(null);

  const [formData, setFormData] = useState({
    student_name: '',
    publication: publications[0],
    current_lesson: '',
    notes: '',
    next_study_date: '',
  });

  useEffect(() => {
    if (user) {
      loadStudies();
    }
  }, [user]);

  const loadStudies = async () => {
    try {
      const { data, error } = await supabase
        .from('bible_studies')
        .select('*')
        .eq('user_id', user!.id)
        .order('next_study_date', { ascending: true });

      if (error) throw error;
      setStudies(data || []);
    } catch (error) {
      console.error('Error loading studies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingStudy) {
        const { error } = await supabase
          .from('bible_studies')
          .update({
            student_name: formData.student_name,
            publication: formData.publication,
            current_lesson: formData.current_lesson,
            notes: formData.notes,
            next_study_date: formData.next_study_date || null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingStudy.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('bible_studies')
          .insert([{
            user_id: user!.id,
            student_name: formData.student_name,
            publication: formData.publication,
            current_lesson: formData.current_lesson,
            notes: formData.notes,
            next_study_date: formData.next_study_date || null,
          }]);

        if (error) throw error;
      }

      setFormData({
        student_name: '',
        publication: publications[0],
        current_lesson: '',
        notes: '',
        next_study_date: '',
      });
      setShowForm(false);
      setEditingStudy(null);
      loadStudies();
    } catch (error) {
      console.error('Error saving study:', error);
    }
  };

  const handleEdit = (study: BibleStudy) => {
    setEditingStudy(study);
    setFormData({
      student_name: study.student_name,
      publication: study.publication,
      current_lesson: study.current_lesson,
      notes: study.notes,
      next_study_date: study.next_study_date || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this Bible study?')) return;

    try {
      const { error } = await supabase
        .from('bible_studies')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadStudies();
    } catch (error) {
      console.error('Error deleting study:', error);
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bible Studies</h1>
          <p className="text-gray-600 text-lg">Track your Bible studies</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingStudy(null);
            setFormData({
              student_name: '',
              publication: publications[0],
              current_lesson: '',
              notes: '',
              next_study_date: '',
            });
          }}
          className="flex items-center gap-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Study
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-amber-100 rounded-lg flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-amber-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Active Bible Studies</p>
            <p className="text-4xl font-bold text-gray-900">{studies.length}</p>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingStudy ? 'Edit Bible Study' : 'Add Bible Study'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingStudy(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student Name
                </label>
                <input
                  type="text"
                  value={formData.student_name}
                  onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Publication
                </label>
                <select
                  value={formData.publication}
                  onChange={(e) => setFormData({ ...formData, publication: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  required
                >
                  {publications.map((pub) => (
                    <option key={pub} value={pub}>
                      {pub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Lesson
                </label>
                <input
                  type="text"
                  value={formData.current_lesson}
                  onChange={(e) => setFormData({ ...formData, current_lesson: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                  placeholder="e.g., Lesson 5"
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
                  Next Study Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.next_study_date}
                  onChange={(e) => setFormData({ ...formData, next_study_date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors"
              >
                {editingStudy ? 'Update Study' : 'Save Study'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">All Bible Studies</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {studies.length > 0 ? (
            studies.map((study) => (
              <div key={study.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{study.student_name}</h3>
                      {isUpcoming(study.next_study_date) && (
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                          Upcoming
                        </span>
                      )}
                    </div>
                    <p className="text-gray-700 mb-1">
                      <span className="font-medium">Publication:</span> {study.publication}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Current Lesson:</span> {study.current_lesson}
                    </p>
                    {study.notes && (
                      <p className="text-gray-600 mb-2">{study.notes}</p>
                    )}
                    {study.next_study_date && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Next study: {formatDate(study.next_study_date)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(study)}
                      className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(study.id)}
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
              No Bible studies yet. Start tracking your Bible students!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
