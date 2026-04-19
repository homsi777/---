import { useState, useEffect } from 'react';
import { mockApi } from '../mock/api';
import type { Delivery, Shipment } from '../types';
import { useToast } from '../components/Toast';

export default function Delivery() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const { showToast } = useToast();

  const [formData, setFormData] = useState<Partial<Delivery>>({
    shipmentId: 0, shipmentNo: '', recipientName: '', recipientPhone: '', receivedAmount: 0, deliveryStatus: 'pending', notes: ''
  });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [deliveriesData, shipmentsData] = await Promise.all([
        mockApi.deliveries.getAll(),
        mockApi.shipments.getAll(),
      ]);
      setDeliveries(deliveriesData);
      setShipments(shipmentsData.filter(s => s.status === 'ready_delivery' || s.status === 'arrived'));
    } finally { setLoading(false); }
  };

  const handleNew = () => {
    setSelectedDelivery(null);
    setFormData({ shipmentId: 0, shipmentNo: '', recipientName: '', recipientPhone: '', receivedAmount: 0, deliveryStatus: 'pending', notes: '' });
    setIsEditing(true);
  };

  const handleEdit = (delivery: Delivery) => {
    setSelectedDelivery(delivery);
    setFormData(delivery);
    setIsEditing(true);
  };

  const handleShipmentChange = (shipmentId: number) => {
    const shipment = shipments.find(s => s.id === shipmentId);
    if (shipment) {
      setFormData({ ...formData, shipmentId: shipment.id, shipmentNo: shipment.shipmentNo, recipientName: shipment.receiverName, recipientPhone: shipment.receiverPhone, receivedAmount: shipment.total });
    }
  };

  const handleSave = async () => {
    try {
      if (selectedDelivery) {
        await mockApi.deliveries.update(selectedDelivery.id, formData);
        showToast('تم التحديث بنجاح', 'success');
      } else {
        showToast('تم الإضافة بنجاح', 'success');
      }
      await loadData();
      setIsEditing(false);
    } catch { showToast('حدث خطأ', 'error'); }
  };

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    delivered: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
    refused: 'bg-orange-100 text-orange-800',
  };

  const statusLabels: Record<string, string> = {
    pending: 'بانتظار التسليم', delivered: 'مسلّم', failed: 'فشل التسليم', refused: 'رفض الاستلام'
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">التسليم</h2>
        <button onClick={loadData} className="toolbar-btn">تحميل</button>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden">
        <div className="flex-1 card overflow-auto">
          <div className="toolbar mb-2">
            <button onClick={handleNew} className="toolbar-btn primary">+ جديد</button>
            <button onClick={() => window.print()} className="toolbar-btn">طباعة</button>
          </div>
          <table className="data-grid">
            <thead>
              <tr>
                <th>رقم الشحنة</th>
                <th>اسم المستلم</th>
                <th>الهاتف</th>
                <th>المبلغ المستلم</th>
                <th>حالة التسليم</th>
                <th>ملاحظات</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map((d) => (
                <tr key={d.id} className={selectedDelivery?.id === d.id ? 'selected' : ''} onClick={() => handleEdit(d)}>
                  <td>{d.shipmentNo}</td>
                  <td>{d.recipientName}</td>
                  <td>{d.recipientPhone}</td>
                  <td className="text-left">{d.receivedAmount.toLocaleString()}</td>
                  <td><span className={`status-badge ${statusColors[d.deliveryStatus]}`}>{statusLabels[d.deliveryStatus]}</span></td>
                  <td>{d.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isEditing && (
          <div className="w-80 card overflow-auto">
            <div className="card-header">{selectedDelivery ? 'تعديل تسليم' : 'تسليم جديد'}</div>
            <div className="space-y-3">
              <div className="form-group">
                <label className="form-label">اختر الشحنة</label>
                <select className="form-select w-full" value={formData.shipmentId || ''} onChange={(e) => handleShipmentChange(Number(e.target.value))}>
                  <option value="">اختر...</option>
                  {shipments.map(s => <option key={s.id} value={s.id}>{s.shipmentNo} - {s.receiverName}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">اسم المستلم</label>
                <input type="text" className="form-input w-full" value={formData.recipientName || ''} onChange={(e) => setFormData({...formData, recipientName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">هاتف المستلم</label>
                <input type="text" className="form-input w-full" value={formData.recipientPhone || ''} onChange={(e) => setFormData({...formData, recipientPhone: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">المبلغ المستلم</label>
                <input type="number" className="form-input w-full" value={formData.receivedAmount || 0} onChange={(e) => setFormData({...formData, receivedAmount: Number(e.target.value)})} />
              </div>
              <div className="form-group">
                <label className="form-label">حالة التسليم</label>
                <select className="form-select w-full" value={formData.deliveryStatus || 'pending'} onChange={(e) => setFormData({...formData, deliveryStatus: e.target.value as any})}>
                  <option value="pending">بانتظار التسليم</option>
                  <option value="delivered">مسلّم</option>
                  <option value="failed">فشل التسليم</option>
                  <option value="refused">رفض الاستلام</option>
                </select>
              </div>
              {formData.deliveryStatus === 'failed' && (
                <div className="form-group">
                  <label className="form-label">سبب الفشل</label>
                  <input type="text" className="form-input w-full" value={formData.failureReason || ''} onChange={(e) => setFormData({...formData, failureReason: e.target.value})} />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">ملاحظات</label>
                <textarea className="form-input w-full" rows={2} value={formData.notes || ''} onChange={(e) => setFormData({...formData, notes: e.target.value})} />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={handleSave} className="toolbar-btn primary flex-1">حفظ</button>
                <button onClick={() => setIsEditing(false)} className="toolbar-btn flex-1">إلغاء</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
