import { useState } from 'react';
import { mockShipments, mockReceiptVouchers, mockManifests, mockCustomers } from '../mock/api';

type PrintTemplate = 'shipment' | 'manifest' | 'receipt' | 'customer-statement' | '80mm-receipt';

export default function PrintPreview() {
  const [selectedTemplate, setSelectedTemplate] = useState<PrintTemplate>('shipment');
  const shipment = mockShipments[0];
  const receipt = mockReceiptVouchers[0];
  const manifest = mockManifests[0];
  const customer = mockCustomers[0];

  const templates = [
    { id: 'shipment', label: 'إشعار شحنة A4' },
    { id: 'manifest', label: 'Manifest A4' },
    { id: 'receipt', label: 'سند قبض A4' },
    { id: 'customer-statement', label: 'كشف حساب عميل A4' },
    { id: '80mm-receipt', label: 'إيصال 80mm' },
  ];

  const renderShipmentA4 = () => (
    <div className="print-preview">
      <div className="print-header">
        <div className="print-title">شركة شحن</div>
        <div className="print-subtitle">إشعار شحنة / بوليصة الشحن</div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <div><strong>رقم الشحنة:</strong> {shipment.shipmentNo}</div>
          <div><strong>التاريخ:</strong> {shipment.date}</div>
          <div><strong>الفرع:</strong> {shipment.branchName}</div>
        </div>
        <div className="text-left">
          <div><strong>المرسل:</strong> {shipment.senderName}</div>
          <div><strong>الهاتف:</strong> {shipment.senderPhone}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <div><strong>المستلم:</strong> {shipment.receiverName}</div>
          <div><strong>الهاتف:</strong> {shipment.receiverPhone}</div>
        </div>
        <div className="text-left">
          <div><strong>الوجهة:</strong> {shipment.destinationName}</div>
          <div><strong>نوع البضاعة:</strong> {shipment.goodsTypeName}</div>
        </div>
      </div>

      <table className="print-table mb-4">
        <thead>
          <tr>
            <th>الكمية</th>
            <th>الوزن</th>
            <th>الحجم</th>
            <th>رسوم الشحن</th>
            <th>رسوم التحويل</th>
            <th>المجموع</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{shipment.quantity}</td>
            <td>{shipment.weight} كغ</td>
            <td>{shipment.volume} م³</td>
            <td>{shipment.freightCharge.toLocaleString()}</td>
            <td>{shipment.transferFee.toLocaleString()}</td>
            <td className="font-bold">{shipment.total.toLocaleString()}</td>
          </tr>
        </tbody>
      </table>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div><strong>طريقة الدفع:</strong> {shipment.paymentMethod === 'cash' ? 'نقدي' : shipment.paymentMethod === 'credit' ? 'آجل' : 'مدفوع مسبقاً'}</div>
        <div><strong>نوع التسليم:</strong> {shipment.deliveryType === 'door' ? 'باب إلى باب' : 'من الفرع'}</div>
      </div>

      {shipment.notes && <div className="mb-4 text-sm"><strong>ملاحظات:</strong> {shipment.notes}</div>}

      <div className="print-footer">
        <div>التوقيع: _______________</div>
        <div>الختم</div>
      </div>
    </div>
  );

  const renderManifestA4 = () => (
    <div className="print-preview">
      <div className="print-header">
        <div className="print-title">شركة شحن</div>
        <div className="print-subtitle">Manifest - قائمة الشحنات</div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div><strong>رقم Manifest:</strong> {manifest.manifestNo}</div>
        <div><strong>التاريخ:</strong> {manifest.date}</div>
        <div><strong>المركبة:</strong> {manifest.vehiclePlate}</div>
        <div><strong>السائق:</strong> {manifest.driverName}</div>
        <div className="col-span-2"><strong>المسار:</strong> {manifest.route}</div>
      </div>

      <table className="print-table mb-4">
        <thead>
          <tr>
            <th>م</th>
            <th>رقم الشحنة</th>
            <th>المرسل</th>
            <th>المستلم</th>
            <th>الوجهة</th>
            <th>الوزن</th>
          </tr>
        </thead>
        <tbody>
          {shipment && (
            <tr>
              <td>1</td>
              <td>{shipment.shipmentNo}</td>
              <td>{shipment.senderName}</td>
              <td>{shipment.receiverName}</td>
              <td>{shipment.destinationName}</td>
              <td>{shipment.weight}</td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={4} className="text-left font-bold">الإجمالي</td>
            <td className="font-bold">{manifest.totalShipments}</td>
            <td className="font-bold">{manifest.totalWeight}</td>
          </tr>
        </tfoot>
      </table>

      <div className="print-footer">
        <div>توقيع السائق: _______________</div>
        <div>توقيع المشرف: _______________</div>
      </div>
    </div>
  );

  const renderReceiptA4 = () => (
    <div className="print-preview">
      <div className="print-header">
        <div className="print-title">شركة شحن</div>
        <div className="print-subtitle">سند قبض</div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div><strong>رقم السند:</strong> {receipt.voucherNo}</div>
        <div><strong>التاريخ:</strong> {receipt.date}</div>
        <div><strong>اسم العميل:</strong> {receipt.customerName}</div>
        <div><strong>طريقة الدفع:</strong> {receipt.paymentMethod === 'cash' ? 'نقدي' : receipt.paymentMethod === 'transfer' ? 'تحويل' : 'شيك'}</div>
      </div>

      <div className="mb-4 text-sm">
        <strong>المبلغ:</strong> {receipt.amount.toLocaleString()} ل.س
      </div>

      <div className="mb-4 text-sm">
        <strong>والمبلغ كتابة:</strong> {receipt.amount.toLocaleString()} فقط لاغير
      </div>

      <div className="mb-4 text-sm">
        <strong>الوصف:</strong> {receipt.description}
      </div>

      <div className="print-footer">
        <div>توقيع المستلم: _______________</div>
        <div>الختم والتوقيع</div>
      </div>
    </div>
  );

  const renderCustomerStatement = () => (
    <div className="print-preview">
      <div className="print-header">
        <div className="print-title">شركة شحن</div>
        <div className="print-subtitle">كشف حساب عميل</div>
      </div>

      <div className="mb-4 text-sm">
        <div><strong>اسم العميل:</strong> {customer.name}</div>
        <div><strong>الكود:</strong> {customer.code}</div>
        <div><strong>العنوان:</strong> {customer.address}</div>
      </div>

      <table className="print-table mb-4">
        <thead>
          <tr>
            <th>التاريخ</th>
            <th>رقم المستند</th>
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

      <div className="print-footer">
        <div>تاريخ الكشف: {new Date().toLocaleDateString('ar')}</div>
      </div>
    </div>
  );

  const render80mm = () => (
    <div className="print-preview-80mm">
      <div className="text-center border-b border-black pb-2 mb-2">
        <div className="font-bold">شركة شحن</div>
        <div className="text-sm">إيصال استلام</div>
      </div>

      <div className="text-sm mb-2">
        <div>رقم: {shipment.shipmentNo}</div>
        <div>التاريخ: {shipment.date}</div>
        <div>المرسل: {shipment.senderName}</div>
        <div>المستلم: {shipment.receiverName}</div>
        <div>الوجهة: {shipment.destinationName}</div>
      </div>

      <table className="w-full text-sm mb-2">
        <tr><td>الكمية:</td><td>{shipment.quantity}</td></tr>
        <tr><td>الوزن:</td><td>{shipment.weight} كغ</td></tr>
        <tr><td>المجموع:</td><td>{shipment.total.toLocaleString()}</td></tr>
      </table>

      <div className="text-center text-sm mt-4 pt-2 border-t border-black">
        شكراً لتعاملكم معنا
      </div>
    </div>
  );

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'shipment': return renderShipmentA4();
      case 'manifest': return renderManifestA4();
      case 'receipt': return renderReceiptA4();
      case 'customer-statement': return renderCustomerStatement();
      case '80mm-receipt': return render80mm();
      default: return null;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">معاينة الطباعة</h2>
      </div>

      <div className="flex gap-4 flex-1 overflow-hidden">
        <div className="w-64 card overflow-auto">
          <div className="card-header">اختر النموذج</div>
          <div className="space-y-1">
            {templates.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTemplate(t.id as PrintTemplate)}
                className={`w-full text-right px-3 py-2 rounded ${selectedTemplate === t.id ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-gray-200 p-4">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
}
