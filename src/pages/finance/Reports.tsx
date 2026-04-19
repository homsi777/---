import { useState } from 'react';

const reportTypes = [
  { id: 'expense-summary', label: 'ملخص المصاريف' },
  { id: 'salary-summary', label: 'ملخص الرواتب' },
  { id: 'advances-report', label: 'تقرير السلف' },
  { id: 'cashbox-movement', label: 'حركة الصناديق' },
  { id: 'voucher-summary', label: 'ملخص السندات' },
  { id: 'daily-movement', label: 'الحركة اليومية' },
  { id: 'branch-summary', label: 'ملخص الفروع' },
];

export default function FinanceReports() {
  const [selectedReport, setSelectedReport] = useState('expense-summary');
  const [dateFrom, setDateFrom] = useState('2026-04-01');
  const [dateTo, setDateTo] = useState('2026-04-19');
  const [branchFilter, setBranchFilter] = useState('all');

  const renderReport = () => {
    switch (selectedReport) {
      case 'expense-summary':
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">ملخص المصاريف</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>التصنيف</th>
                  <th>عدد المصاريف</th>
                  <th>إجمالي المبالغ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>وقود</td><td>15</td><td>450,000</td></tr>
                <tr><td>صيانة</td><td>8</td><td>320,000</td></tr>
                <tr><td>اتصالات</td><td>12</td><td>180,000</td></tr>
                <tr><td>مياها</td><td>4</td><td>45,000</td></tr>
                <tr><td>مستندات</td><td>6</td><td>75,000</td></tr>
              </tbody>
              <tfoot>
                <tr><td>الإجمالي</td><td>45</td><td>1,070,000</td></tr>
              </tfoot>
            </table>
          </div>
        );

      case 'salary-summary':
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">ملخص الرواتب</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>الشهر</th>
                  <th>عدد الموظفين</th>
                  <th>إجمالي الرواتب</th>
                  <th>إجمالي السلف</th>
                  <th>المدفوع</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ابريل 2026</td><td>25</td><td>4,500,000</td><td>500,000</td><td>4,000,000</td></tr>
                <tr><td>مارس 2026</td><td>24</td><td>4,200,000</td><td>450,000</td><td>3,750,000</td></tr>
              </tbody>
            </table>
          </div>
        );

      case 'cashbox-movement':
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">حركة الصناديق</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>الصندوق</th>
                  <th>الرصيد الافتتاحي</th>
                  <th>المدخل</th>
                  <th>المخرج</th>
                  <th>الرصيد النهائي</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>صندوق الفرع</td><td>500,000</td><td>1,200,000</td><td>1,350,000</td><td>350,000</td></tr>
                <tr><td>صندوق حلب</td><td>300,000</td><td>500,000</td><td>620,000</td><td>180,000</td></tr>
                <tr><td>صندوق حمص</td><td>200,000</td><td>250,000</td><td>355,000</td><td>95,000</td></tr>
              </tbody>
            </table>
          </div>
        );

      case 'voucher-summary':
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">ملخص السندات</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>نوع السند</th>
                  <th>العدد</th>
                  <th>إجمالي المبالغ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>سندات القبض</td><td>45</td><td>2,500,000</td></tr>
                <tr><td>سندات الدفع</td><td>32</td><td>1,800,000</td></tr>
                <tr><td>التحويلات</td><td>18</td><td>750,000</td></tr>
              </tbody>
              <tfoot>
                <tr><td>الإجمالي</td><td>95</td><td>5,050,000</td></tr>
              </tfoot>
            </table>
          </div>
        );

      default:
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">التقرير</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <p style={{ textAlign: 'center', padding: '40px' }}>التقرير قيد التطوير</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">التقارير المالية</h2>
      </div>

      <div className="flex gap-4 flex-1 overflow-hidden">
        {/* Report Selection */}
        <div className="w-64 card overflow-auto">
          <div className="card-header">اختر التقرير</div>
          <div className="space-y-1">
            {reportTypes.map(report => (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`w-full text-right px-3 py-2 rounded ${selectedReport === report.id ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                style={{ 
                  backgroundColor: selectedReport === report.id ? '#1e40af' : 'transparent', 
                  color: selectedReport === report.id ? 'white' : '#374151',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'right'
                }}
              >
                {report.label}
              </button>
            ))}
          </div>
        </div>

        {/* Report Filters & Preview */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="card mb-4">
            <div className="flex gap-4 flex-wrap">
              <div className="form-group">
                <label className="form-label">من تاريخ</label>
                <input type="date" className="form-input" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">إلى تاريخ</label>
                <input type="date" className="form-input" value={dateTo} onChange={e => setDateTo(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">الفرع</label>
                <select className="form-select" value={branchFilter} onChange={e => setBranchFilter(e.target.value)}>
                  <option value="all">كل الفروع</option>
                  <option value="damascus">دمشق</option>
                  <option value="aleppo">حلب</option>
                  <option value="homs">حمص</option>
                </select>
              </div>
              <button className="toolbar-btn primary self-end">طباعة</button>
              <button className="toolbar-btn self-end">تصدير</button>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-gray-200 p-4">
            {renderReport()}
          </div>
        </div>
      </div>
    </div>
  );
}