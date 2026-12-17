import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatPopup from './components/ChatPopup';
import DashboardPage from './pages/DashboardPage';
import LeavePage from './pages/LeavePage';
import EmployeesPage from './pages/EmployeesPage';
import PoliciesPage from './pages/PoliciesPage';
import styles from './styles/App.module.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className={styles.appContainer}>
        <Sidebar />
        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/leave" element={<LeavePage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/policies" element={<PoliciesPage />} />
          </Routes>
        </main>
        <ChatPopup />
      </div>
    </Router>
  );
}

export default App;
