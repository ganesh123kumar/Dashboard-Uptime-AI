import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend, ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const BAR_COLORS   = { inProcess: '#4361ee', unacknowledged: '#f8961e', onWatch: '#43aa8b' };
const DONUT_COLORS = ['#ef4444', '#4361ee', '#8b5cf6', '#43aa8b'];

function StatBadge({ value, label, color }) {
  return (
    <div className="stat-badge">
      <span className="stat-badge__val" style={{ color }}>{value}</span>
      <span className="stat-badge__lbl">{label}</span>
    </div>
  );
}

function KpiCard({ label, value, color }) {
  return (
    <div className="kpi">
      <span className="kpi__label">{label}</span>
      <span className="kpi__value" style={{ color }}>{value}</span>
    </div>
  );
}

function Dashboard({ report }) {
  if (!report) {
    return (
      <main className="db db--empty">
        <p>Select a report from the left panel to view the dashboard</p>
      </main>
    );
  }

  const { stats, unitOperations, alertDistribution } = report;

  const barData = {
    labels: unitOperations.map(u => u.unit),
    datasets: [
      { label: 'In Process',      data: unitOperations.map(u => u.inProcess),      backgroundColor: BAR_COLORS.inProcess,      borderRadius: 3, barThickness: 10 },
      { label: 'Unacknowledged',  data: unitOperations.map(u => u.unacknowledged), backgroundColor: BAR_COLORS.unacknowledged, borderRadius: 3, barThickness: 10 },
      { label: 'On Watch',        data: unitOperations.map(u => u.onWatch),        backgroundColor: BAR_COLORS.onWatch,        borderRadius: 3, barThickness: 10 },
    ],
  };

  const barOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
    scales: {
      x: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 11 } } },
      y: { grid: { display: false }, ticks: { font: { size: 12 }, color: '#374151' } },
    },
  };

  const donutData = {
    labels: ['Open', 'In Process', 'Acknowledged', 'On Watch'],
    datasets: [{
      data: [alertDistribution.open, alertDistribution.inProcess, alertDistribution.acknowledged, alertDistribution.onWatch],
      backgroundColor: DONUT_COLORS,
      borderWidth: 2,
      borderColor: '#fff',
      hoverOffset: 6,
    }],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` } },
    },
  };

  const donutLegend = [
    { label: 'Open',         pct: alertDistribution.open,         color: DONUT_COLORS[0] },
    { label: 'In Process',   pct: alertDistribution.inProcess,    color: DONUT_COLORS[1] },
    { label: 'Acknowledged', pct: alertDistribution.acknowledged, color: DONUT_COLORS[2] },
    { label: 'On Watch',     pct: alertDistribution.onWatch,      color: DONUT_COLORS[3] },
  ];

  return (
    <main className="db">
      <div className="db__header">
        <div className="db__title-group">
          <h1 className="db__title">Dashboard</h1>
          <span className="db__subtitle">Take-Home</span>
        </div>
        <div className="db__report-badge">
          <span>{report.title}</span>
          <span className="chip">{report.subtitle}</span>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stats-bar__period">
          <span className="stats-bar__period-lbl">Last 7 Days</span>
          <div className="stats-bar__track">
            <div className="stats-bar__fill" style={{ width: `${stats.progress}%` }} />
          </div>
        </div>
        <StatBadge value={stats.openAlerts}                       label="Open Alerts"                  color="#ef4444" />
        <StatBadge value={`${stats.closingRate}%`}                label="Closing Rate %"               color="#22c55e" />
        <StatBadge value={`${stats.oldestUnacknowledged} Days`}   label="Oldest Unacknowledged Alert"  color="#f97316" />
      </div>

      <div className="kpi-row">
        <KpiCard label="Number of Open Alerts"       value={stats.openAlerts}                        color="#ef4444" />
        <KpiCard label="Closing Rate %"              value={`${stats.closingRate}%`}                  color="#22c55e" />
        <KpiCard label="Oldest Unacknowledged Alert" value={`${stats.oldestUnacknowledged} Days`}     color="#f97316" />
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Best Unit Operations with Latest Number of Alerts</h3>
            <div className="bar-legend">
              {Object.entries(BAR_COLORS).map(([key, color]) => (
                <span key={key} className="legend-item">
                  <span className="dot" style={{ background: color }} />
                  {key === 'inProcess' ? 'In Process' : key === 'unacknowledged' ? 'Unacknowledged' : 'On Watch'}
                </span>
              ))}
            </div>
          </div>
          <div style={{ height: 260 }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        <div className="card">
          <h3 className="card__title">Alert Rates Distribution</h3>
          <div style={{ height: 210, position: 'relative' }}>
            <Doughnut data={donutData} options={donutOptions} />
          </div>
          <div className="donut-legend">
            {donutLegend.map(({ label, pct, color }) => (
              <div key={label} className="donut-legend__row">
                <span className="dot" style={{ background: color }} />
                <span className="donut-legend__lbl">{label}</span>
                <span className="donut-legend__pct">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
