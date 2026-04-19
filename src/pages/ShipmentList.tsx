import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../mock/api';
import { Shipment, SHIPMENT_STATUS_LABELS, SHIPMENT_STATUS_COLORS } from '../types';

export default function ShipmentList() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    destination: '',
    dateFrom: '',
    dateTo: '',
  });

  useEffect(() => {
    loadShipments();
  }, []);

  const loadShipments = async () => {
    setLoading(true);
    try {
      const data = await mockApi.shipments.getAll();
      setShipments(data);
    } finally {
      setLoading(false);
    }
  };

  const filteredShipments = shipments.filter(s => {
    if (filters.search && !s.shipmentNo.includes(filters.search) && !s.senderName.includes(filters.search) && !s.receiverName.includes(filters.search)) return false;
    if (filters.status && s.status !== filters.status) return false;
    if (filters.destination && s.destinationName !== filters.destination) return false;
    return true;
  });

  const handleRowClick = (shipment: Shipment) => {
    navigate(`/shipment-entry/${shipment.id}`);
  };

  const statusCounts = shipments.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">قائمة الشحنات</h2>
        <button onClick={loadShipments} className="toolbar-btn">تحميل</button>
      </div>

      {/* Status Summary */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {Object.entries(SHIPMENT_STATUS_LABELS).map(([status, label]) => (
          <button
            key={status}
            onClick={() => setFilters({ ...filters, status: filters.status === status ? '' : status })}
            className={`px-3 py-1 rounded text-sm ${filters.status === status ? 'ring-2 ring-primary' : ''} ${SHIPMENT_STATUS_COLORS[status as keyof typeof SHIPMENT_STATUS_COLORS]}`}
          >
            {label}: {statusCounts[status] || 0}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="flex gap-4 flex-wrap">
          <input
            type="text"
            placeholder="بحث برقم الشحنة أو الاسم..."
            className="form-input flex-1 min-w-[200px]"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <input
            type="date"
            className="form-input"
            placeholder="من"
            value={filters.dateFrom}
            onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
          />
          <input
            type="date"
            className="form-input"
            placeholder="إلى"
            value={filters.dateTo}
            onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
          />
          <button onClick={() => setFilters({ search: '', status: '', destination: '', dateFrom: '', dateTo: '' })} className="toolbar-btn">مسح</button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 card overflow-auto">
        <table className="data-grid">
          <thead>
            <tr>
              <th>رقم الشحنة</th>
              <th>التاريخ</th>
              <th>الفرع</th>
              <th>المرسل</th>
              <th>المستلم</th>
              <th>الوجهة</th>
              <th>الوزن</th>
              <th>المجموع</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {filteredShipments.map((shipment) => (
              <tr
                key={shipment.id}
                className="cursor-pointer"
                onClick={() => handleRowClick(shipment)}
              >
                <td>{shipment.shipmentNo}</td>
                <td>{shipment.date}</td>
                <td>{shipment.branchName}</td>
                <td>{shipment.senderName}</td>
                <td>{shipment.receiverName}</td>
                <td>{shipment.destinationName}</td>
                <td className="text-left">{shipment.weight} كغ</td>
                <td className="text-left">{shipment.total.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${SHIPMENT_STATUS_COLORS[shipment.status]}`}>
                    {SHIPMENT_STATUS_LABELS[shipment.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-2 text-sm text-gray-600 border-t">
          إجمالي السجلات: {filteredShipments.length}
        </div>
      </div>
    </div>
  );
}
