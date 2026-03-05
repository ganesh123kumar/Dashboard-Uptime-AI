const STATS_POOL = [
  { openAlerts: 84,  closingRate: 44.5, oldestUnacknowledged: 128, progress: 65 },
  { openAlerts: 72,  closingRate: 51.2, oldestUnacknowledged: 95,  progress: 72 },
  { openAlerts: 91,  closingRate: 38.7, oldestUnacknowledged: 143, progress: 58 },
  { openAlerts: 65,  closingRate: 58.3, oldestUnacknowledged: 82,  progress: 80 },
  { openAlerts: 108, closingRate: 29.4, oldestUnacknowledged: 167, progress: 45 },
  { openAlerts: 77,  closingRate: 47.8, oldestUnacknowledged: 110, progress: 62 },
  { openAlerts: 53,  closingRate: 63.1, oldestUnacknowledged: 74,  progress: 85 },
  { openAlerts: 96,  closingRate: 35.6, oldestUnacknowledged: 155, progress: 50 },
];

const UNIT_DATA_POOL = [
  [[45,22,18],[38,15,25],[52,30,12],[29,18,35],[61,25,20],[33,40,15]],
  [[42,28,20],[55,18,15],[38,35,22],[65,12,28],[30,42,10],[48,22,30]],
  [[35,40,15],[58,20,25],[44,32,18],[27,15,38],[60,25,12],[36,38,22]],
  [[50,18,28],[42,30,15],[65,22,10],[35,12,40],[48,35,18],[28,42,25]],
  [[38,25,32],[55,15,20],[42,38,15],[60,20,18],[32,45,12],[48,28,22]],
  [[45,30,20],[35,42,15],[58,18,25],[28,35,30],[52,22,18],[40,28,28]],
  [[60,15,22],[38,40,18],[45,25,28],[55,18,20],[30,35,32],[48,22,25]],
  [[42,35,18],[55,22,25],[38,28,32],[65,15,15],[28,40,28],[50,30,18]],
];

const DIST_POOL = [
  { open: 32, inProcess: 23, acknowledged: 20, onWatch: 25 },
  { open: 28, inProcess: 25, acknowledged: 22, onWatch: 25 },
  { open: 35, inProcess: 20, acknowledged: 18, onWatch: 27 },
  { open: 30, inProcess: 22, acknowledged: 25, onWatch: 23 },
  { open: 33, inProcess: 24, acknowledged: 19, onWatch: 24 },
  { open: 27, inProcess: 26, acknowledged: 23, onWatch: 24 },
  { open: 34, inProcess: 21, acknowledged: 20, onWatch: 25 },
  { open: 31, inProcess: 23, acknowledged: 22, onWatch: 24 },
];

const TITLES = [
  "Number of Open Alerts",       "Closing Rate Analysis",        "Oldest Unacknowledged Alert",
  "Safety Compliance Report",    "Unit Performance Analysis",    "Maintenance Alert Summary",
  "Production Efficiency Report","Quality Control Dashboard",    "Emergency Response Metrics",
  "Environmental Compliance",    "Asset Utilization Report",     "Risk Assessment Summary",
  "Incident Management Report",  "Downtime Analysis",            "Cost Efficiency Report",
  "Supply Chain Overview",       "HR Safety Training Report",    "Infrastructure Health Check",
  "Process Optimization Report", "Predictive Maintenance Report","Capacity Planning Report",
  "Audit Trail Summary",         "Operational Risk Report",      "Energy Consumption Report",
  "Network Performance Report",  "Security Incident Report",     "Fleet Management Report",
  "Vendor Performance Report",   "Customer Feedback Analysis",   "Revenue Impact Report",
  "Compliance Audit Report",     "Inventory Management Report",  "Workforce Efficiency Report",
  "Equipment Failure Analysis",  "Project Status Report",        "IT Infrastructure Report",
  "Customer Satisfaction Index", "Market Analysis Report",       "Financial Performance Report",
  "Strategic Planning Report",
];

const SUBTITLES = [
  "Last 7 Days","Weekly Summary","Operations Report","Monthly Analysis",
  "Q1 Summary","Last 14 Days","Quarterly Review","Last 30 Days",
  "Annual Report","Regulatory Update",
];

export const createReportData = (index) => ({
  stats: STATS_POOL[index % STATS_POOL.length],
  unitOperations: UNIT_DATA_POOL[index % UNIT_DATA_POOL.length].map((vals, j) => ({
    unit: `Unit ${j + 1}`,
    inProcess: vals[0],
    unacknowledged: vals[1],
    onWatch: vals[2],
  })),
  alertDistribution: DIST_POOL[index % DIST_POOL.length],
});

export const INITIAL_REPORTS = TITLES.map((title, i) => ({
  id: `report-${i + 1}`,
  title,
  subtitle: SUBTITLES[i % SUBTITLES.length],
  ...createReportData(i),
}));
