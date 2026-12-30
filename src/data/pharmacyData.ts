export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface MedicineStockItem {
  id: string;
  medicineName: string;
  brand: string;
  genericName: string;
  category: string;
  strength: string;
  packSize: string;
  availability: StockStatus;
  lastUpdated: string;
}

export interface HospitalPriceItem {
  id: string;
  manufacturer: string;
  brand: string;
  genericName: string;
  packInfo: string;
  ptr: number;
  ptc: number;
}

export type ProductForm = 'strip' | 'bottle' | 'inhaler' | 'capsule-pack' | 'vial' | 'tube';

export interface MedicineProduct {
  id: string;
  name: string;
  brand: string;
  genericName: string;
  category: 'Tablets & Capsules' | 'Syrups & Liquids' | 'Inhalers & Devices' | 'Supplements';
  capacity: string;
  price: number;
  status: StockStatus;
  form: ProductForm;
  accentColor: string;
}

export const PRODUCT_CATALOG: MedicineProduct[] = [
  {
    id: 'prod-1',
    name: 'Crocin Advance 500',
    brand: 'GSK',
    genericName: 'Paracetamol 500 mg',
    category: 'Tablets & Capsules',
    capacity: '15 Tablets (1 Strip)',
    price: 32.0,
    status: 'In Stock',
    form: 'strip',
    accentColor: '#16865B',
  },
  {
    id: 'prod-2',
    name: 'Augmentin 625 Duo',
    brand: 'GSK',
    genericName: 'Amoxicillin + Clavulanic Acid',
    category: 'Tablets & Capsules',
    capacity: '10 Tablets (1 Strip)',
    price: 215.0,
    status: 'In Stock',
    form: 'strip',
    accentColor: '#15365C',
  },
  {
    id: 'prod-3',
    name: 'Benadryl Cough Formula',
    brand: 'Johnson & Johnson',
    genericName: 'Diphenhydramine Syrup',
    category: 'Syrups & Liquids',
    capacity: '150 mL Bottle',
    price: 138.0,
    status: 'In Stock',
    form: 'bottle',
    accentColor: '#B91C1C',
  },
  {
    id: 'prod-4',
    name: 'Asthalin Inhaler',
    brand: 'Cipla',
    genericName: 'Salbutamol 100 mcg',
    category: 'Inhalers & Devices',
    capacity: '200 Metered Doses',
    price: 162.0,
    status: 'Low Stock',
    form: 'inhaler',
    accentColor: '#0284C7',
  },
  {
    id: 'prod-5',
    name: 'Uprise-D3 60K',
    brand: 'Alkem',
    genericName: 'Cholecalciferol 60,000 IU',
    category: 'Supplements',
    capacity: '8 Softgel Capsules',
    price: 268.0,
    status: 'In Stock',
    form: 'capsule-pack',
    accentColor: '#D97706',
  },
  {
    id: 'prod-6',
    name: 'Pantocid 40',
    brand: 'Sun Pharma',
    genericName: 'Pantoprazole 40 mg',
    category: 'Tablets & Capsules',
    capacity: '15 Tablets (1 Strip)',
    price: 155.0,
    status: 'Low Stock',
    form: 'strip',
    accentColor: '#1E497A',
  },
  {
    id: 'prod-7',
    name: 'Digene Antacid Gel',
    brand: 'Abbott',
    genericName: 'Magnesium Hydroxide Mint',
    category: 'Syrups & Liquids',
    capacity: '200 mL Bottle',
    price: 145.0,
    status: 'In Stock',
    form: 'bottle',
    accentColor: '#0D9488',
  },
  {
    id: 'prod-8',
    name: 'Lantus SoloStar Pen',
    brand: 'Sanofi',
    genericName: 'Insulin Glargine 100 IU/mL',
    category: 'Inhalers & Devices',
    capacity: '3 mL Pre-filled Pen',
    price: 635.0,
    status: 'In Stock',
    form: 'vial',
    accentColor: '#15365C',
  },
];

export const STORE_INFO = {
  name: 'Aarogya Medical Store',
  tagline: 'Your Health, Our Priority',
  addressShort: '123 Health Park, New Delhi',
  addressFull: '123 Health Park, New Delhi – 110001',
  phone: '+91 98765 43210',
  email: 'care@aarogyamedical.in',
  hoursWeekday: 'Mon – Sat: 8:00 AM – 10:00 PM',
  hoursSunday: 'Sunday: 9:00 AM – 2:00 PM',
  copyrightYear: 2025,
};

export const LICENCE_INFO = {
  number: 'DL-12345/67',
  holder: 'Aarogya Medical Store',
  type: 'Retail Pharmacy',
  address: '123 Health Park, New Delhi – 110001',
  validity: '01 Jan 2025 – 31 Dec 2030',
  actNotice: 'This pharmacy is licensed under the Drugs and Cosmetics Act, 1940.',
};

export const PHARMACIST_INFO = {
  name: 'Dr. Rohan Sharma',
  registrationNumber: 'PHARM/12345',
  qualification: 'B.Pharm, M.Pharm',
  authority: 'State Pharmacy Council (Delhi)',
  experience: '11+ Years of Clinical & Retail Pharmacy Practice',
  availabilityNote: 'Registered Pharmacist available during all operating hours.',
};

export const MEDICINE_STOCK: MedicineStockItem[] = [
  {
    id: 'med-1',
    medicineName: 'Paracetamol',
    brand: 'Crocin',
    genericName: 'Paracetamol',
    category: 'Analgesics & Antipyretics',
    strength: '500 mg',
    packSize: '15 Tab',
    availability: 'In Stock',
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'med-2',
    medicineName: 'Amoxicillin',
    brand: 'Augmentin',
    genericName: 'Amoxicillin + Clavulanic Acid',
    category: 'Antibiotics',
    strength: '625 mg',
    packSize: '1 Strip',
    availability: 'In Stock',
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'med-3',
    medicineName: 'Metformin',
    brand: 'Glycomet',
    genericName: 'Metformin',
    category: 'Diabetes Care',
    strength: '500 mg',
    packSize: '15 Tab',
    availability: 'In Stock',
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'med-4',
    medicineName: 'Pantoprazole',
    brand: 'Pantocid',
    genericName: 'Pantoprazole',
    category: 'Gastrointestinal',
    strength: '40 mg',
    packSize: '15 Tab',
    availability: 'Low Stock',
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'med-5',
    medicineName: 'Amlodipine',
    brand: 'Amlores',
    genericName: 'Amlodipine',
    category: 'Cardiac & BP',
    strength: '5 mg',
    packSize: '15 Tab',
    availability: 'In Stock',
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'med-6',
    medicineName: 'Azithromycin',
    brand: 'Azithral',
    genericName: 'Azithromycin',
    category: 'Antibiotics',
    strength: '500 mg',
    packSize: '5 Tab',
    availability: 'In Stock',
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'med-7',
    medicineName: 'Atorvastatin',
    brand: 'Atorva',
    genericName: 'Atorvastatin',
    category: 'Cardiac & BP',
    strength: '10 mg',
    packSize: '15 Tab',
    availability: 'In Stock',
    lastUpdated: '09 Jun 2025',
  },
  {
    id: 'med-8',
    medicineName: 'Cetirizine',
    brand: 'Okacet',
    genericName: 'Cetirizine Hydrochloride',
    category: 'Allergy & Cold',
    strength: '10 mg',
    packSize: '10 Tab',
    availability: 'In Stock',
    lastUpdated: '09 Jun 2025',
  },
  {
    id: 'med-9',
    medicineName: 'Insulin Glargine',
    brand: 'Lantus',
    genericName: 'Insulin Glargine',
    category: 'Diabetes Care',
    strength: '100 IU/mL',
    packSize: '1 Pen (3 mL)',
    availability: 'Low Stock',
    lastUpdated: '09 Jun 2025',
  },
  {
    id: 'med-10',
    medicineName: 'Montelukast + Levocetirizine',
    brand: 'Montair LC',
    genericName: 'Montelukast + Levocetirizine',
    category: 'Allergy & Cold',
    strength: '10 mg / 5 mg',
    packSize: '15 Tab',
    availability: 'In Stock',
    lastUpdated: '08 Jun 2025',
  },
  {
    id: 'med-11',
    medicineName: 'Telmisartan',
    brand: 'Telma',
    genericName: 'Telmisartan',
    category: 'Cardiac & BP',
    strength: '40 mg',
    packSize: '15 Tab',
    availability: 'In Stock',
    lastUpdated: '08 Jun 2025',
  },
  {
    id: 'med-12',
    medicineName: 'Dolo 650',
    brand: 'Dolo',
    genericName: 'Paracetamol',
    category: 'Analgesics & Antipyretics',
    strength: '650 mg',
    packSize: '15 Tab',
    availability: 'Out of Stock',
    lastUpdated: '08 Jun 2025',
  },
  {
    id: 'med-13',
    medicineName: 'Rabeprazole + Domperidone',
    brand: 'Razo-D',
    genericName: 'Rabeprazole + Domperidone',
    category: 'Gastrointestinal',
    strength: '20 mg / 30 mg',
    packSize: '15 Cap',
    availability: 'In Stock',
    lastUpdated: '07 Jun 2025',
  },
  {
    id: 'med-14',
    medicineName: 'Vitamin D3',
    brand: 'Uprise-D3',
    genericName: 'Cholecalciferol',
    category: 'Vitamins & Supplements',
    strength: '60000 IU',
    packSize: '8 Cap',
    availability: 'In Stock',
    lastUpdated: '07 Jun 2025',
  },
  {
    id: 'med-15',
    medicineName: 'Salbutamol Inhaler',
    brand: 'Asthalin',
    genericName: 'Salbutamol',
    category: 'Respiratory',
    strength: '100 mcg',
    packSize: '200 MDI',
    availability: 'Low Stock',
    lastUpdated: '07 Jun 2025',
  },
];

export const HOSPITAL_PRICE_LIST: HospitalPriceItem[] = [
  {
    id: 'hp-1',
    manufacturer: 'Cipla',
    brand: 'Cispride',
    genericName: 'Cisplatin',
    packInfo: '50 mg / 50 mL Vial',
    ptr: 240.0,
    ptc: 210.0,
  },
  {
    id: 'hp-2',
    manufacturer: 'Sun Pharma',
    brand: 'Ezetrol',
    genericName: 'Ezetimibe',
    packInfo: '10 mg (10 Tab)',
    ptr: 180.0,
    ptc: 160.0,
  },
  {
    id: 'hp-3',
    manufacturer: 'Mankind',
    brand: 'Manforce',
    genericName: 'Sildenafil',
    packInfo: '50 mg (9 Tab)',
    ptr: 220.0,
    ptc: 195.0,
  },
  {
    id: 'hp-4',
    manufacturer: 'Zydus',
    brand: 'Atorvast',
    genericName: 'Atorvastatin',
    packInfo: '10 mg (15 Tab)',
    ptr: 120.0,
    ptc: 105.0,
  },
  {
    id: 'hp-5',
    manufacturer: 'Torrent',
    brand: 'Torvac',
    genericName: 'Atorvastatin',
    packInfo: '20 mg (15 Tab)',
    ptr: 130.0,
    ptc: 115.0,
  },
  {
    id: 'hp-6',
    manufacturer: 'Alkem',
    brand: 'Taxim-O',
    genericName: 'Cefixime',
    packInfo: '200 mg (10 Tab)',
    ptr: 98.5,
    ptc: 86.0,
  },
  {
    id: 'hp-7',
    manufacturer: 'Dr. Reddy’s',
    brand: 'Omez-D',
    genericName: 'Omeprazole + Domperidone',
    packInfo: '20 mg (15 Cap)',
    ptr: 152.0,
    ptc: 134.0,
  },
  {
    id: 'hp-8',
    manufacturer: 'Lupin',
    brand: 'Gluconorm-G1',
    genericName: 'Glimepiride + Metformin',
    packInfo: '1 mg / 500 mg (15 Tab)',
    ptr: 145.0,
    ptc: 128.0,
  },
];
