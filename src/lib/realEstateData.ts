// Comprehensive Real Estate Data for Aero Group Properties

export interface Property {
  id: string;
  propertyCode: string;
  propertyName: string;
  propertyType: "Commercial" | "Residential" | "Industrial" | "Mixed-Use";
  category: "Office" | "Shop" | "Accommodation" | "Warehouse" | "Workshop" | "Apartment" | "Storage" | "Open Yard";
  location: string;
  zone: string;
  buildingNo: string;
  street: string;
  area: number; // in sqm
  totalUnits: number;
  availableUnits: number;
  occupiedUnits: number;
  floors: string;
  amenities: string[];
  ratePerMonth: number;
  ratePerSqm?: number;
  status: "Available" | "Occupied" | "Under Maintenance" | "Reserved";
  description: string;
  mapLink?: string;
  images?: string[];
}

export interface PropertyUnit {
  id: string;
  unitCode: string;
  propertyId: string;
  propertyName: string;
  unitType: string;
  floor: string;
  area: number;
  bedrooms?: number;
  bathrooms?: number;
  washroomType?: "Attached" | "Common" | "Both";
  ratePerMonth: number;
  status: "Available" | "Occupied" | "Reserved" | "Maintenance";
  tenant?: string;
  leaseStart?: string;
  leaseEnd?: string;
  securityDeposit?: number;
  utilities: "Included" | "Excluded";
}

export interface LeaseContract {
  id: string;
  contractNo: string;
  propertyId: string;
  propertyName: string;
  unitId: string;
  unitCode: string;
  tenantName: string;
  tenantCompany?: string;
  tenantContact: string;
  tenantEmail: string;
  leaseStart: string;
  leaseEnd: string;
  leaseDuration: number; // in months
  monthlyRent: number;
  securityDeposit: number;
  utilitiesIncluded: boolean;
  paymentTerms: string;
  status: "Active" | "Expired" | "Pending" | "Cancelled";
  totalRevenue: number;
  renewalDate?: string;
}

// Main Properties Portfolio
export const properties: Property[] = [
  // 1. WAKRAH LOGISTICS PARK
  {
    id: "PROP-001",
    propertyCode: "WLP-001",
    propertyName: "Wakrah Logistics Park - Staff Accommodation",
    propertyType: "Commercial",
    category: "Accommodation",
    location: "Wakrah Logistics Park",
    zone: "Zone-92",
    buildingNo: "32",
    street: "Street-54",
    area: 216, // 12 rooms × 18 sqm
    totalUnits: 12,
    availableUnits: 3,
    occupiedUnits: 9,
    floors: "G+2",
    amenities: ["Elevator", "Split AC", "Common Washrooms (16 units)", "Office Spaces"],
    ratePerMonth: 2000,
    status: "Available",
    description: "Modern staff accommodation with 12 spacious rooms (18 sqm each), elevator access, and climate control",
    mapLink: "https://maps.app.goo.gl/9bdWx83iVVxSSbBh6",
  },
  {
    id: "PROP-002",
    propertyCode: "WLP-002",
    propertyName: "Wakrah Logistics Park - Workshop & Open Yard",
    propertyType: "Industrial",
    category: "Workshop",
    location: "Wakrah Logistics Park",
    zone: "Zone-92",
    buildingNo: "32",
    street: "Street-54",
    area: 18361, // 1,341 sqm workshop + 17,020 sqm open yard
    totalUnits: 1,
    availableUnits: 0,
    occupiedUnits: 1,
    floors: "Ground",
    amenities: ["15 Ton Crane", "Covered Workshop", "Vast Open Yard", "3 Offices"],
    ratePerMonth: 117360,
    ratePerSqm: 120,
    status: "Occupied",
    description: "Expansive workshop (1,341 sqm) and open yard (17,020 sqm) with 15-ton crane, ideal for large-scale operations",
    mapLink: "https://maps.app.goo.gl/9bdWx83iVVxSSbBh6",
  },
  {
    id: "PROP-003",
    propertyCode: "WLP-003",
    propertyName: "Wakrah Logistics Park - Open Shed Warehouse",
    propertyType: "Industrial",
    category: "Warehouse",
    location: "Wakrah Logistics Park",
    zone: "Zone-92",
    buildingNo: "32",
    street: "Street-54",
    area: 1300,
    totalUnits: 1,
    availableUnits: 1,
    occupiedUnits: 0,
    floors: "Ground",
    amenities: ["Open Shed", "Storage Space", "Easy Access"],
    ratePerMonth: 39000,
    ratePerSqm: 30,
    status: "Available",
    description: "Open shed warehouse facility ideal for storage and logistics operations",
    mapLink: "https://maps.app.goo.gl/9bdWx83iVVxSSbBh6",
  },

  // 2. AERO HOMES RESIDENTIAL APARTMENTS
  {
    id: "PROP-004",
    propertyCode: "AH-001",
    propertyName: "Aero Homes - Residential Apartments",
    propertyType: "Residential",
    category: "Apartment",
    location: "Old Al Ghanim, Doha",
    zone: "Zone-16",
    buildingNo: "1",
    street: "Street-810",
    area: 1320, // Total estimated area
    totalUnits: 21, // 10 × 2BHK + 6 × 1BHK + 5 × Studio
    availableUnits: 7,
    occupiedUnits: 14,
    floors: "G+5+PH",
    amenities: ["Elevator", "Split & Window AC", "Ground Floor Parking", "Private Kitchens"],
    ratePerMonth: 0, // Varies by unit
    status: "Available",
    description: "Premium family-only residences with 2BHK, 1BHK, and Studio apartments, modern amenities, and convenient location",
  },

  // 3. CCQ COMMERCIAL COMPLEX - Building 3A
  {
    id: "PROP-005",
    propertyCode: "CCQ-3A",
    propertyName: "CCQ Building 3A - Offices & Accommodation",
    propertyType: "Mixed-Use",
    category: "Office",
    location: "Container City Qatar",
    zone: "Zone-91",
    buildingNo: "33",
    street: "Street-3002",
    area: 1096.75, // Calculated from units
    totalUnits: 47, // 15 + 16 + 16
    availableUnits: 12,
    occupiedUnits: 35,
    floors: "G+2",
    amenities: ["Modern Offices", "Staff Accommodation", "Common Facilities"],
    ratePerMonth: 0, // Varies by unit
    status: "Available",
    description: "Ground: 15 offices | First: 16 offices | Second: 16 accommodation rooms",
  },

  // 4. CCQ COMMERCIAL COMPLEX - Building 3B
  {
    id: "PROP-006",
    propertyCode: "CCQ-3B",
    propertyName: "CCQ Building 3B - Offices & Accommodation",
    propertyType: "Mixed-Use",
    category: "Office",
    location: "Container City Qatar",
    zone: "Zone-91",
    buildingNo: "33",
    street: "Street-3002",
    area: 408, // Calculated from units
    totalUnits: 17, // 2 + 8 + 7
    availableUnits: 5,
    occupiedUnits: 12,
    floors: "G+2",
    amenities: ["Office Spaces", "Staff Rooms", "Common Facilities"],
    ratePerMonth: 0,
    status: "Available",
    description: "Ground: 2 offices | First: 8 offices | Second: 7 accommodation rooms",
  },

  // 5. CCQ COMMERCIAL COMPLEX - Building 4A
  {
    id: "PROP-007",
    propertyCode: "CCQ-4A",
    propertyName: "CCQ Building 4A - Shops, Offices & Accommodation",
    propertyType: "Mixed-Use",
    category: "Shop",
    location: "Container City Qatar",
    zone: "Zone-91",
    buildingNo: "33",
    street: "Street-3002",
    area: 1347.68, // Calculated from units
    totalUnits: 39, // 8 + 17 + 14
    availableUnits: 8,
    occupiedUnits: 31,
    floors: "G+2",
    amenities: ["Retail Shops", "Office Spaces", "Accommodation", "Prime Location"],
    ratePerMonth: 0,
    status: "Available",
    description: "Ground: 8 shops | First: 17 offices | Second: 14 accommodation rooms",
  },

  // 6. CCQ COMMERCIAL COMPLEX - Building 4B
  {
    id: "PROP-008",
    propertyCode: "CCQ-4B",
    propertyName: "CCQ Building 4B - Shops & Accommodation",
    propertyType: "Mixed-Use",
    category: "Shop",
    location: "Container City Qatar",
    zone: "Zone-91",
    buildingNo: "33",
    street: "Street-3002",
    area: 896.49, // Calculated from units
    totalUnits: 17, // 3 + 14
    availableUnits: 4,
    occupiedUnits: 13,
    floors: "G+2",
    amenities: ["Large Shops", "Staff Accommodation", "Strategic Location"],
    ratePerMonth: 0,
    status: "Available",
    description: "Ground+First: 3 large shops | Second: 14 accommodation rooms",
  },

  // 7. STAFF ACCOMMODATION ST-37
  {
    id: "PROP-009",
    propertyCode: "SA-ST37",
    propertyName: "Staff Accommodation - Industrial Area St-37",
    propertyType: "Commercial",
    category: "Accommodation",
    location: "Industrial Area St-37, Doha",
    zone: "Zone-57",
    buildingNo: "32",
    street: "Street-546",
    area: 150, // Estimated
    totalUnits: 1, // Kitchen facility
    availableUnits: 1,
    occupiedUnits: 0,
    floors: "Ground",
    amenities: ["Kitchen Facility", "Near Karwa Bus Station", "Near FAZ Hypermarket"],
    ratePerMonth: 7000,
    status: "Available",
    description: "Kitchen facility near Mouslata Karwa Industrial area bus station and FAZ Hypermarket",
    mapLink: "https://maps.app.goo.gl/tGreqZ646hfR379fA",
  },

  // 8. STAFF ACCOMMODATION ST-45
  {
    id: "PROP-010",
    propertyCode: "SA-ST45",
    propertyName: "Staff Accommodation - Industrial Area St-45",
    propertyType: "Commercial",
    category: "Accommodation",
    location: "Industrial Area St-45, Doha",
    zone: "Zone-57",
    buildingNo: "384",
    street: "Street-45",
    area: 112.32, // 6 rooms × 18.72 sqm
    totalUnits: 6,
    availableUnits: 1,
    occupiedUnits: 5,
    floors: "Multi-floor",
    amenities: ["Elevator", "Split AC", "Common Washrooms (54)", "Attached Washrooms (3)"],
    ratePerMonth: 2000,
    status: "Available",
    description: "6 rooms with mixed washroom facilities, easy access to G-ring road and New Industrial Area",
    mapLink: "https://maps.app.goo.gl/vYY2sEeggtiR2v5Q7",
  },

  // 9. AEROTRANS STAND ALONE OFFICE
  {
    id: "PROP-011",
    propertyCode: "AT-001",
    propertyName: "Aerotrans Stand Alone Office Building",
    propertyType: "Commercial",
    category: "Office",
    location: "Birkat al Awamir",
    zone: "Zone-91",
    buildingNo: "33",
    street: "Street-3002",
    area: 210, // 105 + 105
    totalUnits: 2,
    availableUnits: 2,
    occupiedUnits: 0,
    floors: "G+1",
    amenities: ["Dedicated Office Spaces", "Two Floors", "Strategic Location"],
    ratePerMonth: 9500, // Combined
    status: "Available",
    description: "G+1 Office Building - Ground floor (105 sqm) @ 5000 QAR, First floor (105 sqm) @ 4500 QAR",
  },

  // 10. ABU SULBA STAFF ACCOMMODATION
  {
    id: "PROP-012",
    propertyCode: "AS-001",
    propertyName: "Staff Accommodation - Abu Sulba",
    propertyType: "Commercial",
    category: "Accommodation",
    location: "Abu Sulba, Al Wakra",
    zone: "Zone-91",
    buildingNo: "55",
    street: "Street-3068",
    area: 1044, // 58 rooms × 18 sqm
    totalUnits: 58,
    availableUnits: 12,
    occupiedUnits: 46,
    floors: "G+3",
    amenities: ["Elevator", "Window AC", "60 Common Washrooms", "Dining Hall", "Kitchen", "Prayer Room", "Clinic", "Multipurpose Hall"],
    ratePerMonth: 80000,
    status: "Available",
    description: "Large G+3 accommodation with 58 rooms, dining hall, kitchen, prayer room, clinic, and multipurpose hall",
    mapLink: "https://maps.app.goo.gl/kxe4LXFVrSK6J3Wp6",
  },

  // 11. CTC WUKAIR WAREHOUSE
  {
    id: "PROP-013",
    propertyCode: "CTC-001",
    propertyName: "CTC Warehouse - Wukair",
    propertyType: "Industrial",
    category: "Warehouse",
    location: "Wukair, Birkat al Awamir",
    zone: "Zone-91",
    buildingNo: "55",
    street: "Street-3011",
    area: 3151,
    totalUnits: 1,
    availableUnits: 0,
    occupiedUnits: 1,
    floors: "G + Guard Room",
    amenities: ["Large Storage Space", "Guard Room", "Secure Facility"],
    ratePerMonth: 0, // 3rd party
    status: "Occupied",
    description: "Large warehouse facility (3,151 sqm) with guard room, currently leased to 3rd party",
  },
];

// Property Units - Detailed breakdown
export const propertyUnits: PropertyUnit[] = [
  // Aero Homes - 2BHK Units (10 units)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `UNIT-AH-2BHK-${String(i + 1).padStart(3, "0")}`,
    unitCode: `AH-2BHK-${i + 1}`,
    propertyId: "PROP-004",
    propertyName: "Aero Homes",
    unitType: "2BHK Apartment",
    floor: `Floor ${Math.floor(i / 2) + 1}`,
    area: 70,
    bedrooms: 2,
    bathrooms: 2,
    washroomType: "Both" as const,
    ratePerMonth: 5500,
    status: i < 6 ? ("Occupied" as const) : ("Available" as const),
    utilities: "Excluded" as const,
    ...(i < 6 && {
      tenant: `Family ${i + 1}`,
      leaseStart: "2024-09-01",
      leaseEnd: "2025-08-31",
    }),
  })),

  // Aero Homes - 1BHK Units (6 units)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `UNIT-AH-1BHK-${String(i + 1).padStart(3, "0")}`,
    unitCode: `AH-1BHK-${i + 1}`,
    propertyId: "PROP-004",
    propertyName: "Aero Homes",
    unitType: "1BHK Apartment",
    floor: `Floor ${Math.floor(i / 1) + 1}`,
    area: 50,
    bedrooms: 1,
    bathrooms: 1,
    washroomType: "Common" as const,
    ratePerMonth: 4000,
    status: i < 4 ? ("Occupied" as const) : ("Available" as const),
    utilities: "Excluded" as const,
    ...(i < 4 && {
      tenant: `Couple ${i + 1}`,
      leaseStart: "2024-10-01",
      leaseEnd: "2025-09-30",
    }),
  })),

  // Aero Homes - Studio Units (5 units)
  ...Array.from({ length: 5 }, (_, i) => ({
    id: `UNIT-AH-STD-${String(i + 1).padStart(3, "0")}`,
    unitCode: `AH-STD-${i + 1}`,
    propertyId: "PROP-004",
    propertyName: "Aero Homes",
    unitType: "Studio Apartment",
    floor: `Floor ${Math.floor(i / 1) + 1}`,
    area: 30,
    bedrooms: 0,
    bathrooms: 1,
    washroomType: "Common" as const,
    ratePerMonth: 2800,
    status: i < 4 ? ("Occupied" as const) : ("Available" as const),
    utilities: "Excluded" as const,
    ...(i < 4 && {
      tenant: `Individual ${i + 1}`,
      leaseStart: "2024-11-01",
      leaseEnd: "2025-10-31",
    }),
  })),

  // WLP Staff Accommodation (12 rooms)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `UNIT-WLP-SAC-${String(i + 1).padStart(3, "0")}`,
    unitCode: `WLP-SAC-${i + 1}`,
    propertyId: "PROP-001",
    propertyName: "WLP Staff Accommodation",
    unitType: "Staff Room",
    floor: i < 6 ? "First Floor" : "Second Floor",
    area: 18,
    washroomType: "Common" as const,
    ratePerMonth: 2000,
    status: i < 9 ? ("Occupied" as const) : ("Available" as const),
    utilities: "Included" as const,
    ...(i < 9 && {
      tenant: `Staff Member ${i + 1}`,
      leaseStart: "2024-06-01",
      leaseEnd: "2025-05-31",
    }),
  })),
];

// Lease Contracts
export const leaseContracts: LeaseContract[] = [
  {
    id: "LEASE-001",
    contractNo: "AH-2024-001",
    propertyId: "PROP-004",
    propertyName: "Aero Homes",
    unitId: "UNIT-AH-2BHK-001",
    unitCode: "AH-2BHK-1",
    tenantName: "Ahmed Al-Khalifa",
    tenantCompany: "Qatar Petroleum",
    tenantContact: "+974 5555 1111",
    tenantEmail: "ahmed.khalifa@qp.com.qa",
    leaseStart: "2024-09-01",
    leaseEnd: "2025-08-31",
    leaseDuration: 12,
    monthlyRent: 5500,
    securityDeposit: 5500,
    utilitiesIncluded: false,
    paymentTerms: "Monthly in advance",
    status: "Active",
    totalRevenue: 66000,
    renewalDate: "2025-07-01",
  },
  {
    id: "LEASE-002",
    contractNo: "WLP-2024-002",
    propertyId: "PROP-002",
    propertyName: "WLP Workshop & Open Yard",
    unitId: "PROP-002",
    unitCode: "WLP-002",
    tenantName: "Logistics Solutions Qatar",
    tenantCompany: "LSQ Logistics",
    tenantContact: "+974 4444 2222",
    tenantEmail: "operations@lsq.com.qa",
    leaseStart: "2024-01-01",
    leaseEnd: "2026-12-31",
    leaseDuration: 36,
    monthlyRent: 117360,
    securityDeposit: 234720,
    utilitiesIncluded: false,
    paymentTerms: "Quarterly in advance",
    status: "Active",
    totalRevenue: 4224960,
    renewalDate: "2026-10-01",
  },
];

// Property Statistics
export const getPropertyStats = () => {
  const totalProperties = properties.length;
  const totalUnits = properties.reduce((sum, p) => sum + p.totalUnits, 0);
  const occupiedUnits = properties.reduce((sum, p) => sum + p.occupiedUnits, 0);
  const availableUnits = properties.reduce((sum, p) => sum + p.availableUnits, 0);
  const occupancyRate = ((occupiedUnits / totalUnits) * 100).toFixed(1);
  
  const totalMonthlyRevenue = leaseContracts
    .filter(l => l.status === "Active")
    .reduce((sum, l) => sum + l.monthlyRent, 0);
  
  const totalAnnualRevenue = totalMonthlyRevenue * 12;

  return {
    totalProperties,
    totalUnits,
    occupiedUnits,
    availableUnits,
    occupancyRate,
    totalMonthlyRevenue,
    totalAnnualRevenue,
  };
};

// Property by Type
export const getPropertiesByType = () => {
  const commercial = properties.filter(p => p.propertyType === "Commercial").length;
  const residential = properties.filter(p => p.propertyType === "Residential").length;
  const industrial = properties.filter(p => p.propertyType === "Industrial").length;
  const mixedUse = properties.filter(p => p.propertyType === "Mixed-Use").length;

  return { commercial, residential, industrial, mixedUse };
};
