import { useState } from 'react';

interface CashBox {
  id: number;
  name: string;
  branchName: string;
  responsible: string;
  openingBalance: number;
  currentBalance: number;
  status: string;
  lastMovement: string;
}

const mockCashBoxes: CashBox[] = [
  { id: 1, name: 'صندوق الفرع الرئيسي', branchName: 'دمشق', responsible: 'أحمد المدير', openingBalance: 500000, currentBalance: 350000, status: 'نشط', lastMovement: '2026-04-19' },
  { id: 2, name: 'صندوق حلب', branchName: 'حلب', responsible: 'خالد المدير', openingBalance: 300000, currentBalance: 180000, status: 'نشط', lastMovement: '2026-04-18' },
  { id: 3, name: 'صندوق حمص', branchName: 'حمص', responsible: 'سعيد المدير', openingBalance: 200000, currentBalance: 95000, status: 'نشط', lastMovement: '2026-04-17' },
  { id: 4, name: 'صندوق اللاذقية', branchName: 'اللاذقية', responsible: 'محمد المدير', openingBalance: 150000, currentBalance: 45000, status: 'مغلق', lastMovement: '2026-04-10' },
  { id: 5, name: 'صندوق حماه', branchName: 'حماه', responsible: 'عمر المدير', openingBalance: 100000, currentBalance: 100000, status: 'نشط', lastMovement: '2026-04-15' },
];

export default function FinanceCashBoxes() {
  const [cashBoxes] = useState<CashBox[]>(mockCashBoxes);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBox, setSelectedBox] = useState<CashBox | null>(null);

  const totalBalances = cashBoxes.filter(c => c.status === 'نشط').reduce((sum, c) => sum + c.currentBalance, 0);
  const activeBoxes = cashBoxes.filter(c => c.status === 'نشط').length;
  const closedBoxes = cashBoxes.filter(c => c.status === 'مغلق').length;

  const filteredBoxes = cashBoxes.filter(box => {
    if (searchTerm && !box.name.includes(searchTerm) && !box.branchName.includes(searchTerm)) return false;
    return true;
  });

  const statusColors: Record<string, string> = {
    'نشط': 'bg-green-100 text-green-800',
    'مغلق': 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">الصناديق</h2>
        <div className="flex gap-2">
          <button className="toolbar-btn primary">+ صندوق جديد</button>
          <button className="toolbar-btn">طباعة</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{totalBalances.toLocaleString()}</div>
          <div className="stat-label">إجمالي الرصيد</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeBoxes}</div>
          <div className="stat-label">صناديق نشطة</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{closedBoxes}</div>
          <div className="stat-label">صناديق مغلقة</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{cashBoxes.length}</div>
          <div className="stat-label">إجمالي الصناديق</div>
        </div>
      </div>

      {/* Search Filter */}
      <div className="card">
        <div className="flex gap-4">
          <input type="text" placeholder="بحث باسم الصندوق أو الفرع..." className="form-input flex-1" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {/* Cash Boxes Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>اسم الصندوق</th>
              <th>الفرع</th>
              <th>المResponsable</th>
              <th>الرصيد الافتتاحي</th>
              <th>الرصيد الحالي</th>
              <th>آخر حركة</th>
              <th>الحالة</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredBoxes.map(box => (
              <tr 
                key={box.id} 
                onClick={() => setSelectedBox(box)}
                className={selectedBox?.id === box.id ? 'selected' : ''}
                style={{ cursor: 'pointer' }}
              >
                <td>{box.name}</td>
                <td>{box.branchName}</td>
                <td>{box.responsible}</td>
                <td className="text-left">{box.openingBalance.toLocaleString()}</td>
                <td className="text-left">{box.currentBalance.toLocaleString()}</td>
                <td>{box.lastMovement}</td>
                <td><span className={`status-badge ${statusColors[box.status]}`}>{box.status}</span></td>
                <td>
                  <button className="toolbar-btn" style={{ padding: '4px 8px', fontSize: '12px' }}>حركة</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected Box Details */}
      {selectedBox && (
        <div className="card">
          <div className="card-header">تفاصيل الصندوق: {selectedBox.name}</div>
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">الاسم</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.name} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">الفرع</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.branchName} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">المسؤول</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.responsible} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">الحالة</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.status} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">الرصيد الافتتاحي</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.openingBalance.toLocaleString()} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">الرصيد الحالي</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.currentBalance.toLocaleString()} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">آخر حركة</label>
              <input type="text" className="form-input w-full bg-gray-100" value={selectedBox.lastMovement} readOnly />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button className="toolbar-btn primary">تسوية الرصيد</button>
            <button className="toolbar-btn">اغلاق الصندوق</button>
            <button className="toolbar-btn">تحويل</button>
          </div>
        </div>
      )}
    </div>
  );
}