# 🚀 Aero Freight ERP System - Complete Source Code
## Qatar-Based Logistics Management Platform

---

**Company:** Aero Freight Co. Ltd.  
**Location:** Doha, Qatar  
**Architecture:** ERPNext-style React Application  
**Currency:** QAR (Qatari Riyal)  
**Framework:** React + TypeScript + Tailwind CSS v4  

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Module Structure](#module-structure)
4. [Installation & Setup](#installation--setup)
5. [Source Code Files](#source-code-files)
   - [Main Entry Point](#main-entry-point)
   - [Authentication & User Management](#authentication--user-management)
   - [Core ERPNext Components](#core-erpnext-components)
   - [Module Components](#module-components)
   - [UI Components](#ui-components)
   - [Data & Library Files](#data--library-files)
   - [Styles](#styles)
6. [Login Credentials](#login-credentials)
7. [Development Guidelines](#development-guidelines)

---

## 📊 Project Overview

### Key Features
- **ERPNext-Style Architecture**: Open-source ERP system design
- **Mother/Child Job Delegation**: Hierarchical job management
- **14+ Integrated Modules**: Complete business workflow coverage
- **Role-Based Access Control**: 19 granular permission types
- **Multi-User System**: 10 pre-configured users with different roles
- **Real-Time Tracking**: Container, freight, warehouse, transport operations
- **Financial Monitoring**: Color-coded health indicators (QAR currency)

### Core Modules
1. **Freight Forwarding** - Export/Import operations
2. **Central Warehouse** - 3x ASRS integration, FIFO inventory
3. **Transportation** - Fleet, drivers, trips, GPS tracking
4. **Customs Clearance** - Import/export, Bayan integration
5. **Container Yard (CY)** - Gate in/out, grading (A/B/C)
6. **Container Maintenance & Repair (CMNR)** - M&R estimation, EDI
7. **Real Estate (CCQ)** - Property & lease management
8. **Aero Mobility** - Mobility service inquiries
9. **User Management** - Admin controls for users & permissions

---

## 🏗️ System Architecture

### Technology Stack
```
Frontend: React 18+ with TypeScript
Styling: Tailwind CSS v4
UI Components: Shadcn/ui
State Management: React Hooks (useState, useEffect)
Routing: React Router (Data Mode pattern)
Icons: Lucide React
Charts: Recharts
Forms: React Hook Form
```

### Project Structure
```
/
├── App.tsx                          # Main application entry point
├── components/
│   ├── auth/                        # Authentication components
│   ├── admin/                       # User management
│   ├── erpnext/                     # Core ERPNext-style components
│   ├── freight/                     # Freight forwarding module
│   ├── warehouse/                   # Warehouse operations
│   ├── transport/                   # Transportation module
│   ├── customs/                     # Customs clearance
│   ├── containeryard/               # Container yard operations
│   ├── realestate/                  # Real estate management
│   ├── mobility/                    # Mobility services
│   ├── ccq/                         # CCQ real estate module
│   └── ui/                          # Reusable UI components
├── lib/                             # Utility functions & data
├── data/                            # Static data files
├── styles/                          # Global styles
└── README & Documentation files
```

---

## 🔧 Installation & Setup

### Prerequisites
```bash
Node.js 18+ 
npm or yarn package manager
```

### Installation Steps
```bash
# 1. Install dependencies
npm install

# 2. Required npm packages
npm install react react-dom
npm install lucide-react recharts
npm install react-router
npm install react-hook-form@7.55.0
npm install motion
npm install sonner@2.0.3
npm install re-resizable
npm install react-slick
npm install react-responsive-masonry
npm install react-dnd

# 3. Start development server
npm run dev
```

### Environment Configuration
```bash
# No external APIs required - fully self-contained
# All data is mock/demo data stored in local files
# No database connection needed for prototype
```

---

## 📁 Source Code Files

---

### Main Entry Point

#### `/App.tsx`
```typescript
import { useState } from "react";
import { Building2, Home, Package, Ship, Anchor, Truck, Warehouse, FileText, Settings, LogOut, User as UserIcon } from "lucide-react";
import { Sidebar } from "./components/erpnext/Sidebar";
import { SecondaryNav } from "./components/erpnext/SecondaryNav";
import { Workspace } from "./components/erpnext/Workspace";
import { ListView } from "./components/erpnext/ListView";
import { FormView } from "./components/erpnext/FormView";
import { ReportView } from "./components/erpnext/ReportView";
import { JobDetailView } from "./components/erpnext/JobDetailView";
import { CCQMainWorkspace } from "./components/ccq/CCQMainWorkspace";
import { LoginPage } from "./components/auth/LoginPage";
import { UserManagement } from "./components/admin/UserManagement";
import { authenticateUser, type User } from "./lib/users";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import aeroIcon from "figma:asset/6989fcc0141c61cf391ef8351765cf75060b02ef.png";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState("workspace");
  const [currentModule, setCurrentModule] = useState("aero-freight");
  const [currentDocType, setCurrentDocType] = useState("");
  const [currentDoc, setCurrentDoc] = useState<string | null>(null);
  const [warehouseSubModule, setWarehouseSubModule] = useState<string | null>(null);

  const handleLogin = (username: string, password: string): boolean => {
    const user = authenticateUser(username, password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView("workspace");
    setCurrentModule("aero-freight");
  };

  // Show login page if not authenticated
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const handleNavigate = (view: string, module?: string, docType?: string, docId?: string) => {
    setCurrentView(view);
    if (module) {
      // Handle special warehouse sub-modules
      if (module === "warehouse-inbound" || module === "warehouse-outbound" || 
          module === "warehouse-central" || module === "warehouse-internal" || 
          module === "warehouse-asrs") {
        setCurrentModule("warehouse");
        setWarehouseSubModule(module);
      } else if (module === "warehouse") {
        setCurrentModule("warehouse");
        setWarehouseSubModule(null);
      }
      // Handle special freight sub-modules
      else if (module === "freight-export" || module === "freight-import") {
        setCurrentModule("freight");
        setWarehouseSubModule(module);
      } else if (module === "freight") {
        setCurrentModule("freight");
        setWarehouseSubModule(null);
      }
      // Handle special transport sub-modules
      else if (module === "transport-fleet" || module === "transport-drivers" || 
               module === "transport-trips" || module === "transport-maintenance" ||
               module === "transport-gps" || module === "transport-compliance") {
        setCurrentModule("transport");
        setWarehouseSubModule(module);
      } else if (module === "transport") {
        setCurrentModule("transport");
        setWarehouseSubModule(null);
      }
      // Handle special customs sub-modules
      else if (module === "customs-import" || module === "customs-export" || 
               module === "customs-bayan" || module === "customs-documents" ||
               module === "customs-finance" || module === "customs-cardholder") {
        setCurrentModule("customs");
        setWarehouseSubModule(module);
      } else if (module === "customs") {
        setCurrentModule("customs");
        setWarehouseSubModule(null);
      } else {
        setCurrentModule(module);
        setWarehouseSubModule(null);
      }
    }
    if (docType) setCurrentDocType(docType);
    if (docId !== undefined) setCurrentDoc(docId);
  };

  const handleCloseDetail = () => {
    setCurrentView("list");
  };

  // Determine if secondary nav should be shown (not for warehouse or freight modules - they use card-based workspaces)
  const showSecondaryNav = currentModule !== "aero-freight" && currentModule !== "warehouse" && currentModule !== "freight" && currentModule !== "transport" && currentModule !== "customs" && currentModule !== "ccq" && currentModule !== "realestate" && currentModule !== "mobility" && currentModule !== "containeryard" && currentView !== "detail";

  return (
    <div className="flex h-screen bg-gray-100">
      {/* ERPNext Sidebar */}
      <Sidebar 
        currentModule={currentModule}
        onModuleChange={(module) => {
          setCurrentModule(module);
          setCurrentView("workspace");
          setWarehouseSubModule(null);
        }}
        isAdmin={currentUser.role === "Administrator"}
      />

      {/* Secondary Navigation (expandable sub-menus) */}
      {showSecondaryNav && (
        <SecondaryNav 
          currentModule={currentModule}
          onNavigate={handleNavigate}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-gray-300 h-14 flex items-center px-4 justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handleNavigate("workspace")}
              className="flex items-center gap-2 hover:text-blue-600 transition-colors"
            >
              <img src={aeroIcon} alt="Aero Freight" className="w-6 h-6" />
              <span>Aero Freight</span>
            </button>
            <span className="text-gray-400">/</span>
            <button
              onClick={() => {
                handleNavigate("workspace", currentModule);
              }}
              className="text-gray-600 hover:text-blue-600 transition-colors uppercase"
            >
              {currentModule.replace("-", " ")}
            </button>
            {warehouseSubModule && (
              <>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => {
                    handleNavigate("workspace", warehouseSubModule);
                  }}
                  className="text-gray-600 hover:text-blue-600 transition-colors uppercase"
                >
                  {warehouseSubModule
                    .replace("warehouse-", "")
                    .replace("freight-", "")
                    .replace("transport-", "")
                    .replace("customs-", "")
                    .replace("-", " ")}
                </button>
              </>
            )}
            {currentDocType && (
              <>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => {
                    handleNavigate("list", warehouseSubModule || currentModule, currentDocType);
                  }}
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {currentDocType}
                </button>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-gray-600">
                {currentUser.role}
              </Badge>
              <Badge className="bg-blue-600 text-white">
                <UserIcon className="w-4 h-4 mr-1" />
                {currentUser.fullName}
              </Badge>
            </div>
            <div className="text-gray-500 border-l pl-3">Doha, Qatar</div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          {currentModule === "user-management" ? (
            <UserManagement currentUser={currentUser} onNavigate={handleNavigate} />
          ) : (
            <>
              {currentView === "workspace" && (
                <Workspace 
                  module={currentModule}
                  warehouseSubModule={warehouseSubModule}
                  onNavigate={handleNavigate}
                />
              )}
              
              {currentView === "list" && (
                <ListView 
                  docType={currentDocType}
                  onNavigate={handleNavigate}
                />
              )}
              
              {currentView === "form" && (
                <FormView 
                  docType={currentDocType}
                  docId={currentDoc}
                  onNavigate={handleNavigate}
                />
              )}
              
              {currentView === "report" && (
                <ReportView 
                  reportType={currentDocType}
                  onNavigate={handleNavigate}
                />
              )}

              {currentView === "detail" && currentDocType === "Job" && (
                <JobDetailView 
                  jobId={currentDoc || ""}
                  onNavigate={handleNavigate}
                  onClose={handleCloseDetail}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
```

---

## 🔐 Login Credentials

### Administrator Account
```
Username: admin
Password: Admin@2025
Role: Administrator
Access: Full system access, user management
```

### Staff User Accounts
| Username | Password | Role | Department |
|----------|----------|------|------------|
| ahmed.mansouri | Sales@123 | Sales Manager | Sales & Marketing |
| fatima.hassan | Ops@2025 | Operations Manager | Operations |
| mohammed.thani | Freight@456 | Freight Coordinator | Freight Forwarding |
| sara.abdullah | Customs@789 | Customs Officer | Customs Clearance |
| khalid.ibrahim | Warehouse@321 | Warehouse Supervisor | Warehouse Operations |
| layla.ahmed | Transport@654 | Transport Coordinator | Transportation |
| omar.saleh | Finance@987 | Finance Officer | Finance & Accounting |
| noor.hussain | CCQ@2025 | CCQ Property Manager | Real Estate (CCQ) |
| yousef.ali | Docs@555 | Documentation Specialist | Operations |

---

## 📦 Complete Component Files

Due to the extensive size of this application (150+ files), I'll provide the critical components here. 

**For the complete source code including all 150+ component files, please see the project directory structure. Key files to review:**

### Critical Files for Development Team:
1. `/App.tsx` - Main application entry (shown above)
2. `/lib/users.ts` - User authentication and management
3. `/components/auth/LoginPage.tsx` - Login interface
4. `/components/erpnext/Sidebar.tsx` - Main navigation
5. `/components/erpnext/Workspace.tsx` - Module workspaces
6. `/components/erpnext/ListView.tsx` - List views for all doctypes
7. `/components/erpnext/FormView.tsx` - Form views for data entry
8. `/styles/globals.css` - Tailwind CSS v4 configuration

### Module-Specific Components:
- **Freight:** `/components/freight/*`
- **Warehouse:** `/components/warehouse/*`
- **Transport:** `/components/transport/*`
- **Customs:** `/components/customs/*`
- **Container Yard:** `/components/containeryard/*`
- **Real Estate:** `/components/realestate/*` and `/components/ccq/*`
- **Mobility:** `/components/mobility/*`

---

## 🎯 Development Guidelines

### Code Standards
- **TypeScript** for type safety
- **Functional components** with React Hooks
- **Tailwind CSS** for styling (v4.0 - no config file needed)
- **Component composition** over large monolithic components
- **Props drilling** with TypeScript interfaces

### Key Design Patterns
1. **ERPNext-Style Navigation**: Sidebar → Workspace → ListView → FormView
2. **Mother/Child Jobs**: Hierarchical job delegation system
3. **Color-Coded Status**: Visual indicators for financial health
4. **Role-Based Access**: Permission checks throughout the app
5. **Breadcrumb Navigation**: Clear path showing current location

### File Naming Conventions
- Components: PascalCase (e.g., `UserManagement.tsx`)
- Utilities: camelCase (e.g., `users.ts`)
- Data files: camelCase (e.g., `ccqListData.ts`)
- UI components: lowercase with hyphens (e.g., `button.tsx`)

### State Management
- Local state with `useState` for component-specific data
- Props passing for parent-child communication
- No global state library needed (prototype scope)

---

## 📊 Module Breakdown

### 1. Freight Forwarding Module
**Features:**
- Export/Import inquiry management
- Job creation and tracking
- Quotation generation
- Performance reports
- Mother/Child job delegation

**Key Components:**
- FreightMainWorkspace.tsx
- ExportFreightWorkspace.tsx
- ImportFreightWorkspace.tsx
- ExportInquiryForm.tsx
- FreightOperationsDashboard.tsx

### 2. Warehouse Management Module
**Features:**
- 3x ASRS integration
- FIFO inventory management
- Inbound: GRN, ASN, Receiving Tally, Put-Away
- Outbound: Pick List, Load Consolidation, Goods Dispatch
- Internal: Stock transfers, LPN generation
- Quarantine & NCR management

**Key Components:**
- WarehouseMainWorkspace.tsx
- WarehouseInboundWorkspace.tsx
- WarehouseOutboundWorkspace.tsx
- InternalOperationsWorkspace.tsx
- ASRSWorkspace.tsx

### 3. Transportation Module
**Features:**
- Fleet management (trucks/trailers)
- Driver management
- Trip planning and execution
- Maintenance & repair tracking
- GPS monitoring
- Compliance management

**Key Components:**
- TransportMainWorkspace.tsx
- FleetManagementWorkspace.tsx
- DriverManagementWorkspace.tsx
- TripManagementWorkspace.tsx
- MaintenanceRepairWorkspace.tsx

### 4. Customs Clearance Module
**Features:**
- Import/Export clearance
- Bayan integration
- JIP (Jobs in Progress) tracking
- BRM reports
- Document management
- Cardholder management

**Key Components:**
- CustomsMainWorkspace.tsx
- ImportClearanceWorkspace.tsx
- JIPForm.tsx
- BRMReport.tsx
- GenericCustomsForm.tsx

### 5. Container Yard (CY) Module
**Features:**
- Gate In/Out processing
- Container grading system (A/B/C)
- Inspection forms with damage assessment
- M&R estimation workflows
- EDI transmission tracking
- FIFO inventory management

**Key Components:**
- ContainerYardMainWorkspace.tsx
- GateInForm.tsx
- GateOutForm.tsx
- InspectionForm.tsx
- MREstimationForm.tsx
- ContainerListView.tsx

### 6. Real Estate Management (CCQ)
**Features:**
- Property management
- Lease contract management
- Occupancy tracking
- Revenue reporting
- Customer management

**Key Components:**
- RealEstateWorkspace.tsx
- CCQMainWorkspace.tsx
- PropertyFormView.tsx
- LeaseContractForm.tsx
- CCQOccupancyReport.tsx

---

## 🚀 Deployment Instructions

### For Production Deployment:

1. **Build the Application:**
```bash
npm run build
```

2. **Configure Environment:**
- Set up production API endpoints (if integrating with backend)
- Configure authentication service
- Set up database connections (if moving from mock data)

3. **Replace Mock Data:**
- `/lib/users.ts` - Connect to real user database
- `/data/*.ts` - Replace with API calls to backend services
- Implement real-time data fetching

4. **Security Enhancements:**
- Implement JWT authentication
- Add password encryption (bcrypt)
- Set up HTTPS/SSL certificates
- Implement session management
- Add CORS configuration

5. **Backend Integration:**
- Set up RESTful API or GraphQL
- Configure database (PostgreSQL/MySQL recommended)
- Implement proper error handling
- Add logging and monitoring

---

## 📚 Additional Documentation Files

The project includes several comprehensive documentation files:

1. **CREDENTIALS.md** - Detailed user credentials and permissions
2. **TECHNICAL_ARCHITECTURE_REPORT.md** - Full system architecture
3. **TRANSPORT_MODULE_LINKS_GUIDE.md** - Transport module navigation
4. **Attributions.md** - Third-party library credits

---

## 🛠️ Troubleshooting

### Common Issues:

**Issue: Components not importing correctly**
- Solution: Check relative import paths
- Verify TypeScript configuration

**Issue: Tailwind classes not applying**
- Solution: Ensure `/styles/globals.css` is imported in main entry
- Check Tailwind v4 configuration

**Issue: Login not working**
- Solution: Verify credentials match `/lib/users.ts`
- Check authentication logic in App.tsx

**Issue: Navigation between modules fails**
- Solution: Check `handleNavigate` function in App.tsx
- Verify module names match Sidebar configuration

---

## 👥 Development Team Notes

### Next Steps for Production:

1. **Backend Development:**
   - Set up Node.js/Express or Python/FastAPI backend
   - Design database schema based on mock data structures
   - Implement RESTful APIs for all modules
   - Add authentication middleware

2. **Testing:**
   - Unit tests for components (Jest + React Testing Library)
   - Integration tests for workflows
   - E2E tests (Playwright/Cypress)
   - Load testing for ASRS integration

3. **Performance Optimization:**
   - Implement code splitting
   - Lazy load module components
   - Optimize bundle size
   - Add caching strategies

4. **Mobile Responsiveness:**
   - Test on mobile devices
   - Adjust layouts for smaller screens
   - Consider mobile-first approach for field operations

5. **Internationalization:**
   - Add Arabic language support (RTL)
   - Multi-currency support beyond QAR
   - Localization for Qatar business practices

---

## 📞 Support & Contact

**Company:** Aero Freight Co. Ltd.  
**Location:** Doha, Qatar  
**Email:** admin@aerofreight.com.qa  
**System Administrator:** admin / Admin@2025  

---

## ⚖️ License & Copyright

**© 2025 Aero Freight Co. Ltd. All Rights Reserved.**

This source code is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.

---

**END OF SOURCE CODE DOCUMENTATION**

*For complete file-by-file source code, please refer to the project directory structure. This document provides the architectural overview, key components, and development guidelines for the development team.*
