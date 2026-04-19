import { useState } from 'react';

interface Expense {
  id: number;
  expenseNo: string;
  date: string;
  branchName: string;
  category: string;
  beneficiary: string;
  amount: number;
  paymentMethod: string;
  cashBox: string;
  notes: string;
  status: string;
}

const mockExpenses: Expense[] = [
  { id: 1, expenseNo: 'EXP-2026-00001', date: '2026-04-19', branchName: 'دمشق', category: 'وقود', beneficiary: 'محطة الوقود المركزية', amount: 150000, paymentMethod: 'نقدي', cashBox: 'صندوق الفرع', notes: 'وقود شهر ابريل', status: 'مؤكد' },
  { id: 2, expenseNo: 'EXP-2026-00002', date: '2026-04-18', branchName: 'دمشق', category: 'صيانة', beneficiary: 'مركز الصيانة', amount: 75000, paymentMethod: 'شيك', cashBox: 'صندوق الفرع', notes: 'صيانة شاحنة 5677', status: 'مؤكد' },
  { id: 3, expenseNo: 'EXP-2026-00003', date: '2026-04-17', branchName: 'حلب', category: 'مياها', beneficiary: 'مؤسسة المياه', amount: 25000, paymentMethod: 'نقدي', cashBox: 'صندوق حلب', notes: 'فاتورة الماء', status: 'مؤكد' },
  { id: 4, expenseNo: 'EXP-2026-00004', date: '2026-04-16', branchName: 'دمشق', category: 'اتصالات', beneficiary: 'شركة الاتصالات', amount: 45000, paymentMethod: 'تحويل', cashBox: 'صندوق الفرع', notes: 'انترنت شهر ابريل', status: 'مؤكد' },
  { id: 5, expenseNo: 'EXP-2026-00005', date: '2026-04-15', branchName: 'حمص', category: 'مستندات', beneficiary: 'مكتبة النجاح', amount: 15000, paymentMethod: 'نقدي', cashBox: 'صندوق حمص', notes: 'طباعة اوراق', status: 'معلق' },
];

const categories = ['وقود', 'صيانة', 'مياها', 'اتصالات', 'مستندات', 'اطعمة', 'Transport', 'اخرى'];
const paymentMethods = ['نقدي', 'شيك', 'تحويل'];
const cashBoxes = ['صندوق الفرع', 'صندوق حلب', 'صندوق حمص', 'صندوق اللاذقية'];

const statusColors: Record<string, string> = {
  'مؤكد': 'bg-green-100 text-green-800',
  'معلق': 'bg-yellow-100 text-yellow-800',
  'مرفوض': 'bg-red-100 text-red-800',
};

const statusLabels: Record<string, string> = {
  'مؤكد': 'مؤكد',
  'معلق': 'معلق',
  'مرفوض': 'مرفوض',
};

export default function FinanceExpenses() {
  const [expenses] = useState<Expense[]>(mockExpenses);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    expenseNo: '',
    date: new Date().toISOString().split('T')[0],
    branchName: 'دمشق',
    category: '',
    beneficiary: '',
    amount: 0,
    paymentMethod: 'نقدي',
    cashBox: 'صندوق الفرع',
    notes: '',
  });

  const todayTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const monthTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const pendingCount = expenses.filter(e => e.status === 'معلق').length;

  const filteredExpenses = expenses.filter(e => {
    if (searchTerm && !e.expenseNo.includes(searchTerm) && !e.beneficiary.includes(searchTerm)) return false;
    if (categoryFilter && e.category !== categoryFilter) return false;
    return true;
  });

  const handleSave = () => {
    alert('تم حفظ المصروف بنجاح');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">المصاريف</h2>
        <div className="flex gap-2">
          <button onClick={() => setShowForm(!showForm)} className="toolbar-btn primary">+ مصروف جديد</button>
          <button className="toolbar-btn">طباعة</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{todayTotal.toLocaleString()}</div>
          <div className="stat-label">المصاريف اليوم</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{monthTotal.toLocaleString()}</div>
          <div className="stat-label">مصاريف الشهر</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">بان等待 التأكيد</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{expenses.length}</div>
          <div className="stat-label">إجمالي السجلات</div>
        </div>
      </div>

      {/* Entry Form */}
      {showForm && (
        <div className="card">
          <div className="card-header">مصروف جديد</div>
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">رقم المصروف</label>
              <input type="text" className="form-input w-full" value={formData.expenseNo} onChange={e => setFormData({...formData, expenseNo: e.target.value})} placeholder="تلقائي" />
            </div>
            <div className="form-group">
              <label className="form-label">التاريخ</label>
              <input type="date" className="form-input w-full" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">الفرع</label>
              <select className="form-select w-full" value={formData.branchName} onChange={e => setFormData({...formData, branchName: e.target.value})}>
                <option value="دمشق">دمشق</option>
                <option value="حلب">حلب</option>
                <option value="حمص">حمص</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">التصنيف</label>
              <select className="form-select w-full" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="">اختر...</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">المستفيد</label>
              <input type="text" className="form-input w-full" value={formData.beneficiary} onChange={e => setFormData({...formData, beneficiary: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">المبلغ</label>
              <input type="number" className="form-input w-full" value={formData.amount} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} />
            </div>
            <div className="form-group">
              <label className="form-label">طريقة الدفع</label>
              <select className="form-select w-full" value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})}>
                {paymentMethods.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">الصندوق</label>
              <select className="form-select w-full" value={formData.cashBox} onChange={e => setFormData({...formData, cashBox: e.target.value})}>
                {cashBoxes.map(c => <option key={c} value={c}>{c}</option>)}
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
          <input type="text" placeholder="بحث برقم المصروف أو المستفيد..." className="form-input flex-1" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <select className="form-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="">كل التصنيفات</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>رقم المصروف</th>
              <th>التاريخ</th>
              <th>الفرع</th>
              <th>التصنيف</th>
              <th>المستفيد</th>
              <th>المبلغ</th>
              <th>طريقة الدفع</th>
              <th>الصندوق</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map(expense => (
              <tr key={expense.id}>
                <td>{expense.expenseNo}</td>
                <td>{expense.date}</td>
                <td>{expense.branchName}</td>
                <td>{expense.category}</td>
                <td>{expense.beneficiary}</td>
                <td className="text-left">{expense.amount.toLocaleString()}</td>
                <td>{expense.paymentMethod}</td>
                <td>{expense.cashBox}</td>
                <td><span className={`status-badge ${statusColors[expense.status]}`}>{statusLabels[expense.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}