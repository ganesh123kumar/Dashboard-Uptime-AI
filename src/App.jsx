import { useState } from 'react';
import LeftPanel from './components/LeftPanel/LeftPanel';
import Dashboard from './components/Dashboard/Dashboard';
import AddReportModal from './components/AddReportModal/AddReportModal';
import { INITIAL_REPORTS, createReportData } from './data/mockData';

const STORAGE_KEY = 'dashboard_reports';

function getStoredReports() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return INITIAL_REPORTS;
}

function App() {
  const [reports, setReports] = useState(getStoredReports);
  const [selectedReport, setSelectedReport] = useState(() => getStoredReports()[0] || null);
  const [showModal, setShowModal] = useState(false);

  const handleAddReport = ({ title, subtitle }) => {
    const newReport = {
      id: `report-${Date.now()}`,
      title,
      subtitle,
      ...createReportData(reports.length),
    };
    const updated = [...reports, newReport];
    setReports(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSelectedReport(newReport);
    setShowModal(false);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <LeftPanel
        reports={reports}
        selectedReport={selectedReport}
        onSelect={setSelectedReport}
        onAdd={() => setShowModal(true)}
      />
      <Dashboard report={selectedReport} />
      {showModal && (
        <AddReportModal
          onClose={() => setShowModal(false)}
          onSubmit={handleAddReport}
        />
      )}
    </div>
  );
}

export default App;
