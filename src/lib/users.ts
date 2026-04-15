// User types and authentication data

/**
 * DEMO LOGIN CREDENTIALS
 * =====================
 * Each user has a unique password for security
 * 
 * Administrator Account:
 * - Username: admin
 * - Password: Admin@2025
 * - Full Access: Yes
 * - Can Create Users: Yes
 * 
 * Staff Accounts (with unique passwords):
 * 1. ahmed.mansouri - Sales Manager (Password: Sales@123)
 * 2. fatima.hassan - Operations Manager (Password: Ops@2025)
 * 3. mohammed.thani - Freight Coordinator (Password: Freight@456)
 * 4. sara.abdullah - Customs Officer (Password: Customs@789)
 * 5. khalid.ibrahim - Warehouse Supervisor (Password: Warehouse@321)
 * 6. layla.ahmed - Transport Coordinator (Password: Transport@654)
 * 7. omar.saleh - Finance Officer (Password: Finance@987)
 * 8. noor.hussain - CCQ Property Manager (Password: CCQ@2025)
 * 9. yousef.ali - Documentation Specialist (Password: Docs@555)
 */

export interface User {
  id: string;
  username: string;
  password: string;
  fullName: string;
  email: string;
  role: string;
  department: string;
  permissions: string[];
  isActive: boolean;
  createdDate: string;
  lastLogin?: string;
}

// Initial dummy users
export const initialUsers: User[] = [
  {
    id: "USR-001",
    username: "admin",
    password: "Admin@2025",
    fullName: "System Administrator",
    email: "admin@aerofreight.com.qa",
    role: "Administrator",
    department: "IT & Systems",
    permissions: ["all"],
    isActive: true,
    createdDate: "2024-01-01",
    lastLogin: "2025-12-14",
  },
  {
    id: "USR-002",
    username: "ahmed.mansouri",
    password: "Sales@123",
    fullName: "Ahmed Al-Mansouri",
    email: "ahmed.mansouri@aerofreight.com.qa",
    role: "Sales Manager",
    department: "Sales & Marketing",
    permissions: ["freight", "enquiry", "quotation", "reports"],
    isActive: true,
    createdDate: "2024-02-15",
    lastLogin: "2025-12-13",
  },
  {
    id: "USR-003",
    username: "fatima.hassan",
    password: "Ops@2025",
    fullName: "Fatima Hassan",
    email: "fatima.hassan@aerofreight.com.qa",
    role: "Operations Manager",
    department: "Operations",
    permissions: ["freight", "warehouse", "jobs", "reports"],
    isActive: true,
    createdDate: "2024-02-20",
    lastLogin: "2025-12-14",
  },
  {
    id: "USR-004",
    username: "mohammed.thani",
    password: "Freight@456",
    fullName: "Mohammed Al-Thani",
    email: "mohammed.thani@aerofreight.com.qa",
    role: "Freight Coordinator",
    department: "Freight Forwarding",
    permissions: ["freight", "jobs", "documentation"],
    isActive: true,
    createdDate: "2024-03-10",
    lastLogin: "2025-12-12",
  },
  {
    id: "USR-005",
    username: "sara.abdullah",
    password: "Customs@789",
    fullName: "Sara Abdullah",
    email: "sara.abdullah@aerofreight.com.qa",
    role: "Customs Officer",
    department: "Customs Clearance",
    permissions: ["customs", "documentation", "reports"],
    isActive: true,
    createdDate: "2024-03-15",
    lastLogin: "2025-12-13",
  },
  {
    id: "USR-006",
    username: "khalid.ibrahim",
    password: "Warehouse@321",
    fullName: "Khalid Ibrahim",
    email: "khalid.ibrahim@aerofreight.com.qa",
    role: "Warehouse Supervisor",
    department: "Warehouse Operations",
    permissions: ["warehouse", "inventory", "asrs", "reports"],
    isActive: true,
    createdDate: "2024-04-01",
    lastLogin: "2025-12-14",
  },
  {
    id: "USR-007",
    username: "layla.ahmed",
    password: "Transport@654",
    fullName: "Layla Ahmed",
    email: "layla.ahmed@aerofreight.com.qa",
    role: "Transport Coordinator",
    department: "Transportation",
    permissions: ["transport", "fleet", "trips", "reports"],
    isActive: true,
    createdDate: "2024-04-15",
    lastLogin: "2025-12-13",
  },
  {
    id: "USR-008",
    username: "omar.saleh",
    password: "Finance@987",
    fullName: "Omar Saleh",
    email: "omar.saleh@aerofreight.com.qa",
    role: "Finance Officer",
    department: "Finance & Accounting",
    permissions: ["reports", "finance", "invoicing"],
    isActive: true,
    createdDate: "2024-05-01",
    lastLogin: "2025-12-14",
  },
  {
    id: "USR-009",
    username: "noor.hussain",
    password: "CCQ@2025",
    fullName: "Noor Hussain",
    email: "noor.hussain@aerofreight.com.qa",
    role: "CCQ Property Manager",
    department: "Real Estate (CCQ)",
    permissions: ["ccq", "contracts", "customers", "reports"],
    isActive: true,
    createdDate: "2024-06-01",
    lastLogin: "2025-12-12",
  },
  {
    id: "USR-010",
    username: "yousef.ali",
    password: "Docs@555",
    fullName: "Yousef Ali",
    email: "yousef.ali@aerofreight.com.qa",
    role: "Documentation Specialist",
    department: "Operations",
    permissions: ["documentation", "freight", "customs"],
    isActive: true,
    createdDate: "2024-07-01",
    lastLogin: "2025-12-13",
  },
];

// User management functions
let users = [...initialUsers];

export function authenticateUser(username: string, password: string): User | null {
  const user = users.find(
    (u) => u.username === username && u.password === password && u.isActive
  );
  
  if (user) {
    user.lastLogin = new Date().toISOString().split('T')[0];
  }
  
  return user || null;
}

export function getAllUsers(): User[] {
  return users;
}

export function getActiveUsers(): User[] {
  return users.filter(u => u.isActive);
}

export function getUserById(id: string): User | undefined {
  return users.find(u => u.id === id);
}

export function createUser(userData: Omit<User, "id" | "createdDate">): User {
  const newUser: User = {
    ...userData,
    id: `USR-${String(users.length + 1).padStart(3, "0")}`,
    createdDate: new Date().toISOString().split('T')[0],
  };
  
  users.push(newUser);
  return newUser;
}

export function updateUser(id: string, updates: Partial<User>): User | null {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  
  users[index] = { ...users[index], ...updates };
  return users[index];
}

export function deactivateUser(id: string): boolean {
  const user = users.find(u => u.id === id);
  if (!user || user.role === "Administrator") return false;
  
  user.isActive = false;
  return true;
}

export function activateUser(id: string): boolean {
  const user = users.find(u => u.id === id);
  if (!user) return false;
  
  user.isActive = true;
  return true;
}

export function deleteUser(id: string): boolean {
  const user = users.find(u => u.id === id);
  if (!user || user.role === "Administrator") return false;
  
  users = users.filter(u => u.id !== id);
  return true;
}

export function resetUserPassword(id: string, newPassword: string): boolean {
  const user = users.find(u => u.id === id);
  if (!user) return false;
  
  user.password = newPassword;
  return true;
}

// Role-based permissions
export const roles = [
  "Administrator",
  "Sales Manager",
  "Operations Manager",
  "Freight Coordinator",
  "Customs Officer",
  "Warehouse Supervisor",
  "Transport Coordinator",
  "Finance Officer",
  "CCQ Property Manager",
  "Documentation Specialist",
  "Sales Executive",
  "Operations Assistant",
];

export const departments = [
  "IT & Systems",
  "Sales & Marketing",
  "Operations",
  "Freight Forwarding",
  "Customs Clearance",
  "Warehouse Operations",
  "Transportation",
  "Finance & Accounting",
  "Real Estate (CCQ)",
  "Human Resources",
];

export const permissionOptions = [
  { value: "all", label: "Full Access (Administrator)" },
  { value: "freight", label: "Freight Forwarding" },
  { value: "warehouse", label: "Warehouse Management" },
  { value: "customs", label: "Customs Clearance" },
  { value: "transport", label: "Transportation" },
  { value: "ccq", label: "Real Estate (CCQ)" },
  { value: "enquiry", label: "Enquiry Management" },
  { value: "quotation", label: "Quotation Management" },
  { value: "jobs", label: "Job Management" },
  { value: "documentation", label: "Documentation" },
  { value: "inventory", label: "Inventory Management" },
  { value: "asrs", label: "ASRS Operations" },
  { value: "fleet", label: "Fleet Management" },
  { value: "trips", label: "Trip Management" },
  { value: "contracts", label: "Contract Management" },
  { value: "customers", label: "Customer Management" },
  { value: "reports", label: "Reports & Analytics" },
  { value: "finance", label: "Finance & Accounting" },
  { value: "invoicing", label: "Invoicing" },
];