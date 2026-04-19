import { ReactNode, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { mockBranches } from '../mock/api';

interface ModuleItem {
  path?: string;
  label: string;
  icon: string;
  children?: ModuleItem[];
}

const moduleItems: ModuleItem[] = [
  { path: '/dashboard', label: 'الرئيسية', icon: '🏠' },
  { path: '/shipment-entry', label: 'شحن - إدخال', icon: '📦' },
  { path: '/shipments', label: 'شحن - قائمة', icon: '📋' },
  { path: '/manifest', label: 'تحميل الشاحنات', icon: '🚚' },
  { path: '/delivery', label: 'التسليم', icon: '📤' },
  { path: '/customers', label: 'العملاء', icon: '👥' },
  { path: '/senders-receivers', label: 'المرسلين والمستلمين', icon: '📄' },
  { path: '/vehicles', label: 'المركبات والسائقين', icon: '🚛' },
  { 
    label: 'المالية', 
    icon: '💰',
    children: [
      { path: '/finance/expenses', label: 'المصاريف', icon: '💳' },
      { path: '/finance/salaries', label: 'الرواتب والسلف', icon: '👨‍💼' },
      { path: '/finance/employees', label: 'الموظفين', icon: '👥' },
      { path: '/finance/cashboxes', label: 'الصناديق', icon: '💵' },
      { path: '/finance/vouchers', label: 'السندات', icon: '📜' },
      { path: '/finance/records', label: 'السجلات', icon: '📊' },
      { path: '/finance/tariffs', label: 'تعريف الأسعار', icon: '💲' },
      { path: '/finance/daily-journal', label: 'دفتر اليومية', icon: '📓' },
      { path: '/finance/reports', label: 'التقارير المالية', icon: '📈' },
    ]
  },
  { path: '/cities', label: 'البلدان والمدن', icon: '🌍' },
  { path: '/goods-types', label: 'أنواع البضائع', icon: '📦' },
  { path: '/reports', label: 'التقارير', icon: '📊' },
  { path: '/print-preview', label: 'طباعة', icon: '🖨️' },
  { path: '/settings', label: 'الإعدادات', icon: '⚙️' },
];

interface LayoutProps {
  children: ReactNode;
  user: {
    name: string;
    branchId: number;
  };
  onLogout: () => void;
}

export default function Layout({ children, user, onLogout }: LayoutProps) {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set(['المالية']));
  
  const today = new Date().toLocaleDateString('ar-SY', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const branchName = mockBranches.find((branch) => branch.id === user.branchId)?.name ?? 'دمشق';

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev => {
      const newSet = new Set(prev);
      if (newSet.has(label)) {
        newSet.delete(label);
      } else {
        newSet.add(label);
      }
      return newSet;
    });
  };

  const renderModuleItem = (item: ModuleItem, isChild: boolean = false) => {
    if (item.children) {
      const isExpanded = expandedMenus.has(item.label);
      return (
        <div key={item.label}>
          <div 
            onClick={() => toggleMenu(item.label)}
            className={`sidebar-item ${isChild ? 'child' : 'parent'}`}
            style={{ fontWeight: 600 }}
          >
            <span>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            <span style={{ fontSize: '10px' }}>{isExpanded ? '▼' : '▶' }</span>
          </div>
          {isExpanded && (
            <div className="children-container">
              {item.children.map(child => renderModuleItem(child, true))}
            </div>
          )}
        </div>
      );
    }
    
    return (
      <NavLink 
        key={item.path} 
        to={item.path || '#'} 
        className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''} ${isChild ? 'child' : ''}`}
      >
        <span>{item.icon}</span>
        <span>{item.label}</span>
      </NavLink>
    );
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">شحن - نظام إدارة الشحن والمحاسبة</h1>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span>الفرع: {branchName}</span>
          <span style={{ opacity: 0.5 }}>|</span>
          <span>المستخدم: {user.name}</span>
          <span style={{ opacity: 0.5 }}>|</span>
          <span>{today}</span>
          <button 
            onClick={onLogout} 
            className="mr-4 rounded bg-red-600 px-2 py-1 text-sm hover:bg-red-700"
            style={{ marginRight: '16px', padding: '4px 8px', borderRadius: '4px', backgroundColor: '#dc2626', color: 'white', fontSize: '14px', cursor: 'pointer' }}
          >
            تسجيل خروج
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden" style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <nav className="app-sidebar overflow-y-auto" style={{ overflowY: 'auto' }}>
          {moduleItems.map(item => renderModuleItem(item))}
        </nav>

        <main className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div className="content-area" style={{ flex: 1, overflow: 'auto', padding: '16px' }}>{children}</div>

          <footer className="app-footer">
            <div className="flex items-center gap-4">
              <span>الحالة: متصل</span>
              <span style={{ opacity: 0.5 }}>|</span>
              <span>الوضع: مستقل</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Ctrl+N: جديد</span>
              <span>Ctrl+S: حفظ</span>
              <span>Ctrl+P: طباعة</span>
              <span>F5: تحديث</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}