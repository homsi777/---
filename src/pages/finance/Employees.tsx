import { useState } from 'react';

interface Employee {
  id: number;
  code: string;
  name: string;
  phone: string;
  email: string;
  position: string;
  department: string;
  salary: number;
  hireDate: string;
  status: string;
  branchName: string;
}

const mockEmployees: Employee[] = [
  { id: 1, code: 'EMP-001', name: 'أحمد محمد الحلبي', phone: '0933123456', email: 'ahmed@company.com', position: 'سائق', department: 'النقل', salary: 250000, hireDate: '2024-01-15', status: 'نشط', branchName: 'دمشق' },
  { id: 2, code: 'EMP-002', name: 'خالد سعيد الخطيب', phone: '0944123456', email: 'khaled@company.com', position: 'سائق', department: 'النقل', salary: 220000, hireDate: '2024-02-01', status: 'نشط', branchName: 'دمشق' },
  { id: 3, code: 'EMP-003', name: 'سعيد كامل الأحمد', phone: '0955123456', email: 'saeed@company.com', position: 'سائق', department: 'النقل', salary: 200000, hireDate: '2024-03-10', status: 'نشط', branchName: 'حلب' },
  { id: 4, code: 'EMP-004', name: 'محمد علي الموسوي', phone: '0966123456', email: 'mohamed@company.com', position: 'سائق', department: 'النقل', salary: 180000, hireDate: '2024-04-05', status: 'نشط', branchName: 'حلب' },
  { id: 5, code: 'EMP-005', name: 'عمر خالدSyri', phone: '0977123456', email: 'omar@company.com', position: 'أمين الصندوق', department: 'المالية', salary: 300000, hireDate: '2023-11-01', status: 'نشط', branchName: 'دمشق' },
  { id: 6, code: 'EMP-006', name: 'ابراهيم محمد', phone: '0988123456', email: 'brahim@company.com', position: 'سائق', department: 'النقل', salary: 190000, hireDate: '2024-05-20', status: 'إجازة', branchName: 'حمص' },
  { id: 7, code: 'EMP-007', name: 'كمال عبدالقادر', phone: '0999123456', email: 'kamal@company.com', position: 'سائق', department: 'النقل', salary: 210000, hireDate: '2024-06-01', status: 'نشط', branchName: 'اللاذقية' },
  { id: 8, code: 'EMP-008', name: 'رامي ناصر', phone: '0911111111', email: 'rami@company.com', position: 'مدير فرع', department: 'الإدارة', salary: 500000, hireDate: '2023-06-01', status: 'نشط', branchName: 'دمشق' },
];

const positions = ['سائق', 'مدير فرع', 'أمين الصندوق', 'مشرف', 'موظف', 'مساعد سائق'];
const departments = ['النقل', 'المالية', 'الإدارة', 'العمليات', 'خدمة العملاء'];
const statuses = ['نشط', 'إجازة', 'مغيب', 'خارج الخدمة'];

export default function FinanceEmployees() {
  const [employees] = useState<Employee[]>(mockEmployees);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    phone: '',
    email: '',
    position: '',
    department: '',
    salary: 0,
    hireDate: new Date().toISOString().split('T')[0],
    status: 'نشط',
    branchName: 'دمشق',
  });

  const filteredEmployees = employees.filter(emp => {
    if (searchTerm && !emp.name.includes(searchTerm) && !emp.code.includes(searchTerm)) return false;
    if (statusFilter && emp.status !== statusFilter) return false;
    return true;
  });

  const totalSalaries = employees.filter(e => e.status === 'نشط').reduce((sum, e) => sum + e.salary, 0);
  const activeEmployees = employees.filter(e => e.status === 'نشط').length;

  const handleSave = () => {
    alert('تم إضافة الموظف بنجاح');
    setShowForm(false);
  };

  const statusColors: Record<string, string> = {
    'نشط': 'bg-green-100 text-green-800',
    'إجازة': 'bg-yellow-100 text-yellow-800',
    'مغيب': 'bg-orange-100 text-orange-800',
    'خارج الخدمة': 'bg-red-100 text-red-800',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">الموظفين</h2>
        <div className="flex gap-2">
          <button onClick={() => setShowForm(!showForm)} className="toolbar-btn primary">+ إضافة موظف</button>
          <button className="toolbar-btn">طباعة</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{employees.length}</div>
          <div className="stat-label">إجمالي الموظفين</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeEmployees}</div>
          <div className="stat-label">نشط</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalSalaries.toLocaleString()}</div>
          <div className="stat-label">إجمالي الرواتب الشهرية</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{employees.filter(e => e.status !== 'نشط').length}</div>
          <div className="stat-label">غير نشط</div>
        </div>
      </div>

      {/* Add Employee Form */}
      {showForm && (
        <div className="card">
          <div className="card-header">إضافة موظف جديد</div>
          <div className="grid grid-cols-4 gap-4">
            <div className="form-group">
              <label className="form-label">الاسم الكامل</label>
              <input 
                type="text" 
                className="form-input w-full" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="الاسم الثلاثي"
              />
            </div>
            <div className="form-group">
              <label className="form-label">رقم الهاتف</label>
              <input 
                type="text" 
                className="form-input w-full" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                placeholder="09xxxxxxxx"
              />
            </div>
            <div className="form-group">
              <label className="form-label">البريد الإلكتروني</label>
              <input 
                type="email" 
                className="form-input w-full" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                placeholder="email@company.com"
              />
            </div>
            <div className="form-group">
              <label className="form-label">المسمى الوظيفي</label>
              <select 
                className="form-select w-full" 
                value={formData.position}
                onChange={e => setFormData({...formData, position: e.target.value})}
              >
                <option value="">اختر...</option>
                {positions.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">القسم</label>
              <select 
                className="form-select w-full" 
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
              >
                <option value="">اختر...</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">الراتب الشهري</label>
              <input 
                type="number" 
                className="form-input w-full" 
                value={formData.salary}
                onChange={e => setFormData({...formData, salary: Number(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">تاريخ التعيين</label>
              <input 
                type="date" 
                className="form-input w-full" 
                value={formData.hireDate}
                onChange={e => setFormData({...formData, hireDate: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">الفرع</label>
              <select 
                className="form-select w-full" 
                value={formData.branchName}
                onChange={e => setFormData({...formData, branchName: e.target.value})}
              >
                <option value="دمشق">دمشق</option>
                <option value="حلب">حلب</option>
                <option value="حمص">حمص</option>
                <option value="اللاذقية">اللاذقية</option>
              </select>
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
          <input 
            type="text" 
            placeholder="بحث بالاسم أو الكود..." 
            className="form-input flex-1" 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select 
            className="form-select" 
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="">كل الحالات</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Employees Table */}
      <div className="card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>الكود</th>
              <th>الاسم</th>
              <th>الهاتف</th>
              <th>البريد</th>
              <th>المسمى</th>
              <th>القسم</th>
              <th>الراتب</th>
              <th>تاريخ التعيين</th>
              <th>الفرع</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.code}</td>
                <td>{emp.name}</td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>
                <td>{emp.position}</td>
                <td>{emp.department}</td>
                <td className="text-left">{emp.salary.toLocaleString()}</td>
                <td>{emp.hireDate}</td>
                <td>{emp.branchName}</td>
                <td><span className={`status-badge ${statusColors[emp.status]}`}>{emp.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}