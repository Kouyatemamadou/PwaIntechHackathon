import { Download } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export default function RevenueChart({ data, period }) {
  // Formater les valeurs selon la période
  const formatYAxis = (value) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    }
    return `${(value / 1000).toFixed(0)}K`;
  };

  // Titre dynamique selon la période
  const getTitle = () => {
    const titles = {
      week: 'Revenue (7 derniers jours)',
      month: 'Revenue (4 dernières semaines)',
      quarter: 'Revenue (3 derniers mois)',
      year: 'Revenue (12 derniers mois)'
    };
    return titles[period] || 'Revenue';
  };

  // Export du graphique
  const handleExport = () => {
    const csvContent = data.map(d => `${d.month},${d.value}`).join('\n');
    const blob = new Blob([`Période,Revenue\n${csvContent}`], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revenue-${period}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="card" style={{ padding: 'var(--spacing-lg)' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--spacing-lg)'
      }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>
          {getTitle()}
        </h3>
        <button
          onClick={handleExport}
          style={{
            background: 'var(--color-gray-100)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            padding: '0.5rem 1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-gray-200)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--color-gray-100)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="month" 
            stroke="#6B7280"
            style={{ fontSize: '0.875rem' }}
          />
          <YAxis 
            tickFormatter={formatYAxis}
            stroke="#6B7280"
            style={{ fontSize: '0.875rem' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              padding: '8px 12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value) => [formatYAxis(value), 'Revenue']}
            labelStyle={{ fontWeight: 600, marginBottom: '4px' }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#4CAF50"
            strokeWidth={3}
            dot={{ fill: '#4CAF50', strokeWidth: 2, r: 5 }}
            activeDot={{ r: 7, strokeWidth: 2, stroke: '#fff' }}
            fill="url(#colorRevenue)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
