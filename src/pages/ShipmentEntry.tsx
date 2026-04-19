import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockApi } from '../mock/api';
import { Shipment, ShipmentStatus, Branch, City, GoodsType, Customer, Vehicle, Driver, SHIPMENT_STATUS_LABELS, SHIPMENT_STATUS_COLORS } from '../types';
import { useToast } from '../components/Toast';
import AutocompleteInput from '../components/AutocompleteInput';

const STATUS_OPTIONS: ShipmentStatus[] = ['draft', 'confirmed', 'loaded', 'in_transit', 'arrived', 'ready_delivery', 'delivered', 'returned', 'cancelled'];

export default function ShipmentEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [branches, setBranches] = useState<Branch[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [goodsTypes, setGoodsTypes] = useState<GoodsType[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState<Partial<Shipment>>({
    shipmentNo: '',
    date: new Date().toISOString().split('T')[0],
    branchId: 1,
    branchName: 'دمشق',
    status: 'draft',
    senderId: 0,
    senderName: '',
    senderPhone: '',
    receiverId: 0,
    receiverName: '',
    receiverPhone: '',
    destinationId: 0,
    destinationName: '',
    goodsTypeId: 0,
    goodsTypeName: '',
    quantity: undefined,
    weight: undefined,
    volume: undefined,
    freightCharge: undefined,
    transferFee: undefined,
    additionalCharges: undefined,
    discount: undefined,
    total: 0,
    paymentMethod: 'cash',
    deliveryType: 'door',
    notes: '',
  });

  useEffect(() => {
    loadData();
    if (id) loadShipment(Number(id));
  }, [id]);

  const loadData = async () => {
    const [branchesData, citiesData, goodsTypesData, customersData, vehiclesData, driversData] = await Promise.all([
      mockApi.branches.getAll(),
      mockApi.cities.getAll(),
      mockApi.goodsTypes.getAll(),
      mockApi.customers.getAll(),
      mockApi.vehicles.getAll(),
      mockApi.drivers.getAll(),
    ]);
    setBranches(branchesData);
    setCities(citiesData);
    setGoodsTypes(goodsTypesData);
    setCustomers(customersData);
    setVehicles(vehiclesData);
    setDrivers(driversData);
  };

  const loadShipment = async (shipmentId: number) => {
    setLoading(true);
    try {
      const shipment = await mockApi.shipments.getById(shipmentId);
      if (shipment) setFormData(shipment);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    const total = (formData.freightCharge || 0) + (formData.transferFee || 0) + (formData.additionalCharges || 0) - (formData.discount || 0);
    setFormData(prev => ({ ...prev, total }));
  };

  useEffect(() => {
    calculateTotal();
  }, [formData.freightCharge, formData.transferFee, formData.additionalCharges, formData.discount]);

  const handleSenderChange = (senderId: number) => {
    const sender = customers.find(c => c.id === senderId);
    if (sender) {
      setFormData(prev => ({
        ...prev,
        senderId: sender.id,
        senderName: sender.name,
        senderPhone: sender.phone,
      }));
    }
  };

  const handleReceiverChange = (receiverId: number) => {
    const receiver = customers.find(c => c.id === receiverId);
    if (receiver) {
      setFormData(prev => ({
        ...prev,
        receiverId: receiver.id,
        receiverName: receiver.name,
        receiverPhone: receiver.phone,
      }));
    }
  };

  const handleDestinationChange = (destinationId: number) => {
    const city = cities.find(c => c.id === destinationId);
    if (city) {
      setFormData(prev => ({
        ...prev,
        destinationId: city.id,
        destinationName: city.name,
      }));
    }
  };

  const handleGoodsTypeChange = (goodsTypeId: number) => {
    const goodsType = goodsTypes.find(g => g.id === goodsTypeId);
    if (goodsType) {
      setFormData(prev => ({
        ...prev,
        goodsTypeId: goodsType.id,
        goodsTypeName: goodsType.name,
      }));
    }
  };

  const handleAddSender = async (name: string) => {
    const newSender = await mockApi.customers.create({
      name,
      phone: formData.senderPhone || '',
      customerType: 'sender',
      address: '',
      balance: 0,
      creditLimit: 0,
      notes: '',
    });
    setCustomers(prev => [...prev, newSender]);
    setFormData(prev => ({
      ...prev,
      senderId: newSender.id,
      senderName: newSender.name,
    }));
    showToast(`تم إضافة المرسل: ${newSender.name}`, 'success');
  };

  const handleAddReceiver = async (name: string) => {
    const newReceiver = await mockApi.customers.create({
      name,
      phone: formData.receiverPhone || '',
      customerType: 'receiver',
      address: '',
      balance: 0,
      creditLimit: 0,
      notes: '',
    });
    setCustomers(prev => [...prev, newReceiver]);
    setFormData(prev => ({
      ...prev,
      receiverId: newReceiver.id,
      receiverName: newReceiver.name,
    }));
    showToast(`تم إضافة المستلم: ${newReceiver.name}`, 'success');
  };

  const handleAddGoodsType = async (name: string) => {
    const newGoodsType = await mockApi.goodsTypes.create({
      name,
      description: '',
    });
    setGoodsTypes(prev => [...prev, newGoodsType]);
    setFormData(prev => ({
      ...prev,
      goodsTypeId: newGoodsType.id,
      goodsTypeName: newGoodsType.name,
    }));
    showToast(`تم إضافة نوع البضاعة: ${newGoodsType.name}`, 'success');
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (id) {
        await mockApi.shipments.update(Number(id), formData);
        showToast('تم حفظ الشحنة بنجاح', 'success');
      } else {
        const newShipment = await mockApi.shipments.create(formData);
        showToast('تم إنشاء الشحنة بنجاح', 'success');
        navigate(`/shipment-entry/${newShipment.id}`);
      }
    } catch {
      showToast('حدث خطأ أثناء الحفظ', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePrint = () => {
    if (!formData.shipmentNo) {
      showToast('يجب حفظ الشحنة أولاً للطباعة', 'error');
      return;
    }
    const printWindow = window.open('', '_blank', 'width=400,height=500');
    if (!printWindow) return;
    
    const html = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>صاقة شحنة - ${formData.shipmentNo}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 20px; }
          .label {
            border: 3px solid #000;
            padding: 15px;
            width: 300px;
            margin: 0 auto;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #000;
            padding-bottom: 10px;
            margin-bottom: 10px;
          }
          .company-name {
            font-size: 18px;
            font-weight: bold;
          }
          .shipment-no {
            font-size: 14px;
            margin-top: 5px;
          }
          .row {
            display: flex;
            justify-content: space-between;
            margin: 8px 0;
            font-size: 14px;
          }
          .label-field {
            font-weight: bold;
          }
          .footer {
            border-top: 2px solid #000;
            padding-top: 10px;
            margin-top: 10px;
            text-align: center;
            font-size: 12px;
          }
          @media print {
            body { margin: 0; padding: 0; }
            .label { border: 3px solid #000; }
          }
        </style>
      </head>
      <body>
        <div class="label">
          <div class="header">
            <div class="company-name">شركة الشحن والنقل</div>
            <div class="shipment-no">رقم الشحنة: ${formData.shipmentNo}</div>
          </div>
          <div class="row">
            <span class="label-field">المرسل:</span>
            <span>${formData.senderName || '-'}</span>
          </div>
          <div class="row">
            <span class="label-field">هاتف المرسل:</span>
            <span>${formData.senderPhone || '-'}</span>
          </div>
          <div class="row">
            <span class="label-field">المستلم:</span>
            <span>${formData.receiverName || '-'}</span>
          </div>
          <div class="row">
            <span class="label-field">هاتف المستلم:</span>
            <span>${formData.receiverPhone || '-'}</span>
          </div>
          <div class="row">
            <span class="label-field">الوجهة:</span>
            <span>${formData.destinationName || '-'}</span>
          </div>
          <div class="row">
            <span class="label-field">نوع البضاعة:</span>
            <span>${formData.goodsTypeName || '-'}</span>
          </div>
          <div class="row">
            <span class="label-field">الكمية:</span>
            <span>${formData.quantity || 0}</span>
          </div>
          <div class="row">
            <span class="label-field">الوزن:</span>
            <span>${formData.weight || 0} كغ</span>
          </div>
          <div class="row">
            <span class="label-field">المجموع:</span>
            <span>${formData.total?.toLocaleString() || 0} ل.س</span>
          </div>
          <div class="footer">
            تاريخ الشحن: ${formData.date}
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          };
        </script>
      </body>
      </html>
    `;
    
    printWindow.document.write(html);
    printWindow.document.close();
  };

  const handleNew = () => {
    navigate('/shipment-entry');
    setFormData({
      shipmentNo: '',
      date: new Date().toISOString().split('T')[0],
      branchId: 1,
      branchName: 'دمشق',
      status: 'draft',
      senderId: 0,
      senderName: '',
      senderPhone: '',
      receiverId: 0,
      receiverName: '',
      receiverPhone: '',
      destinationId: 0,
      destinationName: '',
      goodsTypeId: 0,
      goodsTypeName: '',
      quantity: undefined,
      weight: undefined,
      volume: undefined,
      freightCharge: undefined,
      transferFee: undefined,
      additionalCharges: undefined,
      discount: undefined,
      total: 0,
      paymentMethod: 'cash',
      deliveryType: 'door',
      notes: '',
    });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">جاري التحميل...</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">إدخال شحنة</h2>
        <div className="flex gap-2">
          <button onClick={handleNew} className="toolbar-btn primary">+ جديد</button>
          <button onClick={handleSave} disabled={saving} className="toolbar-btn success">{saving ? 'جاري الحفظ...' : 'حفظ'}</button>
          <button onClick={handlePrint} className="toolbar-btn">طباعة</button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {/* Header Section */}
        <div className="card mb-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">رقم الشحنة</label>
              <input type="text" className="form-input w-full bg-gray-100" value={formData.shipmentNo || ''} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">التاريخ</label>
              <input 
                id="field-date"
                type="text"
                className="form-input w-full" 
                value={formData.date || ''} 
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-sender')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">الفرع</label>
              <select className="form-select w-full" value={formData.branchId || 1} onChange={(e) => {
                const branch = branches.find(b => b.id === Number(e.target.value));
                setFormData({...formData, branchId: Number(e.target.value), branchName: branch?.name || ''});
              }}>
                {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">الحالة</label>
              <select className="form-select w-full" value={formData.status || 'draft'} onChange={(e) => setFormData({...formData, status: e.target.value as ShipmentStatus})}>
                {STATUS_OPTIONS.map(status => (
                  <option key={status} value={status}>{SHIPMENT_STATUS_LABELS[status]}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sender & Receiver Section */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="card">
            <div className="card-header">المرسل</div>
            <div className="space-y-3">
              <AutocompleteInput
                id="field-sender"
                value={formData.senderName || ''}
                onChange={(value) => setFormData({...formData, senderName: value})}
                onSelect={(item) => handleSenderChange(item.id)}
                onAddNew={handleAddSender}
                items={customers.filter(c => c.customerType === 'sender' || c.customerType === 'both').map(c => ({ id: c.id, name: c.name }))}
                placeholder="اختر أو اكتب اسم المرسل..."
                label="اختر المرسل"
                nextFieldId="field-sender-phone"
              />
              <div className="form-group">
                <label className="form-label">الاسم</label>
                <input type="text" className="form-input w-full" value={formData.senderName || ''} onChange={(e) => setFormData({...formData, senderName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">الهاتف</label>
                <input 
                  id="field-sender-phone"
                  type="text" 
                  className="form-input w-full" 
                  value={formData.senderPhone || ''} 
                  onChange={(e) => setFormData({...formData, senderPhone: e.target.value})}
                  onFocus={(e) => e.target.select()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      document.getElementById('field-receiver')?.focus();
                    }
                  }}
                />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">المستلم</div>
            <div className="space-y-3">
              <AutocompleteInput
                id="field-receiver"
                value={formData.receiverName || ''}
                onChange={(value) => setFormData({...formData, receiverName: value})}
                onSelect={(item) => handleReceiverChange(item.id)}
                onAddNew={handleAddReceiver}
                items={customers.filter(c => c.customerType === 'receiver' || c.customerType === 'both').map(c => ({ id: c.id, name: c.name }))}
                placeholder="اختر أو اكتب اسم المستلم..."
                label="اختر المستلم"
                nextFieldId="field-receiver-phone"
              />
              <div className="form-group">
                <label className="form-label">الاسم</label>
                <input type="text" className="form-input w-full" value={formData.receiverName || ''} onChange={(e) => setFormData({...formData, receiverName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">الهاتف</label>
                <input 
                  id="field-receiver-phone"
                  type="text" 
                  className="form-input w-full" 
                  value={formData.receiverPhone || ''} 
                  onChange={(e) => setFormData({...formData, receiverPhone: e.target.value})}
                  onFocus={(e) => e.target.select()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      document.getElementById('field-destination')?.focus();
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Goods & Destination Section */}
        <div className="card mb-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">الوجهة</label>
              <select 
                id="field-destination"
                className="form-select w-full" 
                value={formData.destinationId || ''} 
                onChange={(e) => handleDestinationChange(Number(e.target.value))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-goods-type')?.focus();
                  }
                }}
              >
                <option value="">اختر...</option>
                {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">نوع البضاعة</label>
              <AutocompleteInput
                id="field-goods-type"
                value={formData.goodsTypeName || ''}
                onChange={(value) => setFormData({...formData, goodsTypeName: value})}
                onSelect={(item) => handleGoodsTypeChange(item.id)}
                onAddNew={handleAddGoodsType}
                items={goodsTypes.map(g => ({ id: g.id, name: g.name }))}
                placeholder="اختر أو اكتب نوع البضاعة..."
                nextFieldId="field-quantity"
              />
            </div>
            <div className="form-group">
              <label className="form-label">الكمية</label>
              <input 
                id="field-quantity"
                type="number"
                step="0.01"
                className="form-input w-full" 
                value={formData.quantity ?? ''} 
                onChange={(e) => setFormData({...formData, quantity: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-weight')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">الوزن (كغ)</label>
              <input 
                id="field-weight"
                type="number"
                step="0.01"
                className="form-input w-full" 
                value={formData.weight ?? ''} 
                onChange={(e) => setFormData({...formData, weight: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-freight')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">الحجم (م³)</label>
              <input 
                type="number"
                step="0.01"
                className="form-input w-full" 
                value={formData.volume ?? ''} 
                onChange={(e) => setFormData({...formData, volume: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
              />
            </div>
            <div className="form-group">
              <label className="form-label">مبلغ الشحن</label>
              <input 
                id="field-freight"
                type="number"
                step="1"
                className="form-input w-full" 
                value={formData.freightCharge ?? ''} 
                onChange={(e) => setFormData({...formData, freightCharge: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-transfer')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">رسوم التحويل</label>
              <input 
                id="field-transfer"
                type="number"
                step="1"
                className="form-input w-full" 
                value={formData.transferFee ?? ''} 
                onChange={(e) => setFormData({...formData, transferFee: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-additional')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">رسوم إضافية</label>
              <input 
                id="field-additional"
                type="number"
                step="1"
                className="form-input w-full" 
                value={formData.additionalCharges ?? ''} 
                onChange={(e) => setFormData({...formData, additionalCharges: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-discount')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">الخصم</label>
              <input 
                id="field-discount"
                type="number"
                step="1"
                className="form-input w-full" 
                value={formData.discount ?? ''} 
                onChange={(e) => setFormData({...formData, discount: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-payment')?.focus();
                  }
                }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">المجموع</label>
              <input type="number" className="form-input w-full bg-gray-200 font-bold" value={formData.total || 0} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">طريقة الدفع</label>
              <select 
                id="field-payment"
                className="form-select w-full" 
                value={formData.paymentMethod || 'cash'} 
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value as any})}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-delivery')?.focus();
                  }
                }}
              >
                <option value="cash">نقدي</option>
                <option value="credit">آجل</option>
                <option value="prepaid">مدفوع مسبقاً</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">نوع التسليم</label>
              <select 
                id="field-delivery"
                className="form-select w-full" 
                value={formData.deliveryType || 'door'} 
                onChange={(e) => setFormData({...formData, deliveryType: e.target.value as any})}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-vehicle')?.focus();
                  }
                }}
              >
                <option value="door">باب إلى باب</option>
                <option value="branch">من الفرع</option>
              </select>
            </div>
          </div>
        </div>

        {/* Vehicle & Driver Section */}
        <div className="card mb-4">
          <div className="card-header">المركبة والسائق</div>
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">المركبة</label>
              <select 
                id="field-vehicle"
                className="form-select w-full" 
                value={formData.vehicleId || ''} 
                onChange={(e) => setFormData({...formData, vehicleId: Number(e.target.value)})}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-driver')?.focus();
                  }
                }}
              >
                <option value="">اختر...</option>
                {vehicles.filter(v => v.isActive).map(v => <option key={v.id} value={v.id}>{v.plateNumber}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">السائق</label>
              <select 
                id="field-driver"
                className="form-select w-full" 
                value={formData.driverId || ''} 
                onChange={(e) => setFormData({...formData, driverId: Number(e.target.value)})}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('field-notes')?.focus();
                  }
                }}
              >
                <option value="">اختر...</option>
                {drivers.filter(d => d.isActive).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="card">
          <div className="card-header">ملاحظات</div>
          <textarea 
              id="field-notes"
              className="form-input w-full" 
              rows={3} 
              value={formData.notes || ''} 
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
        </div>
      </div>
    </div>
  );
}
