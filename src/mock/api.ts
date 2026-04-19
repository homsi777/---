import { Branch, Customer, City, GoodsType, Driver, Vehicle, Shipment, Manifest, Delivery, ReceiptVoucher, PaymentVoucher, JournalEntry, User, Tariff } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockBranches: Branch[] = [
  { id: 1, code: '001', name: 'دمشق', nameEn: 'Damascus', address: 'دمشق - باب مصلى', phone: '011-1234567' },
  { id: 2, code: '002', name: 'حلب', nameEn: 'Aleppo', address: 'حلب - طريق الباب', phone: '021-7654321' },
  { id: 3, code: '003', name: 'حمص', nameEn: 'Homs', address: 'حمص - الجديدة', phone: '031-9876543' },
  { id: 4, code: '004', name: 'اللاذقية', nameEn: 'Lattakia', address: 'اللاذقية - الكورنيش', phone: '041-4567890' },
  { id: 5, code: '005', name: 'حماه', nameEn: 'Hama', address: 'حماه - العزيزية', phone: '051-3210987' },
];

export const mockCities: City[] = [
  { id: 1, code: 'DAM', name: 'دمشق', region: 'دمشق', hasBranch: true },
  { id: 2, code: 'ALP', name: 'حلب', region: 'حلب', hasBranch: true },
  { id: 3, code: 'HOM', name: 'حمص', region: 'حمص', hasBranch: true },
  { id: 4, code: 'LAT', name: 'اللاذقية', region: 'اللاذقية', hasBranch: true },
  { id: 5, code: 'HAM', name: 'حماه', region: 'حماه', hasBranch: true },
  { id: 6, code: 'IDL', name: 'ادلب', region: 'ادلب', hasBranch: false },
  { id: 7, code: 'DER', name: 'دير الزور', region: 'دير الزور', hasBranch: false },
  { id: 8, code: 'RAE', name: 'الرقة', region: 'الرقة', hasBranch: false },
  { id: 9, code: 'HAS', name: 'حسكة', region: 'حسكة', hasBranch: false },
  { id: 10, code: 'SWA', name: 'السويداء', region: 'السويداء', hasBranch: false },
  { id: 11, code: 'DRA', name: 'درعا', region: 'درعا', hasBranch: false },
  { id: 12, code: 'QUN', name: 'القنيطرة', region: 'القنيطرة', hasBranch: false },
  { id: 13, code: 'TAR', name: 'طرطوس', region: 'طرطوس', hasBranch: false },
];

export const mockGoodsTypes: GoodsType[] = [
  { id: 1, code: 'GEN', name: 'بضائع عامة', description: 'بضائع عامة غير قابلة للتعفن' },
  { id: 2, code: 'FRG', name: 'بضائع سريعة التلف', description: 'بضائع تحتاج تبريد' },
  { id: 3, code: 'ELE', name: 'أجهزة كهربائية', description: 'أجهزة كهربائية وإلكترونية' },
  { id: 4, code: 'FUR', name: 'أثاث', description: 'أثاث ومنقولات' },
  { id: 5, code: 'CLT', name: 'ملابس', description: 'ملابس ومنسوجات' },
  { id: 6, code: 'FOD', name: 'مواد غذائية', description: 'مواد غذائية وطازجة' },
  { id: 7, code: 'MED', name: 'أدوية', description: 'أدوية ومستحضرات طبية' },
  { id: 8, code: 'CHM', name: 'مواد كيميائية', description: 'مواد كيميائية خطرة' },
];

export const mockCustomers: Customer[] = [
  { id: 1, code: 'C001', name: 'أحمد محمد الحلبي', phone: '0933123456', address: 'حلب - حي السعادة', customerType: 'both', balance: 15000, creditLimit: 50000, notes: 'عميل جيد', createdAt: '2025-01-15' },
  { id: 2, code: 'C002', name: 'شركةOLEAN للتقنيات', phone: '011-5551234', address: 'دمشق - المزة', customerType: 'sender', balance: 25000, creditLimit: 100000, notes: 'شركة تقنية', createdAt: '2025-02-01' },
  { id: 3, code: 'C003', name: 'مؤسسة，阿卜杜勒كريم التجارية', phone: '033-4445678', address: 'حمص - حي الوفاء', customerType: 'receiver', balance: 5000, creditLimit: 30000, notes: '', createdAt: '2025-03-10' },
  { id: 4, code: 'C004', name: 'خالد إبراهيم الموسوي', phone: '041-7778899', address: 'اللاذقية - الكورنيش', customerType: 'both', balance: 0, creditLimit: 20000, notes: 'صاحب محل', createdAt: '2025-04-05' },
  { id: 5, code: 'C005', name: 'شركة الجميح للتجارة', phone: '021-2223344', address: 'حلب - الصناعية', customerType: 'sender', balance: 35000, creditLimit: 150000, notes: 'توكيل أدوات بناء', createdAt: '2025-01-20' },
  { id: 6, code: 'C006', name: 'عمر خطاب', phone: '051-8887766', address: 'حماه - العزيزية', customerType: 'receiver', balance: 2000, creditLimit: 10000, notes: '', createdAt: '2025-05-12' },
  { id: 7, code: 'C007', name: 'متجر النجاح', phone: '011-9998877', address: 'دمشق - الجديدة', customerType: 'both', balance: 8000, creditLimit: 25000, notes: 'متجر تجزئة', createdAt: '2025-06-01' },
  { id: 8, code: 'C008', name: 'شركة البناء والتعمير', phone: '033-1112233', address: 'حمص - الريان', customerType: 'sender', balance: 45000, creditLimit: 200000, notes: 'شركة بناء', createdAt: '2025-02-15' },
  { id: 9, code: 'C009', name: 'ياسر العلي', phone: '041-5556677', address: 'اللاذقية - حي الثورة', customerType: 'receiver', balance: 0, creditLimit: 15000, notes: '', createdAt: '2025-07-20' },
  { id: 10, code: 'C010', name: 'مؤسسة الاصيل التجارية', phone: '021-3334455', address: 'حلب - العزيزية', customerType: 'both', balance: 12000, creditLimit: 75000, notes: '', createdAt: '2025-03-25' },
];

export const mockDrivers: Driver[] = [
  { id: 1, code: 'D001', name: 'محمد علي الأحمد', phone: '0932123456', licenseNumber: 'L123456', licenseExpiry: '2027-06-15', address: 'دمشق -DSL', isActive: true },
  { id: 2, code: 'D002', name: 'سعيد حسن الخطيب', phone: '0944123456', licenseNumber: 'L234567', licenseExpiry: '2026-12-01', address: 'حلب -DSL', isActive: true },
  { id: 3, code: 'D003', name: 'كمال ابراهيم', phone: '0955123456', licenseNumber: 'L345678', licenseExpiry: '2027-03-20', address: 'حمص', isActive: true },
  { id: 4, code: 'D004', name: 'رامي能动', phone: '0966123456', licenseNumber: 'L456789', licenseExpiry: '2026-09-10', address: 'اللاذقية', isActive: false },
  { id: 5, code: 'D005', name: 'فؤاد محمد', phone: '0977123456', licenseNumber: 'L567890', licenseExpiry: '2027-08-25', address: 'حماه', isActive: true },
  { id: 6, code: 'D006', name: 'بشار Sylvester', phone: '0988123456', licenseNumber: 'L678901', licenseExpiry: '2026-11-30', address: 'دمشق', isActive: true },
];

export const mockVehicles: Vehicle[] = [
  { id: 1, plateNumber: '5677-حلب', type: 'شاحنة كبيرة', model: 'مرسيدس 1920', capacity: 20000, isActive: true, notes: '' },
  { id: 2, plateNumber: '3421-دمشق', type: 'شاحنة متوسطة', model: 'مان 12 طن', capacity: 12000, isActive: true, notes: '' },
  { id: 3, plateNumber: '8845-حمص', type: 'شاحنة صغيرة', model: 'هيونداي 4 طن', capacity: 4000, isActive: true, notes: '' },
  { id: 4, plateNumber: '2210-اللاذقية', type: 'شاحنة كبيرة', model: 'ايسوزو 18 طن', capacity: 18000, isActive: true, notes: '' },
  { id: 5, plateNumber: '7755-حماه', type: 'فان', model: 'نissan فان', capacity: 1500, isActive: false, notes: 'تحت الصيانة' },
  { id: 6, plateNumber: '9932-دمشق', type: 'شاحنة متوسطة', model: 'شانغ نينغ 8 طن', capacity: 8000, isActive: true, notes: '' },
];

export const mockShipments: Shipment[] = [
  { id: 1, shipmentNo: 'SHP-2026-00001', date: '2026-04-01', branchId: 1, branchName: 'دمشق', status: 'delivered', senderId: 2, senderName: 'شركةolean للتقنيات', senderPhone: '011-5551234', receiverId: 1, receiverName: 'أحمد محمد الحلبي', receiverPhone: '0933123456', destinationId: 2, destinationName: 'حلب', goodsTypeId: 3, goodsTypeName: 'أجهزة كهربائية', quantity: 5, weight: 25, volume: 0.5, freightCharge: 15000, transferFee: 2000, additionalCharges: 0, discount: 500, total: 16500, paymentMethod: 'cash', deliveryType: 'door', vehicleId: 1, driverId: 1, notes: '', createdAt: '2026-04-01', updatedAt: '2026-04-05' },
  { id: 2, shipmentNo: 'SHP-2026-00002', date: '2026-04-02', branchId: 1, branchName: 'دمشق', status: 'in_transit', senderId: 8, senderName: 'شركة البناء والتعمير', senderPhone: '033-1112233', receiverId: 3, receiverName: 'مؤسسة，阿卜杜ل كريم التجارية', receiverPhone: '033-4445678', destinationId: 3, destinationName: 'حمص', goodsTypeId: 4, goodsTypeName: 'أثاث', quantity: 12, weight: 350, volume: 3, freightCharge: 45000, transferFee: 5000, additionalCharges: 2000, discount: 0, total: 52000, paymentMethod: 'credit', deliveryType: 'door', vehicleId: 2, driverId: 2, notes: 'ت Handle بحذر', createdAt: '2026-04-02', updatedAt: '2026-04-10' },
  { id: 3, shipmentNo: 'SHP-2026-00003', date: '2026-04-03', branchId: 2, branchName: 'حلب', status: 'ready_delivery', senderId: 5, senderName: 'شركة الجميح للتجارة', senderPhone: '021-2223344', receiverId: 6, receiverName: 'عمر خطاب', receiverPhone: '051-8887766', destinationId: 5, destinationName: 'حماه', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', quantity: 30, weight: 180, volume: 2, freightCharge: 25000, transferFee: 3000, additionalCharges: 0, discount: 1000, total: 27000, paymentMethod: 'cash', deliveryType: 'branch', vehicleId: 3, driverId: 3, notes: '', createdAt: '2026-04-03', updatedAt: '2026-04-14' },
  { id: 4, shipmentNo: 'SHP-2026-00004', date: '2026-04-05', branchId: 1, branchName: 'دمشق', status: 'confirmed', senderId: 7, senderName: 'متجر النجاح', senderPhone: '011-9998877', receiverId: 9, receiverName: 'ياسر العلي', receiverPhone: '041-5556677', destinationId: 4, destinationName: 'اللاذقية', goodsTypeId: 5, goodsTypeName: 'ملابس', quantity: 20, weight: 40, volume: 1, freightCharge: 18000, transferFee: 2500, additionalCharges: 500, discount: 0, total: 21000, paymentMethod: 'prepaid', deliveryType: 'door', notes: '', createdAt: '2026-04-05', updatedAt: '2026-04-05' },
  { id: 5, shipmentNo: 'SHP-2026-00005', date: '2026-04-06', branchId: 3, branchName: 'حمص', status: 'loaded', senderId: 4, senderName: 'خالد إبراهيم الموسوي', senderPhone: '041-7778899', receiverId: 10, receiverName: 'مؤسسة الاصيل التجارية', receiverPhone: '021-3334455', destinationId: 2, destinationName: 'حلب', goodsTypeId: 6, goodsTypeName: 'مواد غذائية', quantity: 50, weight: 100, volume: 1.5, freightCharge: 22000, transferFee: 2000, additionalCharges: 1000, discount: 500, total: 24500, paymentMethod: 'cash', deliveryType: 'door', vehicleId: 4, driverId: 4, notes: '', createdAt: '2026-04-06', updatedAt: '2026-04-12' },
  { id: 6, shipmentNo: 'SHP-2026-00006', date: '2026-04-10', branchId: 1, branchName: 'دمشق', status: 'draft', senderId: 2, senderName: 'شركةolean للتقنيات', senderPhone: '011-5551234', receiverId: 7, receiverName: 'متجر النجاح', receiverPhone: '011-9998877', destinationId: 1, destinationName: 'دمشق', goodsTypeId: 3, goodsTypeName: 'أجهزة كهربائية', quantity: 2, weight: 8, volume: 0.2, freightCharge: 8000, transferFee: 1000, additionalCharges: 0, discount: 0, total: 9000, paymentMethod: 'cash', deliveryType: 'door', notes: '', createdAt: '2026-04-10', updatedAt: '2026-04-10' },
  { id: 7, shipmentNo: 'SHP-2026-00007', date: '2026-04-11', branchId: 2, branchName: 'حلب', status: 'arrived', senderId: 10, senderName: 'مؤسسة الاصيل التجارية', senderPhone: '021-3334455', receiverId: 1, receiverName: 'أحمد محمد الحلبي', receiverPhone: '0933123456', destinationId: 1, destinationName: 'دمشق', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', quantity: 15, weight: 75, volume: 1.2, freightCharge: 20000, transferFee: 2500, additionalCharges: 0, discount: 500, total: 22000, paymentMethod: 'credit', deliveryType: 'branch', vehicleId: 6, driverId: 6, notes: '', createdAt: '2026-04-11', updatedAt: '2026-04-14' },
  { id: 8, shipmentNo: 'SHP-2026-00008', date: '2026-04-12', branchId: 4, branchName: 'اللاذقية', status: 'cancelled', senderId: 9, senderName: 'ياسر العلي', senderPhone: '041-5556677', receiverId: 5, receiverName: 'شركة الجميح للتجارة', receiverPhone: '021-2223344', destinationId: 2, destinationName: 'حلب', goodsTypeId: 5, goodsTypeName: 'ملابس', quantity: 10, weight: 20, volume: 0.5, freightCharge: 12000, transferFee: 1500, additionalCharges: 0, discount: 0, total: 13500, paymentMethod: 'cash', deliveryType: 'door', notes: 'ملغي من قبل العميل', createdAt: '2026-04-12', updatedAt: '2026-04-12' },
];

export const mockManifests: Manifest[] = [
  { id: 1, manifestNo: 'MNF-2026-00001', date: '2026-04-10', vehicleId: 1, vehiclePlate: '5677-حلب', driverId: 1, driverName: 'محمد علي الأحمد', route: 'دمشق - حلب', shipments: [1], totalWeight: 25, totalShipments: 1, notes: '', status: 'arrived' },
  { id: 2, manifestNo: 'MNF-2026-00002', date: '2026-04-11', vehicleId: 2, vehiclePlate: '3421-دمشق', driverId: 2, driverName: 'سعيد حسن الخطيب', route: 'دمشق - حمص', shipments: [2], totalWeight: 350, totalShipments: 1, notes: '', status: 'in_transit' },
  { id: 3, manifestNo: 'MNF-2026-00003', date: '2026-04-12', vehicleId: 4, vehiclePlate: '2210-اللاذقية', driverId: 4, driverName: 'رامي', route: 'اللاذقية - حلب', shipments: [5], totalWeight: 100, totalShipments: 1, notes: '', status: 'loaded' },
];

export const mockDeliveries: Delivery[] = [
  { id: 1, shipmentId: 1, shipmentNo: 'SHP-2026-00001', recipientName: 'أحمد محمد الحلبي', recipientPhone: '0933123456', deliveredAt: '2026-04-05', receivedAmount: 16500, deliveryStatus: 'delivered', notes: 'سلّم بنجاح', },
  { id: 2, shipmentId: 3, shipmentNo: 'SHP-2026-00003', recipientName: 'عمر خطاب', recipientPhone: '051-8887766', receivedAmount: 0, deliveryStatus: 'pending', notes: 'في انتظار الاستلام', },
  { id: 3, shipmentId: 7, shipmentNo: 'SHP-2026-00007', recipientName: 'أحمد محمد الحلبي', recipientPhone: '0933123456', deliveredAt: '2026-04-14', receivedAmount: 22000, deliveryStatus: 'delivered', notes: 'تسليم كامل', },
];

export const mockReceiptVouchers: ReceiptVoucher[] = [
  { id: 1, voucherNo: 'RV-2026-00001', date: '2026-04-05', customerId: 1, customerName: 'أحمد محمد الحلبي', amount: 16500, paymentMethod: 'cash', description: 'تسوية شحنة SHP-2026-00001', createdBy: 'admin' },
  { id: 2, voucherNo: 'RV-2026-00002', date: '2026-04-10', customerId: 2, customerName: 'شركةolean للتقنيات', amount: 30000, paymentMethod: 'transfer', bankName: 'المصرف التجاري', description: 'دفعة أولى مستحقات', createdBy: 'admin' },
  { id: 3, voucherNo: 'RV-2026-00003', date: '2026-04-14', customerId: 7, customerName: 'متجر النجاح', amount: 22000, paymentMethod: 'cash', description: 'تسوية شحنة SHP-2026-00007', createdBy: 'admin' },
];

export const mockPaymentVouchers: PaymentVoucher[] = [
  { id: 1, voucherNo: 'PV-2026-00001', date: '2026-04-01', vendorId: 1, vendorName: 'محطة الوقود المركزية', amount: 150000, paymentMethod: 'cheque', bankName: 'المصرف التجاري', chequeNo: 'CH123456', description: 'وقود شهر مارس', createdBy: 'admin' },
  { id: 2, voucherNo: 'PV-2026-00002', date: '2026-04-10', vendorId: 2, vendorName: 'شركة غاز甲子', amount: 50000, paymentMethod: 'transfer', bankName: 'بنك عودة', description: 'أسطوانات غاز للشحن', createdBy: 'admin' },
];

export const mockJournalEntries: JournalEntry[] = [
  { id: 1, entryNo: 'JE-2026-00001', date: '2026-04-05', description: 'تسوية شحنة SHP-2026-00001', debits: [{ accountId: 1, accountName: 'الصندوق', debit: 16500, credit: 0 }], credits: [{ accountId: 2, accountName: 'ذمم العملاء', debit: 0, credit: 16500 }], posted: true, createdBy: 'admin' },
  { id: 2, entryNo: 'JE-2026-00002', date: '2026-04-10', description: 'دفعة من شركةolean', debits: [{ accountId: 3, accountName: 'بنك实训', debit: 30000, credit: 0 }], credits: [{ accountId: 2, accountName: 'ذمم العملاء', debit: 0, credit: 30000 }], posted: true, createdBy: 'admin' },
];

export const mockUsers: User[] = [
  { id: 1, username: 'admin', name: 'مدير النظام', role: 'admin', branchId: 1, isActive: true },
  { id: 2, username: 'manager', name: 'أحمد مدير', role: 'manager', branchId: 1, isActive: true },
  { id: 3, username: 'operator1', name: 'خالد مشغل', role: 'operator', branchId: 1, isActive: true },
  { id: 4, username: 'operator2', name: 'سعيد مشغل', role: 'operator', branchId: 2, isActive: true },
];

export const mockTariffs: Tariff[] = [
  { id: 1, fromCityId: 1, fromCityName: 'دمشق', toCityId: 2, toCityName: 'حلب', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', pricePerKg: 100, minimumCharge: 5000, validFrom: '2026-01-01' },
  { id: 2, fromCityId: 1, fromCityName: 'دمشق', toCityId: 3, toCityName: 'حمص', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', pricePerKg: 80, minimumCharge: 4000, validFrom: '2026-01-01' },
  { id: 3, fromCityId: 1, fromCityName: 'دمشق', toCityId: 4, toCityName: 'اللاذقية', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', pricePerKg: 120, minimumCharge: 6000, validFrom: '2026-01-01' },
  { id: 4, fromCityId: 2, fromCityName: 'حلب', toCityId: 1, toCityName: 'دمشق', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', pricePerKg: 100, minimumCharge: 5000, validFrom: '2026-01-01' },
  { id: 5, fromCityId: 2, fromCityName: 'حلب', toCityId: 5, toCityName: 'حماه', goodsTypeId: 1, goodsTypeName: 'بضائع عامة', pricePerKg: 70, minimumCharge: 3500, validFrom: '2026-01-01' },
  { id: 6, fromCityId: 1, fromCityName: 'دمشق', toCityId: 2, toCityName: 'حلب', goodsTypeId: 3, goodsTypeName: 'أجهزة كهربائية', pricePerKg: 200, minimumCharge: 10000, validFrom: '2026-01-01' },
  { id: 7, fromCityId: 1, fromCityName: 'دمشق', toCityId: 2, toCityName: 'حلب', goodsTypeId: 4, goodsTypeName: 'أثاث', pricePerKg: 150, minimumCharge: 8000, validFrom: '2026-01-01' },
];

let shipmentsCounter = 8;
let manifestsCounter = 3;
let receiptsCounter = 3;
let paymentsCounter = 2;
let journalsCounter = 2;
let customersCounter = 10;
let goodsTypesCounter = 8;
let citiesCounter = 13;

export const mockApi = {
  branches: {
    getAll: async (): Promise<Branch[]> => {
      await delay(200);
      return mockBranches;
    },
    getById: async (id: number): Promise<Branch | undefined> => {
      await delay(100);
      return mockBranches.find(b => b.id === id);
    },
  },

  customers: {
    getAll: async (): Promise<Customer[]> => {
      await delay(300);
      return mockCustomers;
    },
    getById: async (id: number): Promise<Customer | undefined> => {
      await delay(100);
      return mockCustomers.find(c => c.id === id);
    },
    create: async (data: Partial<Customer>): Promise<Customer> => {
      await delay(300);
      const newCustomer: Customer = {
        ...data,
        id: mockCustomers.length + 1,
        code: `C${String(mockCustomers.length + 1).padStart(3, '0')}`,
        createdAt: new Date().toISOString().split('T')[0],
      } as Customer;
      mockCustomers.push(newCustomer);
      return newCustomer;
    },
    update: async (id: number, data: Partial<Customer>): Promise<Customer> => {
      await delay(300);
      const index = mockCustomers.findIndex(c => c.id === id);
      if (index !== -1) {
        mockCustomers[index] = { ...mockCustomers[index], ...data };
        return mockCustomers[index];
      }
      throw new Error('Customer not found');
    },
    delete: async (id: number): Promise<void> => {
      await delay(300);
      const index = mockCustomers.findIndex(c => c.id === id);
      if (index !== -1) {
        mockCustomers.splice(index, 1);
      }
    },
  },

  cities: {
    getAll: async (): Promise<City[]> => {
      await delay(200);
      return mockCities;
    },
    create: async (data: Partial<City>): Promise<City> => {
      await delay(300);
      citiesCounter++;
      const newCity: City = {
        ...data,
        id: citiesCounter,
        code: `CITY${String(citiesCounter).padStart(3, '0')}`,
      } as City;
      mockCities.push(newCity);
      return newCity;
    },
  },

  goodsTypes: {
    getAll: async (): Promise<GoodsType[]> => {
      await delay(200);
      return mockGoodsTypes;
    },
    create: async (data: Partial<GoodsType>): Promise<GoodsType> => {
      await delay(300);
      goodsTypesCounter++;
      const newGoodsType: GoodsType = {
        ...data,
        id: goodsTypesCounter,
        code: `GT${String(goodsTypesCounter).padStart(3, '0')}`,
      } as GoodsType;
      mockGoodsTypes.push(newGoodsType);
      return newGoodsType;
    },
  },

  drivers: {
    getAll: async (): Promise<Driver[]> => {
      await delay(300);
      return mockDrivers;
    },
    getById: async (id: number): Promise<Driver | undefined> => {
      await delay(100);
      return mockDrivers.find(d => d.id === id);
    },
    create: async (data: Partial<Driver>): Promise<Driver> => {
      await delay(300);
      const newDriver: Driver = {
        ...data,
        id: mockDrivers.length + 1,
        code: `D${String(mockDrivers.length + 1).padStart(3, '0')}`,
      } as Driver;
      mockDrivers.push(newDriver);
      return newDriver;
    },
    update: async (id: number, data: Partial<Driver>): Promise<Driver> => {
      await delay(300);
      const index = mockDrivers.findIndex(d => d.id === id);
      if (index !== -1) {
        mockDrivers[index] = { ...mockDrivers[index], ...data };
        return mockDrivers[index];
      }
      throw new Error('Driver not found');
    },
    delete: async (id: number): Promise<void> => {
      await delay(300);
      const index = mockDrivers.findIndex(d => d.id === id);
      if (index !== -1) {
        mockDrivers.splice(index, 1);
      }
    },
  },

  vehicles: {
    getAll: async (): Promise<Vehicle[]> => {
      await delay(300);
      return mockVehicles;
    },
    getById: async (id: number): Promise<Vehicle | undefined> => {
      await delay(100);
      return mockVehicles.find(v => v.id === id);
    },
    create: async (data: Partial<Vehicle>): Promise<Vehicle> => {
      await delay(300);
      const newVehicle: Vehicle = {
        ...data,
        id: mockVehicles.length + 1,
      } as Vehicle;
      mockVehicles.push(newVehicle);
      return newVehicle;
    },
    update: async (id: number, data: Partial<Vehicle>): Promise<Vehicle> => {
      await delay(300);
      const index = mockVehicles.findIndex(v => v.id === id);
      if (index !== -1) {
        mockVehicles[index] = { ...mockVehicles[index], ...data };
        return mockVehicles[index];
      }
      throw new Error('Vehicle not found');
    },
    delete: async (id: number): Promise<void> => {
      await delay(300);
      const index = mockVehicles.findIndex(v => v.id === id);
      if (index !== -1) {
        mockVehicles.splice(index, 1);
      }
    },
  },

  shipments: {
    getAll: async (): Promise<Shipment[]> => {
      await delay(400);
      return mockShipments;
    },
    getById: async (id: number): Promise<Shipment | undefined> => {
      await delay(100);
      return mockShipments.find(s => s.id === id);
    },
    create: async (data: Partial<Shipment>): Promise<Shipment> => {
      await delay(400);
      shipmentsCounter++;
      const newShipment: Shipment = {
        ...data,
        id: shipmentsCounter,
        shipmentNo: `SHP-2026-${String(shipmentsCounter).padStart(5, '0')}`,
        date: data.date || new Date().toISOString().split('T')[0],
        branchName: mockBranches.find(b => b.id === data.branchId)?.name || '',
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Shipment;
      mockShipments.push(newShipment);
      return newShipment;
    },
    update: async (id: number, data: Partial<Shipment>): Promise<Shipment> => {
      await delay(400);
      const index = mockShipments.findIndex(s => s.id === id);
      if (index !== -1) {
        mockShipments[index] = { 
          ...mockShipments[index], 
          ...data, 
          updatedAt: new Date().toISOString() 
        };
        return mockShipments[index];
      }
      throw new Error('Shipment not found');
    },
    delete: async (id: number): Promise<void> => {
      await delay(300);
      const index = mockShipments.findIndex(s => s.id === id);
      if (index !== -1) {
        mockShipments.splice(index, 1);
      }
    },
  },

  manifests: {
    getAll: async (): Promise<Manifest[]> => {
      await delay(300);
      return mockManifests;
    },
    getById: async (id: number): Promise<Manifest | undefined> => {
      await delay(100);
      return mockManifests.find(m => m.id === id);
    },
    create: async (data: Partial<Manifest>): Promise<Manifest> => {
      await delay(400);
      manifestsCounter++;
      const newManifest: Manifest = {
        ...data,
        id: manifestsCounter,
        manifestNo: `MNF-2026-${String(manifestsCounter).padStart(5, '0')}`,
        date: data.date || new Date().toISOString().split('T')[0],
        status: 'draft',
      } as Manifest;
      mockManifests.push(newManifest);
      return newManifest;
    },
    update: async (id: number, data: Partial<Manifest>): Promise<Manifest> => {
      await delay(400);
      const index = mockManifests.findIndex(m => m.id === id);
      if (index !== -1) {
        mockManifests[index] = { ...mockManifests[index], ...data };
        return mockManifests[index];
      }
      throw new Error('Manifest not found');
    },
  },

  deliveries: {
    getAll: async (): Promise<Delivery[]> => {
      await delay(300);
      return mockDeliveries;
    },
    getPending: async (): Promise<Delivery[]> => {
      await delay(300);
      return mockDeliveries.filter(d => d.deliveryStatus === 'pending');
    },
    update: async (id: number, data: Partial<Delivery>): Promise<Delivery> => {
      await delay(300);
      const index = mockDeliveries.findIndex(d => d.id === id);
      if (index !== -1) {
        mockDeliveries[index] = { ...mockDeliveries[index], ...data };
        return mockDeliveries[index];
      }
      throw new Error('Delivery not found');
    },
  },

  receipts: {
    getAll: async (): Promise<ReceiptVoucher[]> => {
      await delay(300);
      return mockReceiptVouchers;
    },
    create: async (data: Partial<ReceiptVoucher>): Promise<ReceiptVoucher> => {
      await delay(400);
      receiptsCounter++;
      const newReceipt: ReceiptVoucher = {
        ...data,
        id: receiptsCounter,
        voucherNo: `RV-2026-${String(receiptsCounter).padStart(5, '0')}`,
        date: data.date || new Date().toISOString().split('T')[0],
        createdBy: 'admin',
      } as ReceiptVoucher;
      mockReceiptVouchers.push(newReceipt);
      return newReceipt;
    },
  },

  payments: {
    getAll: async (): Promise<PaymentVoucher[]> => {
      await delay(300);
      return mockPaymentVouchers;
    },
    create: async (data: Partial<PaymentVoucher>): Promise<PaymentVoucher> => {
      await delay(400);
      paymentsCounter++;
      const newPayment: PaymentVoucher = {
        ...data,
        id: paymentsCounter,
        voucherNo: `PV-2026-${String(paymentsCounter).padStart(5, '0')}`,
        date: data.date || new Date().toISOString().split('T')[0],
        createdBy: 'admin',
      } as PaymentVoucher;
      mockPaymentVouchers.push(newPayment);
      return newPayment;
    },
  },

  journals: {
    getAll: async (): Promise<JournalEntry[]> => {
      await delay(300);
      return mockJournalEntries;
    },
    create: async (data: Partial<JournalEntry>): Promise<JournalEntry> => {
      await delay(400);
      journalsCounter++;
      const newEntry: JournalEntry = {
        ...data,
        id: journalsCounter,
        entryNo: `JE-2026-${String(journalsCounter).padStart(5, '0')}`,
        date: data.date || new Date().toISOString().split('T')[0],
        posted: false,
        createdBy: 'admin',
      } as JournalEntry;
      mockJournalEntries.push(newEntry);
      return newEntry;
    },
  },

  tariffs: {
    getAll: async (): Promise<Tariff[]> => {
      await delay(300);
      return mockTariffs;
    },
    create: async (data: Partial<Tariff>): Promise<Tariff> => {
      await delay(300);
      const newTariff: Tariff = {
        ...data,
        id: mockTariffs.length + 1,
      } as Tariff;
      mockTariffs.push(newTariff);
      return newTariff;
    },
    update: async (id: number, data: Partial<Tariff>): Promise<Tariff> => {
      await delay(300);
      const index = mockTariffs.findIndex(t => t.id === id);
      if (index !== -1) {
        mockTariffs[index] = { ...mockTariffs[index], ...data };
        return mockTariffs[index];
      }
      throw new Error('Tariff not found');
    },
    delete: async (id: number): Promise<void> => {
      await delay(300);
      const index = mockTariffs.findIndex(t => t.id === id);
      if (index !== -1) {
        mockTariffs.splice(index, 1);
      }
    },
  },

  users: {
    getAll: async (): Promise<User[]> => {
      await delay(200);
      return mockUsers;
    },
    getById: async (id: number): Promise<User | undefined> => {
      await delay(100);
      return mockUsers.find(u => u.id === id);
    },
    login: async (username: string, password: string): Promise<User | null> => {
      await delay(500);
      const user = mockUsers.find(u => u.username === username);
      if (user && password === 'demo123') {
        return user;
      }
      return null;
    },
  },

  dashboard: {
    getStats: async () => {
      await delay(300);
      const today = new Date().toISOString().split('T')[0];
      const todayShipments = mockShipments.filter(s => s.date === today).length;
      const pendingDeliveries = mockShipments.filter(s => s.status === 'ready_delivery').length;
      const inTransit = mockShipments.filter(s => s.status === 'in_transit').length;
      const delivered = mockShipments.filter(s => s.status === 'delivered').length;
      const activeVehicles = mockVehicles.filter(v => v.isActive).length;
      
      return {
        todayShipments,
        pendingDeliveries,
        inTransit,
        delivered,
        activeVehicles,
        totalCustomers: mockCustomers.length,
        totalShipments: mockShipments.length,
      };
    },
  },
};
