import { useState, useMemo } from 'react';

interface JournalEntry {
  id: number;
  entryNo: string;
  date: string;
  time: string;
  type: string;
  typeIcon: string;
  reference: string;
  referenceType: string;
  driverName?: string;
  branchName: string;
  customerName?: string;
  shipmentNo?: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
  cashBox: string;
  userName: string;
  notes?: string;
}

const generateMockJournal = (): JournalEntry[] => {
  const entries: JournalEntry[] = [
    { id: 1, entryNo: 'DJ-2026-001', date: '2026-04-19', time: '09:15', type: 'سند قبض', typeIcon: '💵', reference: 'VOU-001', referenceType: 'سند', driverName: 'أحمد محمد', branchName: 'دمشق', customerName: 'شركة التقنيات', shipmentNo: 'SHP-001', description: 'دفعة من شركة التقنيات', debit: 150000, credit: 0, balance: 150000, cashBox: 'صندوق الفرع', userName: 'admin' },
    { id: 2, entryNo: 'DJ-2026-002', date: '2026-04-19', time: '09:30', type: 'مصروف', typeIcon: '💳', reference: 'EXP-001', referenceType: 'مصروف', driverName: 'خالد سعيد', branchName: 'دمشق', customerName: 'محطة الوقود', description: 'وقود الشاحنة', debit: 0, credit: 45000, balance: 105000, cashBox: 'صندوق الفرع', userName: 'admin', notes: 'شاحنة 5677' },
    { id: 3, entryNo: 'DJ-2026-003', date: '2026-04-19', time: '10:00', type: 'شحن', typeIcon: '📦', reference: 'SHP-002', referenceType: 'شحنة', driverName: 'سعيد كامل', branchName: 'دمشق', customerName: 'متجر النجاح', shipmentNo: 'SHP-002', description: 'شحنة جديدة - حلب', debit: 35000, credit: 0, balance: 140000, cashBox: 'صندوق الفرع', userName: 'admin' },
    { id: 4, entryNo: 'DJ-2026-004', date: '2026-04-19', time: '10:30', type: 'راتب', typeIcon: '👨‍💼', reference: 'SAL-001', referenceType: 'راتب', driverName: 'محمد علي', branchName: 'دمشق', description: 'راتب شهر ابريل', debit: 0, credit: 200000, balance: -60000, cashBox: 'صندوق الفرع', userName: 'admin' },
    { id: 5, entryNo: 'DJ-2026-005', date: '2026-04-19', time: '11:00', type: 'سلف', typeIcon: '💰', reference: 'ADV-001', referenceType: 'سلف', driverName: 'عمر楚天', branchName: 'حلب', description: 'سلفة طوارئ', debit: 0, credit: 50000, balance: -110000, cashBox: 'صندوق حلب', userName: 'admin' },
    { id: 6, entryNo: 'DJ-2026-006', date: '2026-04-19', time: '11:30', type: 'شحن', typeIcon: '📦', reference: 'SHP-003', referenceType: 'شحنة', driverName: 'ابراهيم', branchName: 'حلب', customerName: 'شركة البناء', shipmentNo: 'SHP-003', description: 'شحنة أثاث - حمص', debit: 75000, credit: 0, balance: -35000, cashBox: 'صندوق حلب', userName: 'admin' },
    { id: 7, entryNo: 'DJ-2026-007', date: '2026-04-19', time: '12:00', type: 'سند دفع', typeIcon: '💸', reference: 'VOU-P001', referenceType: 'سند', driverName: 'أحمد المدير', branchName: 'حمص', customerName: 'مكتبة النجاح', description: 'شراء مستندات', debit: 0, credit: 15000, balance: -50000, cashBox: 'صندوق حمص', userName: 'admin' },
    { id: 8, entryNo: 'DJ-2026-008', date: '2026-04-19', time: '12:30', type: 'تحويل', typeIcon: '🔄', reference: 'TRF-001', referenceType: 'تحويل', driverName: 'خالد', branchName: 'دمشق', description: 'تحويل لحلب', debit: 0, credit: 100000, balance: -150000, cashBox: 'صندوق الفرع', userName: 'admin', notes: 'احتياطي طوارئ' },
    { id: 9, entryNo: 'DJ-2026-009', date: '2026-04-18', time: '08:00', type: 'سند قبض', typeIcon: '💵', reference: 'VOU-002', referenceType: 'سند', driverName: 'سعيد', branchName: 'دمشق', customerName: 'مؤسسة الاصيل', shipmentNo: 'SHP-004', description: 'دفعة مقدم', debit: 200000, credit: 0, balance: 200000, cashBox: 'صندوق الفرع', userName: 'admin' },
    { id: 10, entryNo: 'DJ-2026-010', date: '2026-04-18', time: '09:00', type: 'مصروف', typeIcon: '💳', reference: 'EXP-002', referenceType: 'مصروف', driverName: 'محمد', branchName: 'دمشق', customerName: 'شركة الاتصالات', description: 'انترنت شهر ابريل', debit: 0, credit: 35000, balance: 165000, cashBox: 'صندوق الفرع', userName: 'admin' },
    { id: 11, entryNo: 'DJ-2026-011', date: '2026-04-18', time: '10:00', type: 'شحن', typeIcon: '📦', reference: 'SHP-005', referenceType: 'شحنة', driverName: 'أحمد', branchName: 'اللاذقية', customerName: 'خالد للمواد', shipmentNo: 'SHP-005', description: 'شحنة مواد غذائية', debit: 55000, credit: 0, balance: 220000, cashBox: 'صندوق اللاذقية', userName: 'admin' },
    { id: 12, entryNo: 'DJ-2026-012', date: '2026-04-18', time: '11:00', type: 'تسليم', typeIcon: '📤', reference: 'DEL-001', referenceType: 'تسليم', driverName: 'رامي', branchName: 'دمشق', customerName: 'أحمد الحلبي', shipmentNo: 'SHP-006', description: 'تسليم شحنة - مبلغ مستلم', debit: 25000, credit: 0, balance: 245000, cashBox: 'صندوق الفرع', userName: 'admin' },
    { id: 13, entryNo: 'DJ-2026-013', date: '2026-04-17', time: '09:00', type: 'سند قبض', typeIcon: '💵', reference: 'VOU-003', referenceType: 'سند', driverName: 'كمال', branchName: 'حماه', customerName: 'متجر النجاح', description: 'دفعة', debit: 80000, credit: 0, balance: 80000, cashBox: 'صندوق حماه', userName: 'admin' },
    { id: 14, entryNo: 'DJ-2026-014', date: '2026-04-17', time: '10:00', type: 'مصروف', typeIcon: '💳', reference: 'EXP-003', referenceType: 'مصروف', driverName: 'فؤاد', branchName: 'حماه', customerName: 'مؤسسة المياه', description: 'فاتورة ماء', debit: 0, credit: 12000, balance: 68000, cashBox: 'صندوق حماه', userName: 'admin' },
    { id: 15, entryNo: 'DJ-2026-015', date: '2026-04-17', time: '11:00', type: 'شحن', typeIcon: '📦', reference: 'SHP-007', referenceType: 'شحنة', driverName: 'بشار', branchName: 'حمص', customerName: 'شركة الغد', shipmentNo: 'SHP-007', description: 'شحنة بضائع عامة', debit: 45000, credit: 0, balance: 113000, cashBox: 'صندوق حمص', userName: 'admin' },
  ];
  return entries;
};

const typeOptions = ['الكل', 'سند قبض', 'مصروف', 'شحن', 'راتب', 'سلف', 'سند دفع', 'تحويل', 'تسليم'];
const branches = ['الكل', 'دمشق', 'حلب', 'حمص', 'اللاذقية', 'حماه'];
const cashBoxes = ['الكل', 'صندوق الفرع', 'صندوق حلب', 'صندوق حمص', 'صندوق اللاذقية', 'صندوق حماه'];

export default function FinanceDailyJournal() {
  const [entries] = useState<JournalEntry[]>(generateMockJournal());
  
  const [filters, setFilters] = useState({
    search: '',
    type: 'الكل',
    branch: 'الكل',
    driver: '',
    customer: '',
    shipment: '',
    cashBox: 'الكل',
    dateFrom: '',
    dateTo: '',
  });

  const uniqueDrivers = useMemo(() => {
    const drivers = new Set(entries.map(e => e.driverName).filter(Boolean));
    return ['الكل', ...Array.from(drivers) as string[]];
  }, [entries]);

  const uniqueCustomers = useMemo(() => {
    const customers = new Set(entries.map(e => e.customerName).filter(Boolean));
    return ['الكل', ...Array.from(customers) as string[]];
  }, [entries]);

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      if (filters.search && !entry.description.includes(filters.search) && !entry.entryNo.includes(filters.search) && !entry.reference.includes(filters.search)) return false;
      if (filters.type !== 'الكل' && entry.type !== filters.type) return false;
      if (filters.branch !== 'الكل' && entry.branchName !== filters.branch) return false;
      if (filters.driver && filters.driver !== 'الكل' && entry.driverName !== filters.driver) return false;
      if (filters.customer && filters.customer !== 'الكل' && entry.customerName !== filters.customer) return false;
      if (filters.shipment && !entry.shipmentNo?.includes(filters.shipment)) return false;
      if (filters.cashBox !== 'الكل' && entry.cashBox !== filters.cashBox) return false;
      if (filters.dateFrom && entry.date < filters.dateFrom) return false;
      if (filters.dateTo && entry.date > filters.dateTo) return false;
      return true;
    });
  }, [entries, filters]);

  const totals = useMemo(() => {
    const totalDebit = filteredEntries.reduce((sum, e) => sum + e.debit, 0);
    const totalCredit = filteredEntries.reduce((sum, e) => sum + e.credit, 0);
    const finalBalance = totalDebit - totalCredit;
    return { totalDebit, totalCredit, finalBalance };
  }, [filteredEntries]);

  const typeColors: Record<string, string> = {
    'سند قبض': 'bg-green-100 text-green-800',
    'مصروف': 'bg-red-100 text-red-800',
    'شحن': 'bg-blue-100 text-blue-800',
    'راتب': 'bg-purple-100 text-purple-800',
    'سلف': 'bg-orange-100 text-orange-800',
    'سند دفع': 'bg-yellow-100 text-yellow-800',
    'تحويل': 'bg-cyan-100 text-cyan-800',
    'تسليم': 'bg-indigo-100 text-indigo-800',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">دفتر اليومية</h2>
        <div className="flex gap-2">
          <button className="toolbar-btn">تصدير Excel</button>
          <button className="toolbar-btn primary">طباعة</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#16a34d' }}>{totals.totalDebit.toLocaleString()}</div>
          <div className="stat-label">إجمالي المدين</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#dc2626' }}>{totals.totalCredit.toLocaleString()}</div>
          <div className="stat-label">إجمالي الدائن</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: totals.finalBalance >= 0 ? '#16a34d' : '#dc2626' }}>
            {totals.finalBalance.toLocaleString()}
          </div>
          <div className="stat-label">الرصيد النهائي</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{filteredEntries.length}</div>
          <div className="stat-label">عدد السجلات</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-6 gap-4">
          <div className="form-group">
            <label className="form-label">بحث</label>
            <input 
              type="text" 
              className="form-input w-full" 
              placeholder="رقم أو وصف..."
              value={filters.search}
              onChange={e => setFilters({...filters, search: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label className="form-label">النوع</label>
            <select 
              className="form-select w-full"
              value={filters.type}
              onChange={e => setFilters({...filters, type: e.target.value})}
            >
              {typeOptions.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">الفرع</label>
            <select 
              className="form-select w-full"
              value={filters.branch}
              onChange={e => setFilters({...filters, branch: e.target.value})}
            >
              {branches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">السائق</label>
            <select 
              className="form-select w-full"
              value={filters.driver}
              onChange={e => setFilters({...filters, driver: e.target.value})}
            >
              {uniqueDrivers.map(d => <option key={d} value={d || ''}>{d}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">العميل</label>
            <select 
              className="form-select w-full"
              value={filters.customer}
              onChange={e => setFilters({...filters, customer: e.target.value})}
            >
              {uniqueCustomers.map(c => <option key={c} value={c || ''}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">الصندوق</label>
            <select 
              className="form-select w-full"
              value={filters.cashBox}
              onChange={e => setFilters({...filters, cashBox: e.target.value})}
            >
              {cashBoxes.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="form-group">
            <label className="form-label">من تاريخ</label>
            <input 
              type="date" 
              className="form-input w-full"
              value={filters.dateFrom}
              onChange={e => setFilters({...filters, dateFrom: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label className="form-label">إلى تاريخ</label>
            <input 
              type="date" 
              className="form-input w-full"
              value={filters.dateTo}
              onChange={e => setFilters({...filters, dateTo: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label className="form-label">رقم الشحنة</label>
            <input 
              type="text" 
              className="form-input w-full"
              placeholder="SHP-..."
              value={filters.shipment}
              onChange={e => setFilters({...filters, shipment: e.target.value})}
            />
          </div>
          <div className="form-group flex items-end">
            <button 
              className="toolbar-btn w-full"
              onClick={() => setFilters({
                search: '', type: 'الكل', branch: 'الكل', driver: '', customer: '', shipment: '', cashBox: 'الكل', dateFrom: '', dateTo: ''
              })}
            >
              مسح الفلاتر
            </button>
          </div>
        </div>
      </div>

      {/* Journal Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>الرقم</th>
              <th>التاريخ</th>
              <th>الوقت</th>
              <th>النوع</th>
              <th>المرجع</th>
              <th>السائق</th>
              <th>الفرع</th>
              <th>العميل/المستفيد</th>
              <th>الشحنة</th>
              <th>الوصف</th>
              <th>مدين</th>
              <th>دائن</th>
              <th>الرصيد</th>
              <th>الصندوق</th>
            </tr>
          </thead>
          <tbody>
            {filteredEntries.map(entry => (
              <tr key={entry.id}>
                <td>{entry.entryNo}</td>
                <td>{entry.date}</td>
                <td>{entry.time}</td>
                <td>
                  <span className={`status-badge ${typeColors[entry.type]}`}>
                    {entry.typeIcon} {entry.type}
                  </span>
                </td>
                <td>{entry.reference}</td>
                <td>{entry.driverName || '-'}</td>
                <td>{entry.branchName}</td>
                <td>{entry.customerName || '-'}</td>
                <td>{entry.shipmentNo || '-'}</td>
                <td>{entry.description}</td>
                <td className="text-left" style={{ color: entry.debit > 0 ? '#16a34d' : undefined }}>
                  {entry.debit > 0 ? entry.debit.toLocaleString() : '-'}
                </td>
                <td className="text-left" style={{ color: entry.credit > 0 ? '#dc2626' : undefined }}>
                  {entry.credit > 0 ? entry.credit.toLocaleString() : '-'}
                </td>
                <td className="text-left" style={{ fontWeight: 600, color: entry.balance >= 0 ? '#16a34d' : '#dc2626' }}>
                  {entry.balance.toLocaleString()}
                </td>
                <td>{entry.cashBox}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ fontWeight: 'bold', backgroundColor: '#f3f4f6' }}>
              <td colSpan={10} className="text-left">الإجمالي</td>
              <td className="text-left" style={{ color: '#16a34d' }}>{totals.totalDebit.toLocaleString()}</td>
              <td className="text-left" style={{ color: '#dc2626' }}>{totals.totalCredit.toLocaleString()}</td>
              <td className="text-left" style={{ color: totals.finalBalance >= 0 ? '#16a34d' : '#dc2626' }}>{totals.finalBalance.toLocaleString()}</td>
              <td colSpan={2}></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}