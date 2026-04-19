export interface Branch {
  id: number;
  code: string;
  name: string;
  nameEn: string;
  address: string;
  phone: string;
}

export interface Customer {
  id: number;
  code: string;
  name: string;
  phone: string;
  address: string;
  customerType: 'sender' | 'receiver' | 'both';
  balance: number;
  creditLimit: number;
  notes: string;
  createdAt: string;
}

export interface City {
  id: number;
  code: string;
  name: string;
  region: string;
  hasBranch: boolean;
}

export interface GoodsType {
  id: number;
  code: string;
  name: string;
  description: string;
}

export interface Driver {
  id: number;
  code: string;
  name: string;
  phone: string;
  licenseNumber: string;
  licenseExpiry: string;
  address: string;
  isActive: boolean;
}

export interface Vehicle {
  id: number;
  plateNumber: string;
  type: string;
  model: string;
  capacity: number;
  isActive: boolean;
  notes: string;
}

export interface Shipment {
  id: number;
  shipmentNo: string;
  date: string;
  branchId: number;
  branchName: string;
  status: ShipmentStatus;
  senderId: number;
  senderName: string;
  senderPhone: string;
  receiverId: number;
  receiverName: string;
  receiverPhone: string;
  destinationId: number;
  destinationName: string;
  goodsTypeId: number;
  goodsTypeName: string;
  quantity: number;
  weight: number;
  volume: number;
  freightCharge: number;
  transferFee: number;
  additionalCharges: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'credit' | 'prepaid';
  deliveryType: 'door' | 'branch';
  vehicleId?: number;
  driverId?: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type ShipmentStatus = 
  | 'draft'
  | 'confirmed'
  | 'loaded'
  | 'in_transit'
  | 'arrived'
  | 'ready_delivery'
  | 'delivered'
  | 'returned'
  | 'cancelled';

export interface Manifest {
  id: number;
  manifestNo: string;
  date: string;
  vehicleId: number;
  vehiclePlate: string;
  driverId: number;
  driverName: string;
  route: string;
  shipments: number[];
  totalWeight: number;
  totalShipments: number;
  notes: string;
  status: 'draft' | 'loaded' | 'in_transit' | 'arrived' | 'unloaded';
}

export interface Delivery {
  id: number;
  shipmentId: number;
  shipmentNo: string;
  recipientName: string;
  recipientPhone: string;
  deliveredAt?: string;
  receivedAmount: number;
  deliveryStatus: 'pending' | 'delivered' | 'failed' | 'refused';
  failureReason?: string;
  notes: string;
}

export interface ReceiptVoucher {
  id: number;
  voucherNo: string;
  date: string;
  customerId: number;
  customerName: string;
  amount: number;
  paymentMethod: 'cash' | 'cheque' | 'transfer';
  bankName?: string;
  chequeNo?: string;
  description: string;
  createdBy: string;
}

export interface PaymentVoucher {
  id: number;
  voucherNo: string;
  date: string;
  vendorId: number;
  vendorName: string;
  amount: number;
  paymentMethod: 'cash' | 'cheque' | 'transfer';
  bankName?: string;
  chequeNo?: string;
  description: string;
  createdBy: string;
}

export interface JournalEntry {
  id: number;
  entryNo: string;
  date: string;
  description: string;
  debits: JournalLine[];
  credits: JournalLine[];
  posted: boolean;
  createdBy: string;
}

export interface JournalLine {
  accountId: number;
  accountName: string;
  debit: number;
  credit: number;
}

export interface User {
  id: number;
  username: string;
  name: string;
  role: 'admin' | 'manager' | 'operator';
  branchId: number;
  isActive: boolean;
}

export interface Tariff {
  id: number;
  fromCityId: number;
  fromCityName: string;
  toCityId: number;
  toCityName: string;
  goodsTypeId: number;
  goodsTypeName: string;
  pricePerKg: number;
  minimumCharge: number;
  validFrom: string;
  validTo?: string;
}

export type ShipmentStatusLabel = Record<ShipmentStatus, string>;

export const SHIPMENT_STATUS_LABELS: Record<ShipmentStatus, string> = {
  draft: 'مسودة',
  confirmed: 'مؤكد',
  loaded: 'محمل',
  in_transit: 'في الطريق',
  arrived: 'وصل',
  ready_delivery: 'جاهز للتسليم',
  delivered: 'مسلّم',
  returned: 'مرتجع',
  cancelled: 'ملغي',
};

export const SHIPMENT_STATUS_COLORS: Record<ShipmentStatus, string> = {
  draft: 'bg-gray-100 text-gray-800',
  confirmed: 'bg-blue-100 text-blue-800',
  loaded: 'bg-indigo-100 text-indigo-800',
  in_transit: 'bg-purple-100 text-purple-800',
  arrived: 'bg-amber-100 text-amber-800',
  ready_delivery: 'bg-cyan-100 text-cyan-800',
  delivered: 'bg-green-100 text-green-800',
  returned: 'bg-orange-100 text-orange-800',
  cancelled: 'bg-red-100 text-red-800',
};
