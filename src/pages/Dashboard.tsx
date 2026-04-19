import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockApi } from '../mock/api';

interface DashboardStats {
  todayShipments: number;
  pendingDeliveries: number;
  inTransit: number;
  delivered: number;
  activeVehicles: number;
  totalCustomers: number;
  totalShipments: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await mockApi.dashboard.getStats();
      setStats(data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="text-gray-500">جاري تحميل البيانات...</span>
      </div>
    );
  }

  const quickLinks = [
    { path: '/shipment-entry', label: 'شحنة جديدة', icon: '📦' },
    { path: '/shipments', label: 'الشحنات', icon: '📋' },
    { path: '/manifest', label: 'Manifest', icon: '🚚' },
    { path: '/delivery', label: 'التسليم', icon: '📤' },
    { path: '/receipt-voucher', label: 'سند قبض', icon: '💵' },
    { path: '/customers', label: 'العملاء', icon: '👥' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">لوحة التحكم</h2>
        <button onClick={loadStats} className="toolbar-btn">
          تحديث
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div className="stat-card">
          <div className="stat-value">{stats?.todayShipments || 0}</div>
          <div className="stat-label">شحنات اليوم</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats?.inTransit || 0}</div>
          <div className="stat-label">في الطريق</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats?.pendingDeliveries || 0}</div>
          <div className="stat-label">بانتظار التسليم</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats?.delivered || 0}</div>
          <div className="stat-label">مسلّم</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats?.activeVehicles || 0}</div>
          <div className="stat-label">المركبات النشطة</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats?.totalCustomers || 0}</div>
          <div className="stat-label">إجمالي العملاء</div>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold mb-3">روابط سريعة</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((link) => (
            <Link key={link.path} to={link.path} className="quick-link">
              <div className="text-2xl mb-1">{link.icon}</div>
              <div className="text-sm font-medium">{link.label}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Today's Shipments */}
      <div className="card">
        <div className="card-header">شحنات اليوم</div>
        <div className="overflow-x-auto">
          <table className="data-grid">
            <thead>
              <tr>
                <th>رقم الشحنة</th>
                <th>التاريخ</th>
                <th>المرسل</th>
                <th>المستلم</th>
                <th>الوجهة</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>SHP-2026-00006</td>
                <td>2026-04-10</td>
                <td>شركةolean للتقنيات</td>
                <td>متجر النجاح</td>
                <td>دمشق</td>
                <td><span className="status-badge bg-gray-100 text-gray-800">مسودة</span></td>
              </tr>
              <tr>
                <td>SHP-2026-00007</td>
                <td>2026-04-11</td>
                <td>مؤسسة الاصيل التجارية</td>
                <td>أحمد محمد الحلبي</td>
                <td>دمشق</td>
                <td><span className="status-badge bg-amber-100 text-amber-800">وصل</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Vehicles Status */}
      <div className="card">
        <div className="card-header">حالة المركبات</div>
        <div className="overflow-x-auto">
          <table className="data-grid">
            <thead>
              <tr>
                <th>اللوحة</th>
                <th>النوع</th>
                <th>الموديل</th>
                <th>الطاقة</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>5677-حلب</td>
                <td>شاحنة كبيرة</td>
                <td>مرسيدس 1920</td>
                <td>20,000 كغ</td>
                <td><span className="status-badge bg-green-100 text-green-800">نشط</span></td>
              </tr>
              <tr>
                <td>3421-دمشق</td>
                <td>شاحنة متوسطة</td>
                <td>مان 12 طن</td>
                <td>12,000 كغ</td>
                <td><span className="status-badge bg-green-100 text-green-800">نشط</span></td>
              </tr>
              <tr>
                <td>7755-حماه</td>
                <td>فان</td>
                <td>Nissan Van</td>
                <td>1,500 كغ</td>
                <td><span className="status-badge bg-gray-100 text-gray-800">صيانة</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
