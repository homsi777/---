import { useState, useEffect } from 'react';
import { mockApi } from '../mock/api';
import type { ReceiptVoucher, Customer } from '../types';
import { useToast } from '../components/Toast';

export default function ReceiptVoucher() {
  const [vouchers, setVouchers] = useState<ReceiptVoucher[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVoucher, setSelectedVoucher] = useState<ReceiptVoucher | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const { showToast } = useToast();

  const [formData, setFormData] = useState<Partial<ReceiptVoucher>>({
    voucherNo: '', date: new Date().toISOString().split('T')[0], customerId: 0, customerName: '', amount: 0, paymentMethod: 'cash', bankName: '', chequeNo: '', description: ''
  });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [vouchersData, customersData] = await Promise.all([
        mockApi.receipts.getAll(),
        mockApi.customers.getAll(),
      ]);
      setVouchers(vouchersData);
      setCustomers(customersData);
    } finally { setLoading(false); }
  };

  const handleNew = () => {
    setSelectedVoucher(null);
    setFormData({ voucherNo: '', date: new Date().toISOString().split('T')[0], customerId: 0, customerName: '', amount: 0, paymentMethod: 'cash', bankName: '', chequeNo: '', description: '' });
    setIsEditing(true);
  };

  const handleEdit = (voucher: ReceiptVoucher) => {
    setSelectedVoucher(voucher);
    setFormData(voucher);
    setIsEditing(true);
  };

  const handleCustomerChange = (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setFormData({ ...formData, customerId: customer.id, customerName: customer.name });
    }
  };

  const handleSave = async () => {
    try {
      await mockApi.receipts.create(formData);
      showToast('تم حفظ سند القبض بنجاح', 'success');
      await loadData();
      setIsEditing(false);
    } catch { showToast('حدث خطأ', 'error'); }
  };

  const handlePrint = () => {
    window.print();
  };

  const paymentLabels: Record<string, string> = { cash: 'نقدي', cheque: 'شيك', transfer: 'تحويل' };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">سندات القبض</h2>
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
                <th>رقم السند</th>
                <th>التاريخ</th>
                <th>العميل</th>
                <th>المبلغ</th>
                <th>طريقة الدفع</th>
                <th>الوصف</th>
              </tr>
            </thead>
            <tbody>
              {vouchers.map((v) => (
                <tr key={v.id} className={selectedVoucher?.id === v.id ? 'selected' : ''} onClick={() => handleEdit(v)}>
                  <td>{v.voucherNo}</td>
                  <td>{v.date}</td>
                  <td>{v.customerName}</td>
                  <td className="text-left">{v.amount.toLocaleString()}</td>
                  <td>{paymentLabels[v.paymentMethod]}</td>
                  <td>{v.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isEditing && (
          <div className="w-96 card overflow-auto">
            <div className="card-header">{selectedVoucher ? 'تعديل سند قبض' : 'سند قبض جديد'}</div>
            <div className="space-y-3">
              <div className="form-group">
                <label className="form-label">التاريخ</label>
                <input type="date" className="form-input w-full" value={formData.date || ''} onChange={(e) => setFormData({...formData, date: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">العميل</label>
                <select className="form-select w-full" value={formData.customerId || ''} onChange={(e) => handleCustomerChange(Number(e.target.value))}>
                  <option value="">اختر...</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">المبلغ</label>
                <input type="number" className="form-input w-full" value={formData.amount || 0} onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})} />
              </div>
              <div className="form-group">
                <label className="form-label">طريقة الدفع</label>
                <select className="form-select w-full" value={formData.paymentMethod || 'cash'} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value as any})}>
                  <option value="cash">نقدي</option>
                  <option value="cheque">شيك</option>
                  <option value="transfer">تحويل</option>
                </select>
              </div>
              {formData.paymentMethod !== 'cash' && (
                <>
                  <div className="form-group">
                    <label className="form-label">اسم البنك</label>
                    <input type="text" className="form-input w-full" value={formData.bankName || ''} onChange={(e) => setFormData({...formData, bankName: e.target.value})} />
                  </div>
                  {formData.paymentMethod === 'cheque' && (
                    <div className="form-group">
                      <label className="form-label">رقم الشيك</label>
                      <input type="text" className="form-input w-full" value={formData.chequeNo || ''} onChange={(e) => setFormData({...formData, chequeNo: e.target.value})} />
                    </div>
                  )}
                </>
              )}
              <div className="form-group">
                <label className="form-label">الوصف</label>
                <textarea className="form-input w-full" rows={2} value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={handleSave} className="toolbar-btn primary flex-1">حفظ</button>
                <button onClick={() => setIsEditing(false)} className="toolbar-btn flex-1">إلغاء</button>
                <button onClick={handlePrint} className="toolbar-btn">معاينة</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
