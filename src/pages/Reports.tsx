import { useState } from 'react';
import { mockShipments, mockCustomers } from '../mock/api';
import { SHIPMENT_STATUS_LABELS, SHIPMENT_STATUS_COLORS } from '../types';

type ReportType = 'daily' | 'destination' | 'driver' | 'pending' | 'customer' | 'cash' | 'manifest';

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState<ReportType>('daily');
  const [dateFrom, setDateFrom] = useState('2026-04-01');
  const [dateTo, setDateTo] = useState('2026-04-16');

  const reportTypes = [
    { id: 'daily', label: 'التقرير اليومي' },
    { id: 'destination', label: 'الشحنات حسب الوجهة' },
    { id: 'driver', label: 'الشحنات حسب السائق' },
    { id: 'pending', label: 'الشحنات المعلقة' },
    { id: 'customer', label: 'كشف حساب عميل' },
    { id: 'cash', label: 'ملخص النقود' },
    { id: 'manifest', label: 'ملخص Manifest' },
  ];

  const filteredShipments = mockShipments.filter(s => s.date >= dateFrom && s.date <= dateTo);

  const renderReport = () => {
    switch (selectedReport) {
      case 'daily':
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">شركة شحن</div>
              <div className="print-subtitle">التقرير اليومي للشحنات</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>رقم الشحنة</th>
                  <th>التاريخ</th>
                  <th>المرسل</th>
                  <th>المستلم</th>
                  <th>الوجهة</th>
                  <th>الوزن</th>
                  <th>المجموع</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {filteredShipments.map(s => (
                  <tr key={s.id}>
                    <td>{s.shipmentNo}</td>
                    <td>{s.date}</td>
                    <td>{s.senderName}</td>
                    <td>{s.receiverName}</td>
                    <td>{s.destinationName}</td>
                    <td>{s.weight}</td>
                    <td>{s.total.toLocaleString()}</td>
                    <td>{SHIPMENT_STATUS_LABELS[s.status]}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={5} className="text-left font-bold">الإجمالي</td>
                  <td className="text-left font-bold">{filteredShipments.reduce((s, s2) => s + s2.weight, 0)}</td>
                  <td className="text-left font-bold">{filteredShipments.reduce((s, s2) => s + s2.total, 0).toLocaleString()}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
            <div className="print-footer">
              <div>تاريخ الطباعة: {new Date().toLocaleDateString('ar')}</div>
              <div>إجمالي الشحنات: {filteredShipments.length}</div>
            </div>
          </div>
        );

      case 'destination':
        const byDestination = filteredShipments.reduce((acc, s) => {
          acc[s.destinationName] = (acc[s.destinationName] || { count: 0, weight: 0, total: 0 });
          acc[s.destinationName].count++;
          acc[s.destinationName].weight += s.weight;
          acc[s.destinationName].total += s.total;
          return acc;
        }, {} as Record<string, { count: number; weight: number; total: number }>);

        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">تقرير الشحنات حسب الوجهة</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>الوجهة</th>
                  <th>عدد الشحنات</th>
                  <th>إجمالي الوزن</th>
                  <th>إجمالي المبالغ</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(byDestination).map(([dest, data]) => (
                  <tr key={dest}>
                    <td>{dest}</td>
                    <td>{data.count}</td>
                    <td>{data.weight}</td>
                    <td>{data.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'pending':
        const pendingShipments = mockShipments.filter(s => ['draft', 'confirmed', 'loaded', 'in_transit', 'arrived', 'ready_delivery'].includes(s.status));
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">الشحنات المعلقة</div>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>رقم الشحنة</th>
                  <th>التاريخ</th>
                  <th>المرسل</th>
                  <th>المستلم</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {pendingShipments.map(s => (
                  <tr key={s.id}>
                    <td>{s.shipmentNo}</td>
                    <td>{s.date}</td>
                    <td>{s.senderName}</td>
                    <td>{s.receiverName}</td>
                    <td>{SHIPMENT_STATUS_LABELS[s.status]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'customer':
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">كشف حساب عميل</div>
            </div>
            <div className="mb-4 p-2 border">
              <label className="form-label">اختر العميل:</label>
              <select className="form-select">
                {mockCustomers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <table className="print-table">
              <thead>
                <tr>
                  <th>التاريخ</th>
                  <th>الرقم</th>
                  <th>البيان</th>
                  <th>مدين</th>
                  <th>دائن</th>
                  <th>الرصيد</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2026-04-01</td>
                  <td>SHP-001</td>
                  <td>شحنة</td>
                  <td>15000</td>
                  <td>0</td>
                  <td>15000</td>
                </tr>
                <tr>
                  <td>2026-04-05</td>
                  <td>RV-001</td>
                  <td>دفعة</td>
                  <td>0</td>
                  <td>10000</td>
                  <td>5000</td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      default:
        return (
          <div className="print-preview">
            <div className="print-header">
              <div className="print-title">تقرير {reportTypes.find(r => r.id === selectedReport)?.label}</div>
              <div>الفترة: {dateFrom} إلى {dateTo}</div>
            </div>
            <p className="text-center p-8">التقرير قيد التطوير</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">التقارير</h2>
      </div>

      <div className="flex gap-4 flex-1 overflow-hidden">
        {/* Report Selection */}
        <div className="w-64 card overflow-auto">
          <div className="card-header">اختر التقرير</div>
          <div className="space-y-1">
            {reportTypes.map(rt => (
              <button
                key={rt.id}
                onClick={() => setSelectedReport(rt.id as ReportType)}
                className={`w-full text-right px-3 py-2 rounded ${selectedReport === rt.id ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
              >
                {rt.label}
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
                <input type="date" className="form-input" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">إلى تاريخ</label>
                <input type="date" className="form-input" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </div>
              <button onClick={() => window.print()} className="toolbar-btn primary self-end">طباعة</button>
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
