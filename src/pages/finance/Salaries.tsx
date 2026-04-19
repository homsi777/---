import { useState } from 'react';

interface SalaryRecord {
  id: number;
  docNo: string;
  employeeName: string;
  type: string;
  month: string;
  date: string;
  amount: number;
  deduction: number;
  netAmount: number;
  paymentMethod: string;
  notes: string;
  status: string;
}

const mockSalaries: SalaryRecord[] = [
  { id: 1, docNo: 'SAL-2026-00001', employeeName: 'أحمد محمد', type: 'راتب', month: 'ابريل 2026', date: '2026-04-19', amount: 250000, deduction: 15000, netAmount: 235000, paymentMethod: 'نقدي', notes: 'راتب شهر ابريل', status: 'مدفوع' },
  { id: 2, docNo: 'SAL-2026-00002', employeeName: 'خالد سعيد', type: 'راتب', month: 'ابريل 2026', date: '2026-04-19', amount: 200000, deduction: 10000, netAmount: 190000, paymentMethod: 'تحويل', notes: 'راتب شهر ابريل', status: 'مدفوع' },
  { id: 3, docNo: 'ADV-2026-00001', employeeName: 'سعيد كامل', type: 'سلف', month: 'ابريل 2026', date: '2026-04-18', amount: 100000, deduction: 0, netAmount: 100000, paymentMethod: 'نقدي', notes: 'سلفة طوارئ', status: 'مدفوع' },
  { id: 4, docNo: 'SAL-2026-00003', employeeName: 'محمد علي', type: 'راتب', month: 'ابريل 2026', date: '2026-04-17', amount: 180000, deduction: 8000, netAmount: 172000, paymentMethod: 'شيك', notes: 'راتب شهر ابريل', status: 'مدفوع' },
  { id: 5, docNo: 'ADV-2026-00002', employeeName: 'عمر楚天', type: 'سلف', month: 'ابريل 2026', date: '2026-04-16', amount: 50000, deduction: 0, netAmount: 50000, paymentMethod: 'نقدي', notes: 'سلفة شهرية', status: 'معلق' },
];

const employees = ['أحمد محمد', 'خالد سعيد', 'سعيد كامل', 'محمد علي', 'عمر خالد', 'ابراهيم'];
const types = ['راتب', 'سلف'];
const months = ['ابريل 2026', 'مارس 2026', 'فبراير 2026', 'يناير 2026'];
const paymentMethods = ['نقدي', 'شيك', 'تحويل'];

const statusColors: Record<string, string> = {
  'مدفوع': 'bg-green-100 text-green-800',
  'معلق': 'bg-yellow-100 text-yellow-800',
  'مرفوض': 'bg-red-100 text-red-800',
};

export default function FinanceSalaries() {
  const [salaries] = useState<SalaryRecord[]>(mockSalaries);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    docNo: '',
    employeeName: '',
    type: 'راتب',
    month: 'ابريل 2026',
    date: new Date().toISOString().split('T')[0],
    amount: 0,
    deduction: 0,
    paymentMethod: 'نقدي',
    notes: '',
  });

  const totalSalaries = salaries.filter(s => s.type === 'راتب').reduce((sum, s) => sum + s.netAmount, 0);
  const totalAdvances = salaries.filter(s => s.type === 'سلف').reduce((sum, s) => sum + s.netAmount, 0);
  const totalPaid = salaries.filter(s => s.status === 'مدفوع').reduce((sum, s) => sum + s.netAmount, 0);
  const pendingCount = salaries.filter(s => s.status === 'معلق').length;

  const filteredSalaries = salaries.filter(s => {
    if (searchTerm && !s.employeeName.includes(searchTerm) && !s.docNo.includes(searchTerm)) return false;
    if (typeFilter && s.type !== typeFilter) return false;
    return true;
  });

  const handleSave = () => {
    alert('تم حفظ السجل بنجاح');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">الرواتب والسلف</h2>
        <div className="flex gap-2">
          <button onClick={() => window.location.href = '/finance/employees'} className="toolbar-btn">👥 إضافة موظف</button>
          <button onClick={() => setShowForm(!showForm)} className="toolbar-btn primary">+ حركة جديدة</button>
          <button className="toolbar-btn">طباعة</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{totalSalaries.toLocaleString()}</div>
          <div className="stat-label">إجمالي الرواتب</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalAdvances.toLocaleString()}</div>
          <div className="stat-label">إجمالي السلف</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalPaid.toLocaleString()}</div>
          <div className="stat-label">المدفوع</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">معلق</div>
        </div>
      </div>

      {/* Entry Form */}
      {showForm && (
        <div className="card">
          <div className="card-header">سجل جديد</div>
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">الموظف</label>
              <select className="form-select w-full" value={formData.employeeName} onChange={e => setFormData({...formData, employeeName: e.target.value})}>
                <option value="">اختر...</option>
                {employees.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">النوع</label>
              <select className="form-select w-full" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">الشهر</label>
              <select className="form-select w-full" value={formData.month} onChange={e => setFormData({...formData, month: e.target.value})}>
                {months.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">التاريخ</label>
              <input type="date" className="form-input w-full" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">المبلغ</label>
              <input type="number" className="form-input w-full" value={formData.amount} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} />
            </div>
            <div className="form-group">
              <label className="form-label">الخصم</label>
              <input type="number" className="form-input w-full" value={formData.deduction} onChange={e => setFormData({...formData, deduction: Number(e.target.value)})} />
            </div>
            <div className="form-group">
              <label className="form-label">المبلغ الصافي</label>
              <input type="number" className="form-input w-full bg-gray-200" value={formData.amount - formData.deduction} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">طريقة الدفع</label>
              <select className="form-select w-full" value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})}>
                {paymentMethods.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group grid-cols-2" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">ملاحظات</label>
              <textarea className="form-input w-full" rows={2} value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleSave} className="toolbar-btn primary">حفظ</button>
            <button onClick={() => setShowForm(false)} className="toolbar-btn">إلغاء</button>
          </div>
        </div>
      )}

      {/* Search Filter */}
      <div className="card">
        <div className="flex gap-4">
          <input type="text" placeholder="بحث بالموظف أو الرقم..." className="form-input flex-1" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <select className="form-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="">كل الأنواع</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Salaries Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>الرقم</th>
              <th>الموظف</th>
              <th>النوع</th>
              <th>الشهر</th>
              <th>التاريخ</th>
              <th>المبلغ</th>
              <th>الخصم</th>
              <th>الصافي</th>
              <th>طريقة الدفع</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {filteredSalaries.map(salary => (
              <tr key={salary.id}>
                <td>{salary.docNo}</td>
                <td>{salary.employeeName}</td>
                <td>{salary.type}</td>
                <td>{salary.month}</td>
                <td>{salary.date}</td>
                <td className="text-left">{salary.amount.toLocaleString()}</td>
                <td className="text-left">{salary.deduction.toLocaleString()}</td>
                <td className="text-left">{salary.netAmount.toLocaleString()}</td>
                <td>{salary.paymentMethod}</td>
                <td><span className={`status-badge ${statusColors[salary.status]}`}>{salary.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}