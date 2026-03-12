import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { FileText, Copy, Check } from 'lucide-react';

interface MonthlyStats {
  hours: number;
  minutes: number;
  returnVisits: number;
  bibleStudies: number;
}

export default function MonthlyReport() {
  const { user } = useAuth();
  const [stats, setStats] = useState<MonthlyStats>({
    hours: 0,
    minutes: 0,
    returnVisits: 0,
    bibleStudies: 0,
  });
  const [selectedMonth, setSelectedMonth] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    setSelectedMonth(currentMonth);
  }, []);

  useEffect(() => {
    if (user && selectedMonth) {
      loadMonthlyStats();
    }
  }, [user, selectedMonth]);

  const loadMonthlyStats = async () => {
    try {
      setLoading(true);
      const [year, month] = selectedMonth.split('-');
      const firstDayOfMonth = new Date(parseInt(year), parseInt(month) - 1, 1);
      const lastDayOfMonth = new Date(parseInt(year), parseInt(month), 0);

      const firstDayStr = firstDayOfMonth.toISOString().split('T')[0];
      const lastDayStr = lastDayOfMonth.toISOString().split('T')[0];

      const [logsResult, returnVisitsResult, bibleStudiesResult] = await Promise.all([
        supabase
          .from('ministry_logs')
          .select('hours, minutes')
          .eq('user_id', user!.id)
          .gte('date', firstDayStr)
          .lte('date', lastDayStr),

        supabase
          .from('return_visits')
          .select('id')
          .eq('user_id', user!.id)
          .gte('created_at', firstDayOfMonth.toISOString())
          .lte('created_at', new Date(lastDayOfMonth.getTime() + 24 * 60 * 60 * 1000).toISOString()),

        supabase
          .from('bible_studies')
          .select('id')
          .eq('user_id', user!.id)
      ]);

      const totalMinutes = (logsResult.data || []).reduce((acc, log) => {
        return acc + (log.hours * 60) + log.minutes;
      }, 0);

      setStats({
        hours: Math.floor(totalMinutes / 60),
        minutes: totalMinutes % 60,
        returnVisits: returnVisitsResult.data?.length || 0,
        bibleStudies: bibleStudiesResult.data?.length || 0,
      });
    } catch (error) {
      console.error('Error loading monthly stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateReportText = () => {
    const [year, month] = selectedMonth.split('-');
    const monthName = new Date(parseInt(year), parseInt(month) - 1, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    const totalHours = stats.hours + (stats.minutes / 60);
    const formattedHours = Math.round(totalHours * 10) / 10;

    return `Ministry Report - ${monthName}

Hours: ${formattedHours}
Return Visits: ${stats.returnVisits}
Bible Studies: ${stats.bibleStudies}`;
  };

  const handleCopyReport = () => {
    navigator.clipboard.writeText(generateReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMonthOptions = () => {
    const options = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      options.push({ value, label });
    }
    return options;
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Monthly Report</h1>
        <p className="text-gray-600 text-lg">View and share your ministry report</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Select Month</label>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="w-full max-w-xs px-4 py-3 border border-gray-300 rounded-lg text-lg"
        >
          {getMonthOptions().map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ministry Report</h2>
            <p className="text-gray-600">
              {getMonthOptions().find((opt) => opt.value === selectedMonth)?.label}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-1">Total Hours</p>
            <p className="text-4xl font-bold text-blue-600">
              {stats.hours}
              <span className="text-2xl">h </span>
              {stats.minutes}
              <span className="text-2xl">m</span>
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-1">Return Visits</p>
            <p className="text-4xl font-bold text-green-600">{stats.returnVisits}</p>
          </div>

          <div className="bg-amber-50 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-1">Bible Studies</p>
            <p className="text-4xl font-bold text-amber-600">{stats.bibleStudies}</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Report Text</h3>
          <pre className="text-gray-900 whitespace-pre-wrap font-mono text-sm">
            {generateReportText()}
          </pre>
        </div>

        <button
          onClick={handleCopyReport}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              Copy Report
            </>
          )}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2 text-lg">How to Submit Your Report</h3>
        <ol className="list-decimal list-inside space-y-2 text-blue-800">
          <li>Copy your report using the button above</li>
          <li>Contact your group overseer or use your congregation's reporting method</li>
          <li>Submit your report before the deadline</li>
        </ol>
      </div>
    </div>
  );
}
