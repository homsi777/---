import { useState } from 'react';

interface Voucher {
  id: number;
  voucherNo: string;
  voucherType: string;
  date: string;
  relatedParty: string;
  amount: number;
  cashBox: string;
  description: string;
  refNo: string;
  status: string;
}

const mockVouchers: Voucher[] = [
  { id: 1, voucherNo: 'VOU-2026-00001', voucherType: 'سند قبض', date: '2026-04-19', relatedParty: 'أحمد محمد', amount: 150000, cashBox: 'صندوق الفرع', description: 'دفعة مقدم', refNo: 'SHP-001', status: 'مؤكد' },
  { id: 2, voucherNo: 'VOU-2026-00002', voucherType: 'سند دفع', date: '2026-04-19', relatedParty: 'محطة الوقود', amount: 200000, cashBox: 'صندوق الفرع', description: 'وقود', refNo: '', status: 'مؤكد' },
  { id: 3, voucherNo: 'VOU-2026-00003', voucherType: 'تحويل', date: '2026-04-18', relatedParty: 'صندوق حلب', amount: 100000, cashBox: 'صندوق الفرع', description: 'تحويل للطوارئ', refNo: '', status: 'مؤكد' },
  { id: 4, voucherNo: 'VOU-2026-00004', voucherType: 'سند قبض', date: '2026-04-17', relatedParty: 'شركةolean', amount: 50000, cashBox: 'صندوق الفرع', description: 'دفعة', refNo: 'INV-001', status: 'مؤكد' },
  { id: 5, voucherNo: 'VOU-2026-00005', voucherType: 'تسوية', date: '2026-04-16', relatedParty: 'عميل 001', amount: 75000, cashBox: 'صندوق الفرع', description: 'تسوية شحنة', refNo: 'SHP-002', status: 'معلق' },
];

const voucherTypes = ['سند قبض', 'سند دفع', 'تحويل', 'تسوية'];
const cashBoxes = ['صندوق الفرع', 'صندوق حلب', 'صندوق حمص', 'صندوق اللاذقية'];

const statusColors: Record<string, string> = {
  'مؤكد': 'bg-green-100 text-green-800',
  'معلق': 'bg-yellow-100 text-yellow-800',
  'مرفوض': 'bg-red-100 text-red-800',
};

export default function FinanceVouchers() {
  const [vouchers] = useState<Voucher[]>(mockVouchers);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [formData, setFormData] = useState({
    voucherNo: '',
    voucherType: 'سند قبض',
    date: new Date().toISOString().split('T')[0],
    relatedParty: '',
    amount: 0,
    cashBox: 'صندوق الفرع',
    description: '',
    refNo: '',
  });

  const totalReceipt = vouchers.filter(v => v.voucherType === 'سند قبض').reduce((sum, v) => sum + v.amount, 0);
  const totalPayment = vouchers.filter(v => v.voucherType === 'سند دفع').reduce((sum, v) => sum + v.amount, 0);
  const totalTransfer = vouchers.filter(v => v.voucherType === 'تحويل').reduce((sum, v) => sum + v.amount, 0);
  const pendingCount = vouchers.filter(v => v.status === 'معلق').length;

  const filteredVouchers = vouchers.filter(v => {
    if (searchTerm && !v.voucherNo.includes(searchTerm) && !v.relatedParty.includes(searchTerm)) return false;
    if (typeFilter && v.voucherType !== typeFilter) return false;
    return true;
  });

  const handleSave = () => {
    alert('تم حفظ السند بنجاح');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">السندات المالية</h2>
        <div className="flex gap-2">
          <button onClick={() => setShowForm(!showForm)} className="toolbar-btn primary">+ سند جديد</button>
          <button className="toolbar-btn">طباعة</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{totalReceipt.toLocaleString()}</div>
          <div className="stat-label">سندات القبض</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalPayment.toLocaleString()}</div>
          <div className="stat-label">سندات الدفع</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalTransfer.toLocaleString()}</div>
          <div className="stat-label">التحويلات</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">معلق</div>
        </div>
      </div>

      {/* Entry Form */}
      {showForm && (
        <div className="card">
          <div className="card-header">سند جديد</div>
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">نوع السند</label>
              <select className="form-select w-full" value={formData.voucherType} onChange={e => setFormData({...formData, voucherType: e.target.value})}>
                {voucherTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">التاريخ</label>
              <input type="date" className="form-input w-full" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">الجهة المعنية</label>
              <input type="text" className="form-input w-full" value={formData.relatedParty} onChange={e => setFormData({...formData, relatedParty: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">المبلغ</label>
              <input type="number" className="form-input w-full" value={formData.amount} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} />
            </div>
            <div className="form-group">
              <label className="form-label">الصندوق</label>
              <select className="form-select w-full" value={formData.cashBox} onChange={e => setFormData({...formData, cashBox: e.target.value})}>
                {cashBoxes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">رقم المرجع</label>
              <input type="text" className="form-input w-full" value={formData.refNo} onChange={e => setFormData({...formData, refNo: e.target.value})} placeholder="اختياري" />
            </div>
            <div className="form-group grid-cols-2" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">الوصف</label>
              <textarea className="form-input w-full" rows={2} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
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
          <input type="text" placeholder="بحث برقم السند أو الجهة..." className="form-input flex-1" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <select className="form-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="">كل الأنواع</option>
            {voucherTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Vouchers Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>رقم السند</th>
              <th>النوع</th>
              <th>التاريخ</th>
              <th>الجهة</th>
              <th>المبلغ</th>
              <th>الصندوق</th>
              <th>الوصف</th>
              <th>المرجع</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {filteredVouchers.map(voucher => (
              <tr key={voucher.id}>
                <td>{voucher.voucherNo}</td>
                <td>{voucher.voucherType}</td>
                <td>{voucher.date}</td>
                <td>{voucher.relatedParty}</td>
                <td className="text-left">{voucher.amount.toLocaleString()}</td>
                <td>{voucher.cashBox}</td>
                <td>{voucher.description}</td>
                <td>{voucher.refNo || '-'}</td>
                <td><span className={`status-badge ${statusColors[voucher.status]}`}>{voucher.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}