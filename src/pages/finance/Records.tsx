import { useState } from 'react';

interface Record {
  id: number;
  recordNo: string;
  date: string;
  recordType: string;
  reference: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
  branchName: string;
  userName: string;
}

const mockRecords: Record[] = [
  { id: 1, recordNo: 'REC-001', date: '2026-04-19', recordType: 'سند قبض', reference: 'VOU-001', description: 'دفعة من أحمد', debit: 150000, credit: 0, balance: 150000, branchName: 'دمشق', userName: 'admin' },
  { id: 2, recordNo: 'REC-002', date: '2026-04-19', recordType: 'مصروف', reference: 'EXP-001', description: 'وقود', debit: 0, credit: 50000, balance: 100000, branchName: 'دمشق', userName: 'admin' },
  { id: 3, recordNo: 'REC-003', date: '2026-04-18', recordType: 'راتب', reference: 'SAL-001', description: 'راتب أحمد', debit: 0, credit: 235000, balance: -135000, branchName: 'دمشق', userName: 'admin' },
  { id: 4, recordNo: 'REC-004', date: '2026-04-18', recordType: 'سند قبض', reference: 'VOU-002', description: 'دفعة من شركة', debit: 300000, credit: 0, balance: 165000, branchName: 'دمشق', userName: 'admin' },
  { id: 5, recordNo: 'REC-005', date: '2026-04-17', recordType: 'تحويل', reference: 'TRF-001', description: 'تحويل لحلب', debit: 0, credit: 100000, balance: 65000, branchName: 'حلب', userName: 'admin' },
  { id: 6, recordNo: 'REC-006', date: '2026-04-17', recordType: 'مصروف', reference: 'EXP-002', description: 'صيانة', debit: 0, credit: 75000, balance: -10000, branchName: 'دمشق', userName: 'admin' },
  { id: 7, recordNo: 'REC-007', date: '2026-04-16', recordType: 'سند قبض', reference: 'VOU-003', description: 'دفعة', debit: 50000, credit: 0, balance: 40000, branchName: 'حلب', userName: 'admin' },
  { id: 8, recordNo: 'REC-008', date: '2026-04-16', recordType: 'سلف', reference: 'ADV-001', description: 'سلفة سعيد', debit: 0, credit: 100000, balance: -60000, branchName: 'دمشق', userName: 'admin' },
];

const recordTypes = ['سند قبض', 'سند دفع', 'مصروف', 'راتب', 'سلف', 'تحويل'];
const branches = ['دمشق', 'حلب', 'حمص', 'اللاذقية'];

export default function FinanceRecords() {
  const [records] = useState<Record[]>(mockRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const totalDebit = records.reduce((sum, r) => sum + r.debit, 0);
  const totalCredit = records.reduce((sum, r) => sum + r.credit, 0);
  const finalBalance = records.reduce((sum, r) => sum + r.balance, 0);

  const filteredRecords = records.filter(r => {
    if (searchTerm && !r.description.includes(searchTerm) && !r.recordNo.includes(searchTerm)) return false;
    if (typeFilter && r.recordType !== typeFilter) return false;
    if (branchFilter && r.branchName !== branchFilter) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">السجلات المالية</h2>
        <button className="toolbar-btn">طباعة</button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#16a34d' }}>{totalDebit.toLocaleString()}</div>
          <div className="stat-label">إجمالي المدين</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#dc2626' }}>{totalCredit.toLocaleString()}</div>
          <div className="stat-label">إجمالي الدائن</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{finalBalance.toLocaleString()}</div>
          <div className="stat-label">الرصيد النهائي</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{records.length}</div>
          <div className="stat-label">إجمالي السجلات</div>
        </div>
      </div>

      {/* Search Filter */}
      <div className="card">
        <div className="flex gap-4 flex-wrap">
          <input type="text" placeholder="بحث بالوصف أو الرقم..." className="form-input flex-1 min-w-[200px]" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <select className="form-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="">كل الأنواع</option>
            {recordTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select className="form-select" value={branchFilter} onChange={e => setBranchFilter(e.target.value)}>
            <option value="">كل الفروع</option>
            {branches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <input type="date" className="form-input" placeholder="من" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
          <input type="date" className="form-input" placeholder="إلى" value={dateTo} onChange={e => setDateTo(e.target.value)} />
        </div>
      </div>

      {/* Records Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>رقم السجل</th>
              <th>التاريخ</th>
              <th>نوع السجل</th>
              <th>المرجع</th>
              <th>الوصف</th>
              <th>مدين</th>
              <th>دائن</th>
              <th>الرصيد</th>
              <th>الفرع</th>
              <th>المستخدم</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map(record => (
              <tr key={record.id}>
                <td>{record.recordNo}</td>
                <td>{record.date}</td>
                <td>{record.recordType}</td>
                <td>{record.reference}</td>
                <td>{record.description}</td>
                <td className="text-left" style={{ color: record.debit > 0 ? '#16a34d' : undefined }}>{record.debit > 0 ? record.debit.toLocaleString() : '-'}</td>
                <td className="text-left" style={{ color: record.credit > 0 ? '#dc2626' : undefined }}>{record.credit > 0 ? record.credit.toLocaleString() : '-'}</td>
                <td className="text-left" style={{ fontWeight: 600 }}>{record.balance.toLocaleString()}</td>
                <td>{record.branchName}</td>
                <td>{record.userName}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ fontWeight: 'bold', backgroundColor: '#f3f4f6' }}>
              <td colSpan={5} className="text-left">الإجمالي</td>
              <td className="text-left" style={{ color: '#16a34d' }}>{totalDebit.toLocaleString()}</td>
              <td className="text-left" style={{ color: '#dc2626' }}>{totalCredit.toLocaleString()}</td>
              <td className="text-left">{finalBalance.toLocaleString()}</td>
              <td colSpan={2}></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}