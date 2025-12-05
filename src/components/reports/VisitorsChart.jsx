import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export default function VisitorsChart({ data, period }) {
  // Titre dynamique
  const getTitle = () => {
    const titles = {
      week: 'Visiteurs (7 derniers jours)',
      month: 'Visiteurs (4 dernières semaines)',
      quarter: 'Visiteurs (3 derniers mois)',
      year: 'Visiteurs (12 derniers mois)'
    };
    return titles[period] || 'Visiteurs';
  };

  // Tooltip personnalisé
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #E5E7EB',
          borderRadius: '8px',
          padding: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }}>
          <p style={{ 
            fontWeight: 600, 
            marginBottom: '4px',
            color: '#111827'
          }}>
            {label}
          </p>
          <p style={{ 
            color: '#FF8C42',
            fontWeight: 600,
            fontSize: '1.125rem'
          }}>
            {payload[0].value} visiteurs
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card" style={{ padding: 'var(--spacing-lg)' }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--spacing-lg)' }}>
        {getTitle()}
      </h3>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF8C42" stopOpacity={1}/>
              <stop offset="100%" stopColor="#FFB574" stopOpacity={1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="day" 
            stroke="#6B7280"
            style={{ fontSize: '0.875rem' }}
          />
          <YAxis 
            stroke="#6B7280"
            style={{ fontSize: '0.875rem' }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 140, 66, 0.1)' }} />
          <Bar 
            dataKey="value" 
            fill="url(#colorBar)"
            radius={[8, 8, 0, 0]}
            animationDuration={800}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
