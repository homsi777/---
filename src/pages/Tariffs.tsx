import { useState, useEffect } from 'react';
import { mockApi } from '../mock/api';
import { Tariff } from '../types';

export default function Tariffs() {
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTariff, setSelectedTariff] = useState<Tariff | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Tariff>>({
    fromCityId: 1, fromCityName: '', toCityId: 2, toCityName: '', goodsTypeId: 1, goodsTypeName: '', pricePerKg: 0, minimumCharge: 0, validFrom: ''
  });

  useEffect(() => { loadTariffs(); }, []);

  const loadTariffs = async () => {
    setLoading(true);
    try {
      const data = await mockApi.tariffs.getAll();
      setTariffs(data);
    } finally { setLoading(false); }
  };

  const handleNew = () => {
    setSelectedTariff(null);
    setFormData({ fromCityId: 1, fromCityName: 'دمشق', toCityId: 2, toCityName: 'حلب', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', pricePerKg: 0, minimumCharge: 0, validFrom: '' });
    setIsEditing(true);
  };

  const handleEdit = (tariff: Tariff) => {
    setSelectedTariff(tariff);
    setFormData(tariff);
    setIsEditing(true);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">تعريف الأسعار</h2>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden">
        <div className="flex-1 card overflow-auto">
          <div className="toolbar mb-2">
            <button onClick={handleNew} className="toolbar-btn primary">+ جديد</button>
            <button onClick={loadTariffs} className="toolbar-btn">تحميل</button>
          </div>
          
          <table className="data-grid">
            <thead>
              <tr>
                <th>من</th>
                <th>إلى</th>
                <th>نوع البضاعة</th>
                <th>السعر/كغ</th>
                <th>الحد الأدنى</th>
                <th>صالح من</th>
              </tr>
            </thead>
            <tbody>
              {tariffs.map((tariff) => (
                <tr key={tariff.id} className={selectedTariff?.id === tariff.id ? 'selected' : ''} onClick={() => handleEdit(tariff)}>
                  <td>{tariff.fromCityName}</td>
                  <td>{tariff.toCityName}</td>
                  <td>{tariff.goodsTypeName}</td>
                  <td className="text-left">{tariff.pricePerKg.toLocaleString()}</td>
                  <td className="text-left">{tariff.minimumCharge.toLocaleString()}</td>
                  <td>{tariff.validFrom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isEditing && (
          <div className="w-80 card overflow-auto">
            <div className="card-header">{selectedTariff ? 'تعديل سعر' : 'سعر جديد'}</div>
            <div className="space-y-3">
              <div className="form-group">
                <label className="form-label">من مدينة</label>
                <input type="text" className="form-input w-full" value={formData.fromCityName || ''} onChange={(e) => setFormData({...formData, fromCityName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">إلى مدينة</label>
                <input type="text" className="form-input w-full" value={formData.toCityName || ''} onChange={(e) => setFormData({...formData, toCityName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">نوع البضاعة</label>
                <input type="text" className="form-input w-full" value={formData.goodsTypeName || ''} onChange={(e) => setFormData({...formData, goodsTypeName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">السعر للكيلو</label>
                <input type="number" className="form-input w-full" value={formData.pricePerKg || 0} onChange={(e) => setFormData({...formData, pricePerKg: Number(e.target.value)})} />
              </div>
              <div className="form-group">
                <label className="form-label">الحد الأدنى</label>
                <input type="number" className="form-input w-full" value={formData.minimumCharge || 0} onChange={(e) => setFormData({...formData, minimumCharge: Number(e.target.value)})} />
              </div>
              <div className="form-group">
                <label className="form-label">صالح من</label>
                <input type="date" className="form-input w-full" value={formData.validFrom || ''} onChange={(e) => setFormData({...formData, validFrom: e.target.value})} />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsEditing(false)} className="toolbar-btn primary flex-1">حفظ</button>
                <button onClick={() => setIsEditing(false)} className="toolbar-btn flex-1">إلغاء</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
