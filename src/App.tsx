import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import SendersReceivers from './pages/SendersReceivers';
import Cities from './pages/Cities';
import GoodsTypes from './pages/GoodsTypes';
import Drivers from './pages/Drivers';
import Vehicles from './pages/Vehicles';
import Tariffs from './pages/Tariffs';
import ShipmentEntry from './pages/ShipmentEntry';
import ShipmentList from './pages/ShipmentList';
import Manifest from './pages/Manifest';
import Delivery from './pages/Delivery';
import Reports from './pages/Reports';
import PrintPreview from './pages/PrintPreview';
import Settings from './pages/Settings';
import FinanceExpenses from './pages/finance/Expenses';
import FinanceSalaries from './pages/finance/Salaries';
import FinanceCashBoxes from './pages/finance/CashBoxes';
import FinanceVouchers from './pages/finance/Vouchers';
import FinanceRecords from './pages/finance/Records';
import DailyJournal from './pages/finance/DailyJournal';
import FinanceEmployees from './pages/finance/Employees';
import FinanceReports from './pages/finance/Reports';
import { ToastProvider } from './components/Toast';
import type { User } from './types';

const getStoredUser = (): User | null => {
  const storedUser = sessionStorage.getItem('user');
  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser) as User;
  } catch {
    sessionStorage.removeItem('user');
    return null;
  }
};

const defaultUser: User = {
  id: 1,
  username: 'demo',
  name: 'مستخدم تجريبي',
  role: 'operator',
  branchId: 1,
  isActive: true,
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStoredUser());

  const user = currentUser || defaultUser;

  const handleLogin = (loggedInUser: User) => {
    sessionStorage.setItem('user', JSON.stringify(loggedInUser));
    setCurrentUser(loggedInUser);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    setCurrentUser(null);
  };

  return (
    <ToastProvider>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />}
        />
        <Route
          path="/*"
          element={
            user ? (
              <Layout user={user} onLogout={handleLogout}>
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/customers" element={<Customers />} />
                  <Route path="/senders-receivers" element={<SendersReceivers />} />
                  <Route path="/cities" element={<Cities />} />
                  <Route path="/goods-types" element={<GoodsTypes />} />
                  <Route path="/drivers" element={<Drivers />} />
                  <Route path="/vehicles" element={<Vehicles />} />
                  <Route path="/shipment-entry" element={<ShipmentEntry />} />
                  <Route path="/shipment-entry/:id" element={<ShipmentEntry />} />
                  <Route path="/shipments" element={<ShipmentList />} />
                  <Route path="/manifest" element={<Manifest />} />
                  <Route path="/delivery" element={<Delivery />} />
                  
                  {/* Finance Routes */}
                  <Route path="/finance/expenses" element={<FinanceExpenses />} />
                  <Route path="/finance/salaries" element={<FinanceSalaries />} />
                  <Route path="/finance/employees" element={<FinanceEmployees />} />
                  <Route path="/finance/cashboxes" element={<FinanceCashBoxes />} />
                  <Route path="/finance/vouchers" element={<FinanceVouchers />} />
                  <Route path="/finance/records" element={<FinanceRecords />} />
                  <Route path="/finance/tariffs" element={<Tariffs />} />
                  <Route path="/finance/daily-journal" element={<DailyJournal />} />
                  <Route path="/finance/reports" element={<FinanceReports />} />
                  
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/print-preview" element={<PrintPreview />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </ToastProvider>
  );
}