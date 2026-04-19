import { useState } from 'react';
import { useToast } from '../components/Toast';

export default function Settings() {
  const { showToast } = useToast();
  
  const [mode, setMode] = useState<'standalone' | 'host' | 'terminal'>('standalone');
  const [ip, setIp] = useState('192.168.1.100');
  const [port, setPort] = useState('8080');
  const [testing, setTesting] = useState(false);

  const handleTestConnection = async () => {
    setTesting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    showToast('محاكاة: الاتصال ناجح', 'success');
    setTesting(false);
  };

  const handleSave = () => {
    showToast('تم حفظ الإعدادات (محاكاة)', 'success');
  };

  const modeLabels: Record<string, string> = {
    standalone: 'وضع مستقل',
    host: 'وضع المضيف',
    terminal: 'وضع الطرفية',
  };

  return (
    <div className="h-full">
      <h2 className="text-xl font-bold mb-4">الإعدادات</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Network Settings */}
        <div className="card">
          <div className="card-header">إعدادات الشبكة</div>
          <div className="space-y-4">
            <div className="form-group">
              <label className="form-label">وضع التشغيل</label>
              <select className="form-select w-full" value={mode} onChange={(e) => setMode(e.target.value as any)}>
                <option value="standalone">وضع مستقل</option>
                <option value="host">وضع المضيف (Host)</option>
                <option value="terminal">وضع الطرفية (Terminal)</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {mode === 'standalone' && 'يعمل على جهاز واحد بدون شبكة'}
                {mode === 'host' && 'يعمل كمخدم رئيسي'}
                {mode === 'terminal' && 'يتصل بجهاز المضيف'}
              </p>
            </div>

            {mode !== 'standalone' && (
              <>
                <div className="form-group">
                  <label className="form-label">عنوان IP</label>
                  <input type="text" className="form-input w-full" value={ip} onChange={(e) => setIp(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">المنفذ (Port)</label>
                  <input type="text" className="form-input w-full" value={port} onChange={(e) => setPort(e.target.value)} />
                </div>
              </>
            )}

            <div className="flex gap-2">
              <button onClick={handleTestConnection} disabled={testing || mode === 'standalone'} className="toolbar-btn">
                {testing ? 'جاري الاختبار...' : 'اختبار الاتصال'}
              </button>
              <button onClick={handleSave} className="toolbar-btn primary">حفظ</button>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="card">
          <div className="card-header">معلومات الشركة</div>
          <div className="space-y-3">
            <div className="form-group">
              <label className="form-label">اسم الشركة</label>
              <input type="text" className="form-input w-full" defaultValue="شركة شحن" />
            </div>
            <div className="form-group">
              <label className="form-label">العنوان</label>
              <input type="text" className="form-input w-full" defaultValue="دمشق - باب مصلى" />
            </div>
            <div className="form-group">
              <label className="form-label">الهاتف</label>
              <input type="text" className="form-input w-full" defaultValue="011-1234567" />
            </div>
          </div>
        </div>

        {/* Printer Settings */}
        <div className="card">
          <div className="card-header">إعدادات الطباعة</div>
          <div className="space-y-3">
            <div className="form-group">
              <label className="form-label">طابعة افتراضية</label>
              <select className="form-select w-full">
                <option>Default Printer</option>
                <option>PDF Printer</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">النسخ</label>
              <input type="number" className="form-input w-full" defaultValue={1} />
            </div>
          </div>
        </div>

        {/* System Info */}
        <div className="card">
          <div className="card-header">معلومات النظام</div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>الإصدار:</span><span>1.0.0</span></div>
            <div className="flex justify-between"><span>تاريخ التثبيت:</span><span>2026-04-01</span></div>
            <div className="flex justify-between"><span>الترخيص:</span><span>تجريبي</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
