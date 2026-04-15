# AERO FREIGHT ERP SYSTEM
## Frontend & Backend Architecture Documentation
### Deployment Team Technical Guide

---

**Document Information**

- **Company:** Aero Freight Co. Ltd.
- **Location:** Doha, Qatar
- **Document Version:** 1.0
- **Date:** April 15, 2026
- **Prepared For:** Deployment & Development Team
- **Document Type:** Technical Architecture Specification

---

**Document Status:** FINAL DRAFT  
**Classification:** Internal Use Only  
**Distribution:** Development Team, IT Operations, Management  

---

## TABLE OF CONTENTS

1. [Executive Summary](#executive-summary)
2. [Current Architecture Overview](#current-architecture-overview)
3. [Frontend Architecture (Implemented)](#frontend-architecture-implemented)
4. [Backend Architecture (Required for Production)](#backend-architecture-required-for-production)
5. [Database Design](#database-design)
6. [API Specifications](#api-specifications)
7. [Security Architecture](#security-architecture)
8. [Deployment Architecture](#deployment-architecture)
9. [Migration Roadmap](#migration-roadmap)
10. [Technical Requirements](#technical-requirements)
11. [Risk Assessment](#risk-assessment)
12. [Appendices](#appendices)

---

## 1. EXECUTIVE SUMMARY

### 1.1 Project Overview

The Aero Freight ERP System is a comprehensive logistics and freight management platform designed for Qatar-based operations. The system currently exists as a fully functional **frontend prototype** with 150+ components covering 14 business modules.

### 1.2 Current State

**Status:** Frontend Complete | Backend Required

The application has:
- ✅ **Complete React Frontend** - Production-ready UI with 150+ components
- ✅ **Full User Interface** - 14 integrated modules with ERPNext-style navigation
- ✅ **Mock Data Layer** - Demonstration data for all features
- ❌ **No Backend Server** - All logic runs in browser
- ❌ **No Database** - Data resets on page refresh
- ❌ **No Security** - Client-side authentication only

### 1.3 Deployment Objective

Transform the prototype into a production-ready system by implementing:
1. Backend server infrastructure (Node.js or Python)
2. PostgreSQL/MySQL database
3. RESTful API layer
4. JWT-based authentication
5. Production security measures
6. Cloud deployment configuration

### 1.4 Key Modules

| Module | Components | Status | Priority |
|--------|-----------|--------|----------|
| Freight Forwarding | 10 | Frontend Complete | HIGH |
| Warehouse Management | 25 | Frontend Complete | HIGH |
| Transportation | 8 | Frontend Complete | MEDIUM |
| Customs Clearance | 5 | Frontend Complete | HIGH |
| Container Yard & CMNR | 5 | Frontend Complete | MEDIUM |
| Real Estate (CCQ) | 8 | Frontend Complete | LOW |
| Mobility Services | 3 | Frontend Complete | LOW |
| User Management | 1 | Frontend Complete | HIGH |

---

## 2. CURRENT ARCHITECTURE OVERVIEW

### 2.1 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CURRENT SYSTEM (Prototype)                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌───────────────────────────────────────────────────────────┐    │
│  │              WEB BROWSER (Client Side)                    │    │
│  │                                                            │    │
│  │  ┌──────────────────────────────────────────────────┐    │    │
│  │  │         REACT APPLICATION                        │    │    │
│  │  │  - TypeScript                                    │    │    │
│  │  │  - Tailwind CSS v4                               │    │    │
│  │  │  - 150+ Components                               │    │    │
│  │  │  - React Router                                  │    │    │
│  │  └──────────────────────────────────────────────────┘    │    │
│  │                                                            │    │
│  │  ┌──────────────────────────────────────────────────┐    │    │
│  │  │         MOCK DATA LAYER                          │    │    │
│  │  │  - /lib/users.ts (hardcoded users)              │    │    │
│  │  │  - /data/ccqListData.ts                         │    │    │
│  │  │  - /data/customsListData.ts                     │    │    │
│  │  │  - Component-level mock data                    │    │    │
│  │  └──────────────────────────────────────────────────┘    │    │
│  │                                                            │    │
│  │  ⚠️  NO BACKEND SERVER                                    │    │
│  │  ⚠️  NO DATABASE                                          │    │
│  │  ⚠️  NO PERSISTENCE                                       │    │
│  │                                                            │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack (Current)

**Frontend Technologies:**

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18+ | UI Framework |
| TypeScript | Latest | Type Safety |
| Tailwind CSS | v4.0 | Styling |
| React Router | Latest | Navigation |
| Lucide React | Latest | Icons |
| Recharts | Latest | Data Visualization |
| React Hook Form | 7.55.0 | Form Management |
| Motion | Latest | Animations |
| Shadcn/UI | Latest | UI Components |

**Build Tools:**

- Vite (Development Server)
- TypeScript Compiler
- PostCSS (Tailwind)

### 2.3 Current Limitations

| Limitation | Impact | Severity |
|-----------|--------|----------|
| No data persistence | All data lost on refresh | CRITICAL |
| Client-side authentication | No real security | CRITICAL |
| No API layer | Cannot integrate with external systems | HIGH |
| Plain text passwords | Major security vulnerability | CRITICAL |
| No multi-user support | Cannot track concurrent users | HIGH |
| No audit logging | No compliance tracking | MEDIUM |
| No file uploads | Cannot store documents | MEDIUM |
| No email notifications | No automated alerts | LOW |

---

## 3. FRONTEND ARCHITECTURE (IMPLEMENTED)

### 3.1 Component Hierarchy

```
App.tsx (Root Component)
│
├── LoginPage.tsx (Authentication UI)
│   ├── Card (UI)
│   ├── Input (Username/Password)
│   └── Button (Submit)
│
├── Sidebar.tsx (Main Navigation)
│   ├── Home
│   ├── Freight Module
│   ├── Warehouse Module
│   ├── Transport Module
│   ├── Customs Module
│   ├── Container Yard Module
│   ├── Real Estate Module
│   ├── Mobility Module
│   └── User Management (Admin Only)
│
├── SecondaryNav.tsx (Sub-menus)
│   └── Dynamic based on current module
│
└── Main Content Area
    │
    ├── Workspace.tsx (Module Dashboard)
    │   ├── FreightMainWorkspace
    │   ├── WarehouseMainWorkspace
    │   ├── TransportMainWorkspace
    │   ├── CustomsMainWorkspace
    │   ├── ContainerYardMainWorkspace
    │   └── RealEstateWorkspace
    │
    ├── ListView.tsx (Data Tables)
    │   └── Generic table for all DocTypes
    │
    ├── FormView.tsx (Data Entry Forms)
    ���   └── Generic form for all DocTypes
    │
    ├── ReportView.tsx (Analytics)
    │   └── Charts and reports
    │
    └── JobDetailView.tsx (Detailed Views)
        └── Mother/Child job hierarchy
```

### 3.2 State Management

**Current Implementation:**

```typescript
// App.tsx - Main State
const [currentUser, setCurrentUser] = useState<User | null>(null);
const [currentView, setCurrentView] = useState("workspace");
const [currentModule, setCurrentModule] = useState("aero-freight");
const [currentDocType, setCurrentDocType] = useState("");
const [currentDoc, setCurrentDoc] = useState<string | null>(null);
const [warehouseSubModule, setWarehouseSubModule] = useState<string | null>(null);
```

**State Flow:**

1. User logs in → `setCurrentUser(user)`
2. User clicks module → `setCurrentModule("freight")`
3. User clicks list → `setCurrentView("list")` + `setCurrentDocType("Inquiry")`
4. User clicks form → `setCurrentView("form")`

**No Global State Management:**
- No Redux
- No Zustand
- No Context API
- Pure props drilling (sufficient for current scope)

### 3.3 Routing Strategy

**Pattern:** React Router Data Mode

```typescript
// Navigation handled by handleNavigate function
handleNavigate(view: string, module?: string, docType?: string, docId?: string)

// Examples:
handleNavigate("workspace", "freight")
handleNavigate("list", "freight", "Export Inquiry")
handleNavigate("form", "freight", "Export Inquiry", "INQ-001")
```

**URL Structure (Recommended for Production):**

```
/                           → Home workspace
/freight                    → Freight main workspace
/freight/export             → Export freight workspace
/freight/inquiries          → Inquiry list view
/freight/inquiries/new      → New inquiry form
/freight/inquiries/:id      → Edit inquiry form
/freight/jobs               → Job list view
/freight/jobs/:id           → Job detail view
/warehouse                  → Warehouse main workspace
/warehouse/inbound          → Inbound workspace
/warehouse/inbound/grn      → GRN list
/warehouse/inbound/grn/new  → New GRN form
```

### 3.4 Module Breakdown

#### 3.4.1 Freight Forwarding Module

**Components:**
- FreightMainWorkspace.tsx (Dashboard)
- ExportFreightWorkspace.tsx (Export operations)
- ImportFreightWorkspace.tsx (Import operations)
- ExportInquiryForm.tsx (Create inquiry)
- ExportInquiryList.tsx (List view)
- ExportJobList.tsx (Job list)
- ImportInquiryList.tsx (Import inquiries)
- ImportJobList.tsx (Import jobs)
- FreightOperationsDashboard.tsx (Analytics)
- FreightPerformanceReport.tsx (Reports)

**Features:**
- Export/Import inquiry management
- Quotation generation
- Job creation (Mother/Child delegation)
- Performance tracking
- Financial monitoring (QAR)

#### 3.4.2 Warehouse Management Module

**Components:** (25 total)

**Inbound Operations:**
- GRNForm.tsx (Goods Receipt Note)
- ASNForm.tsx (Advanced Shipping Notice)
- ReceivingTallyForm.tsx (Physical counting)
- PutAwayForm.tsx (Storage allocation)

**Outbound Operations:**
- PickListForm.tsx (Order picking)
- LoadConsolidationForm.tsx (Shipment consolidation)
- GoodsDispatchForm.tsx (Dispatch documentation)
- DeliveryOrderForm.tsx (Customer delivery)

**Internal Operations:**
- InternalTransferForm.tsx (Stock movements)
- LPNGenerationForm.tsx (License plate numbers)
- StockPreallocationForm.tsx (Reserved inventory)
- QuarantineForm.tsx (Quality hold)
- NCRForm.tsx (Non-conformance reports)

**ASRS Integration:**
- ASRSWorkspace.tsx (3x ASRS systems)
- FIFO inventory management
- Automated storage/retrieval

**Central Warehouse:**
- CentralWarehouseWorkspace.tsx
- CentralWarehouseForm.tsx
- InventoryReport.tsx

#### 3.4.3 Transportation Module

**Components:**
- TransportMainWorkspace.tsx (Dashboard)
- FleetManagementWorkspace.tsx (Vehicles)
- DriverManagementWorkspace.tsx (Driver records)
- TripManagementWorkspace.tsx (Trip planning)
- MaintenanceRepairWorkspace.tsx (M&R tracking)
- GenericTransportForm.tsx (Multi-purpose form)
- TripInquiryForm.tsx (Trip requests)
- TruckTrailerMasterForm.tsx (Fleet master data)

**Features:**
- Fleet management (trucks/trailers)
- Driver assignment
- Trip scheduling
- GPS tracking (mock)
- Maintenance logging
- Compliance tracking

#### 3.4.4 Customs Clearance Module

**Components:**
- CustomsMainWorkspace.tsx (Dashboard)
- ImportClearanceWorkspace.tsx (Import clearance)
- GenericCustomsForm.tsx (Multi-purpose form)
- JIPForm.tsx (Jobs in Progress)
- BRMReport.tsx (Bayan Report Management)

**Features:**
- Import/Export declarations
- Bayan integration (Qatar customs)
- Document management
- JIP tracking
- Cardholder management
- Customs finance

#### 3.4.5 Container Yard & CMNR Module

**Components:**
- ContainerYardMainWorkspace.tsx
- GateInForm.tsx (Container receipt)
- GateOutForm.tsx (Container release)
- InspectionForm.tsx (Damage assessment)
- MREstimationForm.tsx (Repair estimation)
- ContainerListView.tsx (Inventory)

**Features:**
- Gate In/Out processing
- Container grading (A/B/C)
- Inspection with damage photos
- M&R workflow
- EDI transmission tracking
- FIFO inventory

#### 3.4.6 Real Estate Module (CCQ)

**Components:**
- RealEstateWorkspace.tsx (Main workspace)
- CCQMainWorkspace.tsx (CCQ specific)
- PropertyFormView.tsx (Property details)
- PropertyEditForm.tsx (Edit property)
- PropertyListView.tsx (Property list)
- LeaseContractForm.tsx (Lease creation)
- LeaseListView.tsx (Contract list)
- CCQOccupancyReport.tsx (Occupancy analytics)
- CCQRevenueReport.tsx (Revenue tracking)

**Features:**
- Property management
- Lease contracts
- Customer management
- Occupancy tracking
- Revenue reporting
- Maintenance requests

#### 3.4.7 Mobility Services Module

**Components:**
- MobilityMainWorkspace.tsx
- MobilityInquiryForm.tsx
- MobilityInquiryList.tsx

**Features:**
- Mobility service inquiries
- Vehicle rental requests
- Service tracking

#### 3.4.8 User Management Module (Admin)

**Components:**
- UserManagement.tsx

**Features:**
- Create/Edit/Delete users
- Role assignment
- Permission management
- Password reset
- User activation/deactivation
- Activity tracking

### 3.5 UI Components Library

**50+ Reusable Components from Shadcn/UI:**

**Form Components:**
- Button, Input, Label, Textarea
- Select, Checkbox, Radio Group
- Switch, Slider
- Calendar, Date Picker

**Layout Components:**
- Card, Dialog, Sheet, Drawer
- Tabs, Accordion, Collapsible
- Separator, Aspect Ratio

**Data Display:**
- Table, Badge, Avatar
- Alert, Skeleton
- Progress, Chart

**Navigation:**
- Breadcrumb, Pagination
- Menubar, Navigation Menu
- Sidebar, Dropdown Menu

**Overlays:**
- Popover, Tooltip, Hover Card
- Alert Dialog, Context Menu

---

## 4. BACKEND ARCHITECTURE (REQUIRED FOR PRODUCTION)

### 4.1 Recommended Technology Stack

**Option 1: Node.js Stack (Recommended)**

| Component | Technology | Justification |
|-----------|-----------|---------------|
| Runtime | Node.js 18+ | JavaScript ecosystem, TypeScript support |
| Framework | Express.js | Lightweight, flexible, large community |
| ORM | Prisma | Type-safe, modern, excellent DX |
| Database | PostgreSQL 14+ | Robust, ACID compliant, JSON support |
| Authentication | JWT + bcrypt | Industry standard, stateless |
| Validation | Zod | TypeScript-first, runtime validation |
| File Upload | Multer | Express middleware, well-tested |
| Email | Nodemailer | Feature-rich, supports all providers |
| PDF Generation | PDFKit | Comprehensive PDF creation |
| Job Queue | Bull | Redis-based, reliable background jobs |

**Option 2: Python Stack (Alternative)**

| Component | Technology | Justification |
|-----------|-----------|---------------|
| Runtime | Python 3.11+ | Excellent data processing |
| Framework | FastAPI | Modern, async, auto-documentation |
| ORM | SQLAlchemy | Mature, flexible |
| Database | PostgreSQL 14+ | Same as Node.js option |
| Authentication | JWT + passlib | Python standard |
| Validation | Pydantic | Built into FastAPI |

**Recommendation: Node.js Stack**
- Same language as frontend (TypeScript)
- Better integration with React
- Larger pool of full-stack developers
- Faster prototyping

### 4.2 Backend Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                    PRODUCTION ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌───────────────────────────────────────────────────────────┐    │
│  │                  CLIENT TIER                              │    │
│  │  ┌────────────────────────────────────────────────┐      │    │
│  │  │  React Frontend (Existing Code)                │      │    │
│  │  │  - 150+ Components                             │      │    │
│  │  │  - Tailwind CSS                                │      │    │
│  │  │  - TypeScript                                  │      │    │
│  │  └────────────────────────────────────────────────┘      │    │
│  └───────────────────────────────────────────────────────────┘    │
│                            ↕                                        │
│                    HTTPS/REST API                                  │
│                            ↕                                        │
│  ┌───────────────────────────────────────────────────────────┐    │
│  │                  APPLICATION TIER                         │    │
│  │                                                            │    │
│  │  ┌────────────────────────────────────────────────┐      │    │
│  │  │  API Gateway / Load Balancer                   │      │    │
│  │  │  - Nginx / AWS ALB                             │      │    │
│  │  │  - SSL Termination                             │      │    │
│  │  │  - Rate Limiting                               │      │    │
│  │  └────────────────────────────────────────────────┘      │    │
│  │                                                            │    │
│  │  ┌────────────────────────────────────────────────┐      │    │
│  │  │  Node.js Application Server (Express)          │      │    │
│  │  │                                                 │      │    │
│  │  │  ┌─────────────────────────────────────┐       │      │    │
│  │  │  │  Authentication Middleware          │       │      │    │
│  │  │  │  - JWT Validation                   │       │      │    │
│  │  │  │  - Role-Based Access Control        │       │      │    │
│  │  │  └─────────────────────────────────────┘       │      │    │
│  │  │                                                 │      │    │
│  │  │  ┌─────────────────────────────────────┐       │      │    │
│  │  ��  │  Route Handlers                     │       │      │    │
│  │  │  │  - /api/auth/*                      │       │      │    │
│  │  │  │  - /api/freight/*                   │       │      │    │
│  │  │  │  - /api/warehouse/*                 │       │      │    │
│  │  │  │  - /api/transport/*                 │       │      │    │
│  │  │  │  - /api/customs/*                   │       │      │    │
│  │  │  │  - /api/containeryard/*             │       │      │    │
│  │  │  │  - /api/realestate/*                │       │      │    │
│  │  │  │  - /api/users/*                     │       │      │    │
│  │  │  └─────────────────────────────────────┘       │      │    │
│  │  │                                                 │      │    │
│  │  │  ┌─────────────────────────────────────┐       │      │    │
│  │  │  │  Business Logic Layer               │       │      │    │
│  │  │  │  - FreightService                   │       │      │    │
│  │  │  │  - WarehouseService                 │       │      │    │
│  │  │  │  - TransportService                 │       │      │    │
│  │  │  │  - CustomsService                   │       │      │    │
│  │  │  │  - UserService                      │       │      │    │
│  │  │  │  - NotificationService              │       │      │    │
│  │  │  └─────────────────────────────────────┘       │      │    │
│  │  │                                                 │      │    │
│  │  │  ┌─────────────────────────────────────┐       │      │    │
│  │  │  │  Data Access Layer (Prisma ORM)     │       │      │    │
│  │  │  │  - Models                           │       │      │    │
│  │  │  │  - Migrations                       │       │      │    │
│  │  │  │  - Query Builder                    │       │      │    │
│  │  │  └─────────────────────────────────────┘       │      │    │
│  │  │                                                 │      │    │
│  │  └────────────────────────────────────────────────┘      │    │
│  │                                                            │    │
│  └───────────────────────────────────────────────────────────┘    │
│                            ↕                                        │
│  ┌───────────────────────────────────────────────────────────┐    │
│  │                  DATA TIER                                │    │
│  │                                                            │    │
│  │  ┌────────────────────────────────────────────────┐      │    │
│  │  │  PostgreSQL Database (Primary)                 │      │    │
│  │  │  - Users, Roles, Permissions                   │      │    │
│  │  │  - Freight: Inquiries, Jobs, Quotations        │      │    │
│  │  │  - Warehouse: Inventory, Movements             │      │    │
│  │  │  - Transport: Trips, Vehicles, Drivers         │      │    │
│  │  │  - Customs: Declarations, Documents            │      │    │
│  │  │  - Containers: Inventory, Inspections          │      │    │
│  │  │  - Properties: Leases, Contracts               │      │    │
│  │  │  - Audit Logs                                  │      │    │
│  │  └────────────────────────────────────────────────┘      │    │
│  │                                                            │    │
│  │  ┌────────────────────────────────────────────────┐      │    │
│  │  │  Redis Cache (Optional)                        │      │    │
│  │  │  - Session Storage                             │      │    │
│  │  │  - Real-time Data Cache                        │      │    │
│  │  │  - Job Queue (Bull)                            │      │    │
│  │  └────────────────────────────────────────────────┘      │    │
│  │                                                            │    │
│  │  ┌────────────────────────────────────────────────┐      │    │
│  │  │  File Storage                                  │      │    │
│  │  │  - AWS S3 / Local Storage                     │      │    │
│  │  │  - Documents, Images, PDFs                     │      │    │
│  │  └────────────────────────────────────────────────┘      │    │
│  │                                                            │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.3 Backend Project Structure

```
backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.ts              # Database connection configuration
│   │   ├── jwt.ts                   # JWT secret and configuration
│   │   ├── email.ts                 # Email service configuration
│   │   ├── upload.ts                # File upload configuration
│   │   └── env.ts                   # Environment variables
│   │
│   ├── models/                      # Prisma models (auto-generated)
│   │   └── schema.prisma            # Database schema definition
│   │
│   ├── controllers/                 # Request handlers
│   │   ├── authController.ts        # Login, logout, register
│   │   ├── userController.ts        # User CRUD operations
│   │   ├── freightController.ts     # Freight inquiries, jobs
│   │   ├── warehouseController.ts   # Inventory, GRN, dispatch
│   │   ├── transportController.ts   # Trips, fleet, drivers
│   │   ├── customsController.ts     # Declarations, clearance
│   │   ├── containerController.ts   # Gate in/out, inspections
│   │   └── propertyController.ts    # Properties, leases
│   │
│   ├── services/                    # Business logic
│   │   ├── authService.ts           # Authentication logic
│   │   ├── userService.ts           # User management logic
│   │   ├── freightService.ts        # Freight business rules
│   │   ├── warehouseService.ts      # Inventory management
│   │   ├── transportService.ts      # Trip planning logic
│   │   ├── customsService.ts        # Customs workflows
│   │   ├── notificationService.ts   # Email/SMS notifications
│   │   └── reportService.ts         # Report generation
│   │
│   ├── routes/                      # API route definitions
│   │   ├── index.ts                 # Main router
│   │   ├── auth.routes.ts           # /api/auth/*
│   │   ├── users.routes.ts          # /api/users/*
│   │   ├── freight.routes.ts        # /api/freight/*
│   │   ├── warehouse.routes.ts      # /api/warehouse/*
│   │   ├── transport.routes.ts      # /api/transport/*
│   │   ├── customs.routes.ts        # /api/customs/*
│   │   ├── containeryard.routes.ts  # /api/containeryard/*
│   │   └── properties.routes.ts     # /api/properties/*
│   │
│   ├── middleware/
│   │   ├── authenticate.ts          # JWT token validation
│   │   ├── authorize.ts             # Role-based access control
│   │   ├── validate.ts              # Request validation (Zod)
│   │   ├── errorHandler.ts          # Global error handling
│   │   ├── logger.ts                # Request logging
│   │   └── rateLimit.ts             # Rate limiting
│   │
│   ├── utils/
│   │   ├── jwt.ts                   # JWT helper functions
│   │   ├── password.ts              # Password hashing (bcrypt)
│   │   ├── email.ts                 # Email sending utilities
│   │   ├── pdf.ts                   # PDF generation
│   │   ├── excel.ts                 # Excel export
│   │   └── validators.ts            # Custom validators
│   │
│   ├── types/
│   │   ├── express.d.ts             # Express type extensions
│   │   ├── user.types.ts            # User-related types
│   │   ├── freight.types.ts         # Freight types
│   │   └── common.types.ts          # Shared types
│   │
│   └── server.ts                    # Express application entry point
│
├── prisma/
│   ├── schema.prisma                # Prisma schema
│   ├── migrations/                  # Database migrations
│   └── seed.ts                      # Database seeding script
│
├── tests/
│   ├── unit/                        # Unit tests
│   ├── integration/                 # Integration tests
│   └── e2e/                         # End-to-end tests
│
├── .env                             # Environment variables
├── .env.example                     # Environment template
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
└── README.md                        # Backend documentation
```

### 4.4 Key Backend Files

#### 4.4.1 Server Entry Point (src/server.ts)

```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { PrismaClient } from '@prisma/client';

// Import routes
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/users.routes';
import freightRoutes from './routes/freight.routes';
import warehouseRoutes from './routes/warehouse.routes';
import transportRoutes from './routes/transport.routes';
import customsRoutes from './routes/customs.routes';

// Import middleware
import { errorHandler } from './middleware/errorHandler';
import { authenticate } from './middleware/authenticate';

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // CORS configuration
app.use(express.json()); // JSON body parser
app.use(morgan('combined')); // Request logging

// Public routes (no authentication required)
app.use('/api/auth', authRoutes);

// Protected routes (authentication required)
app.use('/api/users', authenticate, userRoutes);
app.use('/api/freight', authenticate, freightRoutes);
app.use('/api/warehouse', authenticate, warehouseRoutes);
app.use('/api/transport', authenticate, transportRoutes);
app.use('/api/customs', authenticate, customsRoutes);

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
```

#### 4.4.2 Authentication Middleware (src/middleware/authenticate.ts)

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
      role: string;
    };

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        username: true,
        fullName: true,
        email: true,
        role: true,
        department: true,
        permissions: true,
        isActive: true,
      },
    });

    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
```

#### 4.4.3 Authorization Middleware (src/middleware/authorize.ts)

```typescript
import { Request, Response, NextFunction } from 'express';

export function authorize(allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'Access denied. Insufficient permissions.' 
      });
    }

    next();
  };
}

export function checkPermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const hasPermission = 
      req.user.permissions.includes('all') ||
      req.user.permissions.includes(permission);

    if (!hasPermission) {
      return res.status(403).json({ 
        error: 'Access denied. Insufficient permissions.' 
      });
    }

    next();
  };
}
```

---

## 5. DATABASE DESIGN

### 5.1 Database Schema Overview

**Database Management System:** PostgreSQL 14+

**Total Tables:** 25+ tables

**Schema Categories:**
1. **Authentication & Users** (3 tables)
2. **Freight Module** (5 tables)
3. **Warehouse Module** (8 tables)
4. **Transport Module** (6 tables)
5. **Customs Module** (4 tables)
6. **Container Yard Module** (3 tables)
7. **Real Estate Module** (4 tables)
8. **System Tables** (2 tables)

### 5.2 Core Database Tables

#### 5.2.1 Users & Authentication

**Table: users**

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  role VARCHAR(50) NOT NULL,
  department VARCHAR(50) NOT NULL,
  permissions JSONB DEFAULT '[]',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP,
  created_by UUID REFERENCES users(id),
  CONSTRAINT valid_role CHECK (role IN (
    'Administrator',
    'Sales Manager',
    'Operations Manager',
    'Freight Coordinator',
    'Customs Officer',
    'Warehouse Supervisor',
    'Transport Coordinator',
    'Finance Officer',
    'CCQ Property Manager',
    'Documentation Specialist'
  ))
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

**Table: sessions**

```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  is_valid BOOLEAN DEFAULT true
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
```

**Table: audit_logs**

```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  action VARCHAR(50) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID,
  changes JSONB,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_created_at ON audit_logs(created_at);
```

#### 5.2.2 Freight Module

**Table: customers**

```sql
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_code VARCHAR(50) UNIQUE NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100),
  customer_type VARCHAR(50),
  credit_limit DECIMAL(12,2),
  payment_terms INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: freight_inquiries**

```sql
CREATE TABLE freight_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  inquiry_date DATE DEFAULT CURRENT_DATE,
  service_type VARCHAR(50) NOT NULL,
  shipment_type VARCHAR(20) CHECK (shipment_type IN ('Export', 'Import')),
  origin VARCHAR(100),
  destination VARCHAR(100),
  cargo_type VARCHAR(50),
  cargo_weight DECIMAL(10,2),
  cargo_volume DECIMAL(10,2),
  incoterms VARCHAR(20),
  special_requirements TEXT,
  status VARCHAR(20) DEFAULT 'New' CHECK (status IN ('New', 'Assigned', 'Quoted', 'Won', 'Lost', 'Cancelled')),
  assigned_to UUID REFERENCES users(id),
  priority VARCHAR(10) CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  expected_shipment_date DATE,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_freight_inq_customer ON freight_inquiries(customer_id);
CREATE INDEX idx_freight_inq_status ON freight_inquiries(status);
CREATE INDEX idx_freight_inq_number ON freight_inquiries(inquiry_number);
```

**Table: freight_quotations**

```sql
CREATE TABLE freight_quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_number VARCHAR(50) UNIQUE NOT NULL,
  inquiry_id UUID REFERENCES freight_inquiries(id),
  quote_date DATE DEFAULT CURRENT_DATE,
  valid_until DATE,
  total_cost DECIMAL(12,2) NOT NULL,
  selling_price DECIMAL(12,2) NOT NULL,
  margin DECIMAL(5,2),
  currency VARCHAR(3) DEFAULT 'QAR',
  status VARCHAR(20) DEFAULT 'Draft' CHECK (status IN ('Draft', 'Sent', 'Accepted', 'Rejected', 'Expired')),
  line_items JSONB,
  terms_and_conditions TEXT,
  created_by UUID REFERENCES users(id),
  approved_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: freight_jobs**

```sql
CREATE TABLE freight_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_number VARCHAR(50) UNIQUE NOT NULL,
  inquiry_id UUID REFERENCES freight_inquiries(id),
  quotation_id UUID REFERENCES freight_quotations(id),
  parent_job_id UUID REFERENCES freight_jobs(id),
  job_type VARCHAR(10) CHECK (job_type IN ('Mother', 'Child')),
  customer_id UUID REFERENCES customers(id),
  service_type VARCHAR(50) NOT NULL,
  status VARCHAR(10) CHECK (status IN ('Green', 'Yellow', 'Red')),
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  estimated_revenue DECIMAL(12,2),
  actual_revenue DECIMAL(12,2),
  estimated_cost DECIMAL(12,2),
  actual_cost DECIMAL(12,2),
  margin DECIMAL(12,2),
  assigned_department VARCHAR(50),
  assigned_to UUID REFERENCES users(id),
  start_date DATE,
  expected_completion_date DATE,
  actual_completion_date DATE,
  shipment_details JSONB,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_freight_jobs_number ON freight_jobs(job_number);
CREATE INDEX idx_freight_jobs_parent ON freight_jobs(parent_job_id);
CREATE INDEX idx_freight_jobs_status ON freight_jobs(status);
```

**Table: freight_job_milestones**

```sql
CREATE TABLE freight_job_milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID REFERENCES freight_jobs(id) ON DELETE CASCADE,
  milestone_name VARCHAR(100) NOT NULL,
  milestone_type VARCHAR(50),
  scheduled_date DATE,
  actual_date DATE,
  status VARCHAR(20) CHECK (status IN ('Pending', 'In Progress', 'Completed', 'Delayed')),
  remarks TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 5.2.3 Warehouse Module

**Table: warehouse_locations**

```sql
CREATE TABLE warehouse_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  warehouse_code VARCHAR(50) NOT NULL,
  zone VARCHAR(20),
  aisle VARCHAR(10),
  rack VARCHAR(10),
  level VARCHAR(10),
  bin VARCHAR(10),
  location_code VARCHAR(50) UNIQUE NOT NULL,
  location_type VARCHAR(20) CHECK (location_type IN ('ASRS', 'Manual', 'Bulk', 'Quarantine')),
  asrs_system VARCHAR(10) CHECK (asrs_system IN ('ASRS1', 'ASRS2', 'ASRS3')),
  capacity_weight DECIMAL(10,2),
  capacity_volume DECIMAL(10,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_location_code ON warehouse_locations(location_code);
CREATE INDEX idx_location_type ON warehouse_locations(location_type);
```

**Table: warehouse_inventory**

```sql
CREATE TABLE warehouse_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku VARCHAR(100) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  description TEXT,
  customer_id UUID REFERENCES customers(id),
  location_id UUID REFERENCES warehouse_locations(id),
  lpn VARCHAR(50),
  quantity INTEGER NOT NULL DEFAULT 0,
  unit_of_measure VARCHAR(20),
  batch_number VARCHAR(50),
  serial_number VARCHAR(50),
  manufacturing_date DATE,
  expiry_date DATE,
  received_date DATE,
  status VARCHAR(20) DEFAULT 'Available' CHECK (status IN ('Available', 'Reserved', 'Quarantine', 'Damaged', 'Expired')),
  fifo_sequence INTEGER,
  weight DECIMAL(10,2),
  volume DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_inventory_sku ON warehouse_inventory(sku);
CREATE INDEX idx_inventory_lpn ON warehouse_inventory(lpn);
CREATE INDEX idx_inventory_customer ON warehouse_inventory(customer_id);
CREATE INDEX idx_inventory_location ON warehouse_inventory(location_id);
CREATE INDEX idx_inventory_status ON warehouse_inventory(status);
```

**Table: warehouse_grn**

```sql
CREATE TABLE warehouse_grn (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grn_number VARCHAR(50) UNIQUE NOT NULL,
  grn_date DATE DEFAULT CURRENT_DATE,
  customer_id UUID REFERENCES customers(id),
  supplier VARCHAR(255),
  reference_number VARCHAR(50),
  vehicle_number VARCHAR(20),
  driver_name VARCHAR(100),
  expected_items JSONB,
  received_items JSONB,
  discrepancies JSONB,
  status VARCHAR(20) DEFAULT 'Draft' CHECK (status IN ('Draft', 'Received', 'Put Away', 'Completed')),
  received_by UUID REFERENCES users(id),
  verified_by UUID REFERENCES users(id),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: warehouse_asn**

```sql
CREATE TABLE warehouse_asn (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  asn_number VARCHAR(50) UNIQUE NOT NULL,
  asn_date DATE DEFAULT CURRENT_DATE,
  customer_id UUID REFERENCES customers(id),
  expected_arrival_date DATE,
  carrier VARCHAR(100),
  tracking_number VARCHAR(100),
  shipment_details JSONB,
  items JSONB,
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Arrived', 'Cancelled')),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: warehouse_putaway**

```sql
CREATE TABLE warehouse_putaway (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  putaway_number VARCHAR(50) UNIQUE NOT NULL,
  grn_id UUID REFERENCES warehouse_grn(id),
  putaway_date DATE DEFAULT CURRENT_DATE,
  items JSONB,
  assigned_to UUID REFERENCES users(id),
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed')),
  completed_by UUID REFERENCES users(id),
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: warehouse_picklist**

```sql
CREATE TABLE warehouse_picklist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  picklist_number VARCHAR(50) UNIQUE NOT NULL,
  picklist_date DATE DEFAULT CURRENT_DATE,
  customer_id UUID REFERENCES customers(id),
  order_reference VARCHAR(50),
  items JSONB,
  picking_method VARCHAR(20) CHECK (picking_method IN ('FIFO', 'LIFO', 'FEFO')),
  assigned_to UUID REFERENCES users(id),
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed')),
  completed_by UUID REFERENCES users(id),
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: warehouse_dispatch**

```sql
CREATE TABLE warehouse_dispatch (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dispatch_number VARCHAR(50) UNIQUE NOT NULL,
  dispatch_date DATE DEFAULT CURRENT_DATE,
  customer_id UUID REFERENCES customers(id),
  delivery_address TEXT,
  vehicle_number VARCHAR(20),
  driver_name VARCHAR(100),
  items JSONB,
  picklist_id UUID REFERENCES warehouse_picklist(id),
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Loaded', 'Dispatched', 'Delivered')),
  dispatched_by UUID REFERENCES users(id),
  dispatched_at TIMESTAMP,
  delivered_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: warehouse_movements**

```sql
CREATE TABLE warehouse_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  movement_number VARCHAR(50) UNIQUE NOT NULL,
  movement_date DATE DEFAULT CURRENT_DATE,
  movement_type VARCHAR(20) CHECK (movement_type IN ('Inbound', 'Outbound', 'Transfer', 'Adjustment')),
  from_location_id UUID REFERENCES warehouse_locations(id),
  to_location_id UUID REFERENCES warehouse_locations(id),
  inventory_id UUID REFERENCES warehouse_inventory(id),
  quantity INTEGER NOT NULL,
  reason VARCHAR(100),
  reference_document VARCHAR(100),
  performed_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 5.2.4 Transport Module

**Table: vehicles**

```sql
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_number VARCHAR(50) UNIQUE NOT NULL,
  vehicle_type VARCHAR(20) CHECK (vehicle_type IN ('Truck', 'Trailer', 'Van')),
  make VARCHAR(50),
  model VARCHAR(50),
  year INTEGER,
  capacity_weight DECIMAL(10,2),
  capacity_volume DECIMAL(10,2),
  registration_number VARCHAR(50),
  registration_expiry DATE,
  insurance_number VARCHAR(50),
  insurance_expiry DATE,
  gps_device_id VARCHAR(50),
  status VARCHAR(20) DEFAULT 'Available' CHECK (status IN ('Available', 'On Trip', 'Maintenance', 'Out of Service')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_vehicles_number ON vehicles(vehicle_number);
CREATE INDEX idx_vehicles_status ON vehicles(status);
```

**Table: drivers**

```sql
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_code VARCHAR(50) UNIQUE NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  license_number VARCHAR(50) NOT NULL,
  license_type VARCHAR(20),
  license_expiry DATE,
  phone VARCHAR(20),
  email VARCHAR(100),
  qid_number VARCHAR(50),
  nationality VARCHAR(50),
  status VARCHAR(20) DEFAULT 'Available' CHECK (status IN ('Available', 'On Trip', 'On Leave', 'Inactive')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: transport_trips**

```sql
CREATE TABLE transport_trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_number VARCHAR(50) UNIQUE NOT NULL,
  trip_type VARCHAR(20) CHECK (trip_type IN ('Local', 'Cross-border', 'Container', 'LCL')),
  customer_id UUID REFERENCES customers(id),
  vehicle_id UUID REFERENCES vehicles(id),
  driver_id UUID REFERENCES drivers(id),
  origin VARCHAR(100),
  destination VARCHAR(100),
  cargo_details JSONB,
  distance_km DECIMAL(10,2),
  scheduled_date DATE,
  scheduled_time TIME,
  actual_start_time TIMESTAMP,
  actual_end_time TIMESTAMP,
  status VARCHAR(20) DEFAULT 'Planned' CHECK (status IN ('Planned', 'In Progress', 'Completed', 'Cancelled', 'Delayed')),
  gps_tracking JSONB,
  fuel_consumed DECIMAL(10,2),
  cost DECIMAL(10,2),
  revenue DECIMAL(10,2),
  pod_signature TEXT,
  delivery_proof JSONB,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_trips_number ON transport_trips(trip_number);
CREATE INDEX idx_trips_vehicle ON transport_trips(vehicle_id);
CREATE INDEX idx_trips_driver ON transport_trips(driver_id);
CREATE INDEX idx_trips_status ON transport_trips(status);
```

**Table: vehicle_maintenance**

```sql
CREATE TABLE vehicle_maintenance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_number VARCHAR(50) UNIQUE NOT NULL,
  vehicle_id UUID REFERENCES vehicles(id),
  maintenance_type VARCHAR(20) CHECK (maintenance_type IN ('Scheduled', 'Breakdown', 'Inspection', 'Repair')),
  description TEXT,
  scheduled_date DATE,
  actual_date DATE,
  odometer_reading INTEGER,
  service_provider VARCHAR(100),
  parts_replaced JSONB,
  labor_cost DECIMAL(10,2),
  parts_cost DECIMAL(10,2),
  total_cost DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed', 'Cancelled')),
  performed_by VARCHAR(100),
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: trip_waypoints**

```sql
CREATE TABLE trip_waypoints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES transport_trips(id) ON DELETE CASCADE,
  waypoint_sequence INTEGER NOT NULL,
  location_name VARCHAR(100),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  arrival_time TIMESTAMP,
  departure_time TIMESTAMP,
  activity VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 5.2.5 Customs Module

**Table: customs_declarations**

```sql
CREATE TABLE customs_declarations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  declaration_number VARCHAR(50) UNIQUE NOT NULL,
  declaration_type VARCHAR(20) CHECK (declaration_type IN ('Import', 'Export', 'Temporary', 'Re-Export')),
  declaration_date DATE DEFAULT CURRENT_DATE,
  customer_id UUID REFERENCES customers(id),
  freight_job_id UUID REFERENCES freight_jobs(id),
  bayan_reference VARCHAR(50),
  customs_office VARCHAR(100),
  mode_of_transport VARCHAR(20) CHECK (mode_of_transport IN ('Sea', 'Air', 'Land')),
  vessel_flight VARCHAR(100),
  port_of_loading VARCHAR(100),
  port_of_discharge VARCHAR(100),
  country_of_origin VARCHAR(100),
  country_of_destination VARCHAR(100),
  items JSONB,
  total_value DECIMAL(12,2),
  currency VARCHAR(3) DEFAULT 'QAR',
  duty_amount DECIMAL(10,2),
  tax_amount DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'Draft' CHECK (status IN ('Draft', 'Submitted', 'Under Review', 'Approved', 'Rejected', 'Cleared')),
  submitted_date DATE,
  approved_date DATE,
  cleared_date DATE,
  documents JSONB,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_customs_decl_number ON customs_declarations(declaration_number);
CREATE INDEX idx_customs_bayan ON customs_declarations(bayan_reference);
CREATE INDEX idx_customs_status ON customs_declarations(status);
```

**Table: customs_documents**

```sql
CREATE TABLE customs_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  declaration_id UUID REFERENCES customs_declarations(id) ON DELETE CASCADE,
  document_type VARCHAR(50),
  document_number VARCHAR(50),
  file_path VARCHAR(255),
  file_name VARCHAR(255),
  file_size INTEGER,
  uploaded_by UUID REFERENCES users(id),
  uploaded_at TIMESTAMP DEFAULT NOW()
);
```

**Table: customs_jip**

```sql
CREATE TABLE customs_jip (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  jip_number VARCHAR(50) UNIQUE NOT NULL,
  declaration_id UUID REFERENCES customs_declarations(id),
  customer_id UUID REFERENCES customers(id),
  job_description TEXT,
  assigned_to UUID REFERENCES users(id),
  priority VARCHAR(10) CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  due_date DATE,
  status VARCHAR(20) DEFAULT 'Open' CHECK (status IN ('Open', 'In Progress', 'On Hold', 'Completed', 'Cancelled')),
  progress INTEGER DEFAULT 0,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 5.2.6 Container Yard Module

**Table: containers**

```sql
CREATE TABLE containers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  container_number VARCHAR(50) UNIQUE NOT NULL,
  container_type VARCHAR(20) CHECK (container_type IN ('20GP', '40GP', '40HC', '45HC', '20OT', '40OT', 'Reefer', 'Tank')),
  size VARCHAR(10),
  grade VARCHAR(1) CHECK (grade IN ('A', 'B', 'C')),
  owner VARCHAR(100),
  customer_id UUID REFERENCES customers(id),
  status VARCHAR(20) DEFAULT 'Available' CHECK (status IN ('Available', 'In Use', 'Under Repair', 'Written Off')),
  current_location VARCHAR(100),
  gate_in_date TIMESTAMP,
  gate_out_date TIMESTAMP,
  last_inspection_date DATE,
  next_inspection_due DATE,
  tare_weight DECIMAL(10,2),
  max_payload DECIMAL(10,2),
  manufacture_year INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_container_number ON containers(container_number);
CREATE INDEX idx_container_status ON containers(status);
```

**Table: container_gate_transactions**

```sql
CREATE TABLE container_gate_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_number VARCHAR(50) UNIQUE NOT NULL,
  transaction_type VARCHAR(10) CHECK (transaction_type IN ('Gate In', 'Gate Out')),
  container_id UUID REFERENCES containers(id),
  transaction_date TIMESTAMP DEFAULT NOW(),
  vehicle_number VARCHAR(20),
  driver_name VARCHAR(100),
  seal_number VARCHAR(50),
  condition_on_arrival VARCHAR(20),
  damage_remarks TEXT,
  photos JSONB,
  processed_by UUID REFERENCES users(id),
  verified_by UUID REFERENCES users(id),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Table: container_inspections**

```sql
CREATE TABLE container_inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_number VARCHAR(50) UNIQUE NOT NULL,
  container_id UUID REFERENCES containers(id),
  inspection_date DATE DEFAULT CURRENT_DATE,
  inspection_type VARCHAR(20) CHECK (inspection_type IN ('Pre-Trip', 'Damage', 'Periodic', 'M&R')),
  inspector UUID REFERENCES users(id),
  overall_condition VARCHAR(20) CHECK (overall_condition IN ('Excellent', 'Good', 'Fair', 'Poor')),
  grade_assigned VARCHAR(1) CHECK (grade_assigned IN ('A', 'B', 'C')),
  damages JSONB,
  photos JSONB,
  repair_required BOOLEAN DEFAULT false,
  estimated_repair_cost DECIMAL(10,2),
  recommendations TEXT,
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: container_repairs**

```sql
CREATE TABLE container_repairs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  repair_number VARCHAR(50) UNIQUE NOT NULL,
  container_id UUID REFERENCES containers(id),
  inspection_id UUID REFERENCES container_inspections(id),
  repair_date DATE DEFAULT CURRENT_DATE,
  repair_type VARCHAR(50),
  description TEXT,
  parts_used JSONB,
  labor_hours DECIMAL(5,2),
  material_cost DECIMAL(10,2),
  labor_cost DECIMAL(10,2),
  total_cost DECIMAL(10,2),
  service_provider VARCHAR(100),
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed', 'Cancelled')),
  completed_by VARCHAR(100),
  completed_at TIMESTAMP,
  edi_transmitted BOOLEAN DEFAULT false,
  edi_transmission_date TIMESTAMP,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 5.2.7 Real Estate Module

**Table: properties**

```sql
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_code VARCHAR(50) UNIQUE NOT NULL,
  property_name VARCHAR(255),
  property_type VARCHAR(50) CHECK (property_type IN ('Warehouse', 'Office', 'Villa', 'Apartment', 'Shop', 'Land')),
  location VARCHAR(100),
  address TEXT,
  area_sqm DECIMAL(10,2),
  number_of_rooms INTEGER,
  number_of_bathrooms INTEGER,
  floor_number INTEGER,
  building_name VARCHAR(100),
  zone VARCHAR(50),
  street VARCHAR(100),
  amenities JSONB,
  features JSONB,
  rental_rate DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'QAR',
  rental_period VARCHAR(20) CHECK (rental_period IN ('Monthly', 'Quarterly', 'Annually')),
  status VARCHAR(20) DEFAULT 'Available' CHECK (status IN ('Available', 'Occupied', 'Under Maintenance', 'Reserved')),
  owner_name VARCHAR(100),
  owner_contact VARCHAR(100),
  photos JSONB,
  documents JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_property_code ON properties(property_code);
CREATE INDEX idx_property_status ON properties(status);
CREATE INDEX idx_property_type ON properties(property_type);
```

**Table: lease_contracts**

```sql
CREATE TABLE lease_contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_number VARCHAR(50) UNIQUE NOT NULL,
  property_id UUID REFERENCES properties(id),
  customer_id UUID REFERENCES customers(id),
  tenant_name VARCHAR(100) NOT NULL,
  tenant_contact VARCHAR(100),
  tenant_email VARCHAR(100),
  tenant_qid VARCHAR(50),
  contract_type VARCHAR(20) CHECK (contract_type IN ('New', 'Renewal', 'Extension')),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  duration_months INTEGER,
  monthly_rent DECIMAL(10,2) NOT NULL,
  security_deposit DECIMAL(10,2),
  commission DECIMAL(10,2),
  payment_terms VARCHAR(50),
  grace_period_days INTEGER DEFAULT 0,
  auto_renewal BOOLEAN DEFAULT false,
  notice_period_days INTEGER DEFAULT 60,
  status VARCHAR(20) DEFAULT 'Active' CHECK (status IN ('Draft', 'Active', 'Expiring Soon', 'Expired', 'Terminated', 'Renewed')),
  contract_document_path VARCHAR(255),
  special_terms TEXT,
  utilities_included BOOLEAN DEFAULT false,
  maintenance_responsibility VARCHAR(20) CHECK (maintenance_responsibility IN ('Owner', 'Tenant', 'Shared')),
  created_by UUID REFERENCES users(id),
  approved_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_lease_contract_number ON lease_contracts(contract_number);
CREATE INDEX idx_lease_property ON lease_contracts(property_id);
CREATE INDEX idx_lease_status ON lease_contracts(status);
CREATE INDEX idx_lease_dates ON lease_contracts(start_date, end_date);
```

**Table: lease_payments**

```sql
CREATE TABLE lease_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_number VARCHAR(50) UNIQUE NOT NULL,
  contract_id UUID REFERENCES lease_contracts(id),
  due_date DATE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_type VARCHAR(20) CHECK (payment_type IN ('Rent', 'Deposit', 'Commission', 'Late Fee', 'Maintenance')),
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Paid', 'Overdue', 'Waived')),
  paid_date DATE,
  paid_amount DECIMAL(10,2),
  payment_method VARCHAR(20),
  payment_reference VARCHAR(100),
  late_fee DECIMAL(10,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Table: property_maintenance**

```sql
CREATE TABLE property_maintenance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_number VARCHAR(50) UNIQUE NOT NULL,
  property_id UUID REFERENCES properties(id),
  contract_id UUID REFERENCES lease_contracts(id),
  request_date DATE DEFAULT CURRENT_DATE,
  issue_description TEXT NOT NULL,
  category VARCHAR(50) CHECK (category IN ('Plumbing', 'Electrical', 'HVAC', 'Structural', 'Cleaning', 'Other')),
  priority VARCHAR(10) CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  assigned_to VARCHAR(100),
  scheduled_date DATE,
  completed_date DATE,
  cost DECIMAL(10,2),
  responsibility VARCHAR(20) CHECK (responsibility IN ('Owner', 'Tenant')),
  status VARCHAR(20) DEFAULT 'Reported' CHECK (status IN ('Reported', 'Assigned', 'In Progress', 'Completed', 'Cancelled')),
  photos JSONB,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 5.3 Database Relationships

**Entity Relationship Diagram (ERD) Summary:**

```
users
  ├─→ freight_inquiries (created_by, assigned_to)
  ├─→ freight_quotations (created_by, approved_by)
  ├─→ freight_jobs (created_by, assigned_to)
  ├─→ warehouse_grn (received_by, verified_by)
  ├─→ warehouse_putaway (assigned_to, completed_by)
  ├─→ transport_trips (created_by)
  ├─→ customs_declarations (created_by)
  └─→ audit_logs (user_id)

customers
  ├─→ freight_inquiries (customer_id)
  ├─→ freight_jobs (customer_id)
  ├─→ warehouse_inventory (customer_id)
  ├─→ transport_trips (customer_id)
  ├─→ customs_declarations (customer_id)
  ├─→ containers (customer_id)
  └─→ lease_contracts (customer_id)

freight_jobs
  ├─→ freight_jobs (parent_job_id) - Self-referencing for Mother/Child
  ├─→ freight_inquiries (inquiry_id)
  └─→ freight_quotations (quotation_id)

properties
  └─→ lease_contracts (property_id)
  
containers
  ├─→ container_gate_transactions (container_id)
  ├─→ container_inspections (container_id)
  └─→ container_repairs (container_id)

vehicles
  └─→ transport_trips (vehicle_id)
  
drivers
  └─→ transport_trips (driver_id)
```

### 5.4 Data Migration Strategy

**Phase 1: Schema Creation**
1. Create all tables with proper constraints
2. Set up indexes for performance
3. Configure foreign key relationships

**Phase 2: Seed Initial Data**
```sql
-- Insert default admin user
INSERT INTO users (username, password_hash, full_name, email, role, department, permissions)
VALUES (
  'admin',
  '$2b$10$hashed_password_here',
  'System Administrator',
  'admin@aerofreight.com.qa',
  'Administrator',
  'IT & Systems',
  '["all"]'::jsonb
);

-- Insert 9 staff users (from current mock data)
-- Insert default customers
-- Insert default warehouse locations
-- Insert default vehicles
```

**Phase 3: Data Validation**
- Verify all foreign key relationships
- Check constraint validations
- Test cascade deletes
- Validate JSON columns

---

## 6. API SPECIFICATIONS

### 6.1 API Design Principles

**RESTful Architecture:**
- Resource-based URLs
- HTTP methods (GET, POST, PUT, DELETE)
- Status codes (200, 201, 400, 401, 403, 404, 500)
- JSON request/response format

**API Versioning:**
```
/api/v1/freight/inquiries
/api/v1/warehouse/inventory
```

**Authentication:**
- JWT token in Authorization header
- Bearer token scheme

**Request Format:**
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Response Format:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "timestamp": "2026-04-15T10:30:00Z"
}
```

**Error Format:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  },
  "timestamp": "2026-04-15T10:30:00Z"
}
```

### 6.2 Authentication APIs

**POST /api/auth/login**

Request:
```json
{
  "username": "admin",
  "password": "Admin@2025"
}
```

Response (Success - 200):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-here",
      "username": "admin",
      "fullName": "System Administrator",
      "email": "admin@aerofreight.com.qa",
      "role": "Administrator",
      "department": "IT & Systems",
      "permissions": ["all"]
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "8h"
  },
  "message": "Login successful"
}
```

Response (Error - 401):
```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Invalid username or password"
  }
}
```

**POST /api/auth/logout**

Request Header:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "success": true,
  "message": "Logout successful"
}
```

**GET /api/auth/me**

Response (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "username": "admin",
    "fullName": "System Administrator",
    "email": "admin@aerofreight.com.qa",
    "role": "Administrator",
    "department": "IT & Systems",
    "permissions": ["all"],
    "lastLogin": "2026-04-15T09:30:00Z"
  }
}
```

### 6.3 Freight Module APIs

**GET /api/freight/inquiries**

Query Parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `status`: Filter by status
- `customerId`: Filter by customer
- `dateFrom`: Filter by date range
- `dateTo`: Filter by date range

Response (200):
```json
{
  "success": true,
  "data": {
    "inquiries": [
      {
        "id": "uuid-here",
        "inquiryNumber": "INQ-2026-001",
        "customer": {
          "id": "uuid-cust",
          "companyName": "ABC Trading Co."
        },
        "serviceType": "Sea Import Door to Door",
        "origin": "Dubai",
        "destination": "Doha",
        "status": "New",
        "assignedTo": {
          "id": "uuid-user",
          "fullName": "Ahmed Al-Mansouri"
        },
        "createdAt": "2026-04-15T08:00:00Z"
      }
    ],
    "pagination": {
      "total": 150,
      "page": 1,
      "limit": 20,
      "totalPages": 8
    }
  }
}
```

**POST /api/freight/inquiries**

Request:
```json
{
  "customerId": "uuid-customer",
  "serviceType": "Sea Import",
  "shipmentType": "Import",
  "origin": "Shanghai",
  "destination": "Doha",
  "cargoType": "Electronics",
  "cargoWeight": 5000,
  "cargoVolume": 25,
  "incoterms": "CIF",
  "expectedShipmentDate": "2026-05-01",
  "specialRequirements": "Temperature controlled",
  "priority": "High"
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-new-inquiry",
    "inquiryNumber": "INQ-2026-152",
    "status": "New",
    "createdAt": "2026-04-15T10:30:00Z"
  },
  "message": "Inquiry created successfully"
}
```

**GET /api/freight/inquiries/:id**

Response (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid-inquiry",
    "inquiryNumber": "INQ-2026-001",
    "inquiryDate": "2026-04-15",
    "customer": {
      "id": "uuid-cust",
      "companyName": "ABC Trading Co.",
      "contactPerson": "John Doe",
      "email": "john@abc.com"
    },
    "serviceType": "Sea Import Door to Door",
    "shipmentType": "Import",
    "origin": "Shanghai",
    "destination": "Doha",
    "cargoDetails": {
      "type": "Electronics",
      "weight": 5000,
      "volume": 25
    },
    "status": "Quoted",
    "assignedTo": {
      "id": "uuid-user",
      "fullName": "Ahmed Al-Mansouri"
    },
    "quotations": [
      {
        "id": "uuid-quote",
        "quotationNumber": "QUO-2026-001",
        "quoteDate": "2026-04-16",
        "totalCost": 12500,
        "sellingPrice": 15000,
        "margin": 2500,
        "status": "Sent"
      }
    ],
    "createdAt": "2026-04-15T08:00:00Z",
    "updatedAt": "2026-04-16T10:00:00Z"
  }
}
```

**PUT /api/freight/inquiries/:id**

Request:
```json
{
  "status": "Quoted",
  "assignedTo": "uuid-user",
  "notes": "Customer requested revised quote"
}
```

Response (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid-inquiry",
    "status": "Quoted",
    "updatedAt": "2026-04-15T11:00:00Z"
  },
  "message": "Inquiry updated successfully"
}
```

**POST /api/freight/jobs**

Request:
```json
{
  "inquiryId": "uuid-inquiry",
  "quotationId": "uuid-quote",
  "customerId": "uuid-customer",
  "jobType": "Mother",
  "serviceType": "Sea Import",
  "estimatedRevenue": 15000,
  "estimatedCost": 12000,
  "assignedDepartment": "Import Operations",
  "assignedTo": "uuid-user",
  "expectedCompletionDate": "2026-05-15",
  "shipmentDetails": {
    "vesselName": "MSC Dubai",
    "containerNumbers": ["MSCU1234567"],
    "blNumber": "BL-2026-001"
  }
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-job",
    "jobNumber": "JOB-M-2026-001",
    "status": "Green",
    "progress": 0,
    "createdAt": "2026-04-15T11:30:00Z"
  },
  "message": "Job created successfully"
}
```

**POST /api/freight/jobs/:id/delegate**

Request:
```json
{
  "assignedDepartment": "Customs Clearance",
  "assignedTo": "uuid-customs-officer",
  "estimatedCost": 2000,
  "estimatedRevenue": 2500,
  "description": "Import customs clearance"
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "parentJob": "JOB-M-2026-001",
    "childJob": {
      "id": "uuid-child-job",
      "jobNumber": "JOB-C-2026-001-1",
      "jobType": "Child",
      "status": "Green",
      "progress": 0
    }
  },
  "message": "Child job created successfully"
}
```

### 6.4 Warehouse Module APIs

**GET /api/warehouse/inventory**

Query Parameters:
- `page`, `limit`
- `sku`: Filter by SKU
- `customerId`: Filter by customer
- `locationId`: Filter by location
- `status`: Filter by status

Response (200):
```json
{
  "success": true,
  "data": {
    "inventory": [
      {
        "id": "uuid-inv",
        "sku": "PROD-001",
        "productName": "Widget A",
        "quantity": 500,
        "location": {
          "id": "uuid-loc",
          "locationCode": "ASRS1-A-01-02-03",
          "asrsSystem": "ASRS1"
        },
        "customer": {
          "id": "uuid-cust",
          "companyName": "ABC Trading"
        },
        "lpn": "LPN-2026-001",
        "status": "Available",
        "expiryDate": "2027-04-15",
        "fifoSequence": 1
      }
    ],
    "pagination": { ... }
  }
}
```

**POST /api/warehouse/inbound/grn**

Request:
```json
{
  "customerId": "uuid-customer",
  "supplier": "XYZ Supplier",
  "referenceNumber": "PO-2026-001",
  "vehicleNumber": "QAR-12345",
  "driverName": "Mohammed Ali",
  "expectedItems": [
    {
      "sku": "PROD-001",
      "productName": "Widget A",
      "expectedQuantity": 1000,
      "unitOfMeasure": "PIECES"
    }
  ]
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-grn",
    "grnNumber": "GRN-2026-001",
    "status": "Draft",
    "createdAt": "2026-04-15T12:00:00Z"
  },
  "message": "GRN created successfully"
}
```

**POST /api/warehouse/inbound/putaway**

Request:
```json
{
  "grnId": "uuid-grn",
  "items": [
    {
      "sku": "PROD-001",
      "quantity": 1000,
      "locationId": "uuid-location-asrs1",
      "lpn": "LPN-2026-001"
    }
  ],
  "assignedTo": "uuid-user"
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-putaway",
    "putawayNumber": "PUT-2026-001",
    "status": "Pending",
    "assignedTo": {
      "id": "uuid-user",
      "fullName": "Khalid Ibrahim"
    }
  },
  "message": "Put-away created successfully"
}
```

**POST /api/warehouse/outbound/picklist**

Request:
```json
{
  "customerId": "uuid-customer",
  "orderReference": "SO-2026-001",
  "pickingMethod": "FIFO",
  "items": [
    {
      "sku": "PROD-001",
      "quantity": 500
    }
  ]
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-picklist",
    "picklistNumber": "PICK-2026-001",
    "status": "Pending",
    "items": [
      {
        "sku": "PROD-001",
        "quantity": 500,
        "allocations": [
          {
            "locationId": "uuid-loc",
            "lpn": "LPN-2026-001",
            "quantity": 500
          }
        ]
      }
    ]
  },
  "message": "Pick list created successfully"
}
```

**GET /api/warehouse/asrs/:system/status**

Response (200):
```json
{
  "success": true,
  "data": {
    "asrsSystem": "ASRS1",
    "status": "Operational",
    "totalCapacity": 10000,
    "currentOccupancy": 7500,
    "occupancyRate": 75,
    "activeOperations": 3,
    "lastMaintenance": "2026-04-01",
    "nextMaintenance": "2026-07-01"
  }
}
```

### 6.5 Transport Module APIs

**GET /api/transport/trips**

Response (200):
```json
{
  "success": true,
  "data": {
    "trips": [
      {
        "id": "uuid-trip",
        "tripNumber": "TRIP-2026-001",
        "tripType": "Container",
        "vehicle": {
          "id": "uuid-vehicle",
          "vehicleNumber": "TR-001"
        },
        "driver": {
          "id": "uuid-driver",
          "fullName": "Ahmed Ali"
        },
        "origin": "Warehouse",
        "destination": "Hamad Port",
        "status": "In Progress",
        "scheduledDate": "2026-04-15",
        "gpsTracking": {
          "latitude": 25.2854,
          "longitude": 51.5310,
          "speed": 60,
          "lastUpdate": "2026-04-15T13:00:00Z"
        }
      }
    ],
    "pagination": { ... }
  }
}
```

**POST /api/transport/trips**

Request:
```json
{
  "tripType": "Container",
  "customerId": "uuid-customer",
  "vehicleId": "uuid-vehicle",
  "driverId": "uuid-driver",
  "origin": "Warehouse A",
  "destination": "Hamad Port",
  "scheduledDate": "2026-04-16",
  "scheduledTime": "08:00:00",
  "cargoDetails": {
    "containerNumber": "MSCU1234567",
    "sealNumber": "SEAL-001",
    "weight": 25000
  }
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-trip",
    "tripNumber": "TRIP-2026-002",
    "status": "Planned"
  },
  "message": "Trip created successfully"
}
```

**GET /api/transport/fleet**

Response (200):
```json
{
  "success": true,
  "data": {
    "vehicles": [
      {
        "id": "uuid-vehicle",
        "vehicleNumber": "TR-001",
        "vehicleType": "Truck",
        "make": "Mercedes",
        "model": "Actros",
        "status": "Available",
        "capacityWeight": 30000,
        "registrationExpiry": "2027-06-30",
        "insuranceExpiry": "2027-03-15",
        "lastMaintenance": "2026-03-01",
        "nextMaintenance": "2026-06-01"
      }
    ]
  }
}
```

### 6.6 Customs Module APIs

**POST /api/customs/declarations**

Request:
```json
{
  "declarationType": "Import",
  "customerId": "uuid-customer",
  "freightJobId": "uuid-job",
  "bayanReference": "BAYAN-2026-001",
  "modeOfTransport": "Sea",
  "vesselFlight": "MSC Dubai V-123",
  "portOfLoading": "Jebel Ali",
  "portOfDischarge": "Hamad Port",
  "countryOfOrigin": "China",
  "items": [
    {
      "hsCode": "8471.30.00",
      "description": "Laptops",
      "quantity": 100,
      "unitValue": 500,
      "totalValue": 50000,
      "currency": "USD"
    }
  ],
  "totalValue": 50000,
  "currency": "USD"
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-declaration",
    "declarationNumber": "DECL-2026-001",
    "status": "Draft",
    "totalValue": 50000,
    "dutyAmount": 2500,
    "taxAmount": 2500
  },
  "message": "Declaration created successfully"
}
```

**GET /api/customs/jip**

Response (200):
```json
{
  "success": true,
  "data": {
    "jobs": [
      {
        "id": "uuid-jip",
        "jipNumber": "JIP-2026-001",
        "declarationId": "uuid-declaration",
        "customer": {
          "companyName": "ABC Trading"
        },
        "jobDescription": "Import clearance for electronics",
        "status": "In Progress",
        "progress": 60,
        "dueDate": "2026-04-20",
        "assignedTo": {
          "fullName": "Sara Abdullah"
        }
      }
    ]
  }
}
```

### 6.7 Container Yard APIs

**POST /api/containeryard/gatein**

Request:
```json
{
  "containerNumber": "MSCU1234567",
  "containerType": "40HC",
  "owner": "MSC",
  "vehicleNumber": "QAR-99999",
  "driverName": "Ali Hassan",
  "sealNumber": "SEAL-12345",
  "conditionOnArrival": "Good",
  "damageRemarks": "",
  "photos": []
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-transaction",
    "transactionNumber": "GI-2026-001",
    "container": {
      "id": "uuid-container",
      "containerNumber": "MSCU1234567",
      "status": "In Use"
    },
    "transactionDate": "2026-04-15T14:00:00Z"
  },
  "message": "Container gate-in successful"
}
```

**POST /api/containeryard/inspection**

Request:
```json
{
  "containerId": "uuid-container",
  "inspectionType": "Damage",
  "overallCondition": "Good",
  "gradeAssigned": "A",
  "damages": [
    {
      "location": "Left side panel",
      "type": "Dent",
      "severity": "Minor",
      "dimensions": "10cm x 5cm"
    }
  ],
  "repairRequired": true,
  "estimatedRepairCost": 500
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-inspection",
    "inspectionNumber": "INSP-2026-001",
    "gradeAssigned": "A",
    "status": "Pending"
  },
  "message": "Inspection created successfully"
}
```

### 6.8 User Management APIs

**GET /api/users** (Admin Only)

Response (200):
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "uuid-user",
        "username": "ahmed.mansouri",
        "fullName": "Ahmed Al-Mansouri",
        "email": "ahmed.mansouri@aerofreight.com.qa",
        "role": "Sales Manager",
        "department": "Sales & Marketing",
        "permissions": ["freight", "enquiry", "quotation", "reports"],
        "isActive": true,
        "createdAt": "2024-02-15T00:00:00Z",
        "lastLogin": "2026-04-15T08:30:00Z"
      }
    ]
  }
}
```

**POST /api/users** (Admin Only)

Request:
```json
{
  "username": "new.user",
  "password": "SecurePass@123",
  "fullName": "New User",
  "email": "new.user@aerofreight.com.qa",
  "role": "Sales Executive",
  "department": "Sales & Marketing",
  "permissions": ["freight", "enquiry", "reports"]
}
```

Response (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid-new-user",
    "username": "new.user",
    "fullName": "New User"
  },
  "message": "User created successfully"
}
```

**PUT /api/users/:id** (Admin Only)

Request:
```json
{
  "fullName": "Ahmed Al-Mansouri (Senior)",
  "email": "ahmed.new@aerofreight.com.qa",
  "permissions": ["freight", "enquiry", "quotation", "reports", "jobs"]
}
```

Response (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid-user",
    "updatedFields": ["fullName", "email", "permissions"]
  },
  "message": "User updated successfully"
}
```

**DELETE /api/users/:id** (Admin Only)

Response (200):
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

### 6.9 API Error Codes

| HTTP Status | Error Code | Description |
|-------------|-----------|-------------|
| 400 | VALIDATION_ERROR | Request validation failed |
| 401 | UNAUTHORIZED | Missing or invalid token |
| 401 | INVALID_CREDENTIALS | Wrong username/password |
| 403 | FORBIDDEN | Insufficient permissions |
| 404 | NOT_FOUND | Resource not found |
| 409 | CONFLICT | Duplicate resource (e.g., username exists) |
| 429 | RATE_LIMIT_EXCEEDED | Too many requests |
| 500 | INTERNAL_ERROR | Server error |
| 503 | SERVICE_UNAVAILABLE | Database or service down |

---

## 7. SECURITY ARCHITECTURE

### 7.1 Authentication Flow

```
1. User Login Request
   ├→ Frontend sends username + password
   └→ POST /api/auth/login

2. Backend Validation
   ├→ Check user exists in database
   ├→ Verify user is active
   ├→ Compare password hash (bcrypt)
   └→ If valid, proceed to step 3

3. JWT Token Generation
   ├→ Create token payload:
   │   {
   │     userId: "uuid",
   │     role: "Sales Manager",
   │     permissions: ["freight", "enquiry"],
   │     iat: timestamp,
   │     exp: timestamp + 8 hours
   │   }
   ├→ Sign token with SECRET_KEY
   └→ Return token to frontend

4. Frontend Storage
   ├→ Store token in localStorage
   └→ Add token to all API requests

5. Subsequent Requests
   ├→ Frontend sends token in header:
   │   Authorization: Bearer <token>
   ├→ Backend validates token
   ├→ Backend checks user permissions
   └→ Allow or deny access
```

### 7.2 Password Security

**Current (Prototype):** ❌ INSECURE
```typescript
// lib/users.ts
password: "Admin@2025"  // Plain text - NEVER DO THIS IN PRODUCTION
```

**Production Implementation:**

```typescript
// utils/password.ts
import bcrypt from 'bcrypt';

export async function hashPassword(plainPassword: string): Promise<string> {
  const saltRounds = 10;
  return await bcrypt.hash(plainPassword, saltRounds);
}

export async function verifyPassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(plainPassword, hashedPassword);
}
```

**Usage in Authentication:**

```typescript
// authController.ts
async function login(req, res) {
  const { username, password } = req.body;
  
  // Get user from database
  const user = await prisma.user.findUnique({
    where: { username }
  });
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Verify password
  const isValid = await verifyPassword(password, user.passwordHash);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
  
  return res.json({ token, user });
}
```

### 7.3 Authorization Strategy

**Role-Based Access Control (RBAC):**

```typescript
// middleware/authorize.ts

const ROLE_PERMISSIONS = {
  'Administrator': ['all'],
  'Sales Manager': ['freight', 'enquiry', 'quotation', 'reports', 'customers'],
  'Operations Manager': ['freight', 'warehouse', 'jobs', 'reports'],
  'Freight Coordinator': ['freight', 'jobs', 'documentation'],
  'Customs Officer': ['customs', 'documentation', 'reports'],
  'Warehouse Supervisor': ['warehouse', 'inventory', 'asrs', 'reports'],
  'Transport Coordinator': ['transport', 'fleet', 'trips', 'reports'],
  'Finance Officer': ['reports', 'finance', 'invoicing'],
  'CCQ Property Manager': ['ccq', 'contracts', 'customers', 'reports'],
  'Documentation Specialist': ['documentation', 'freight', 'customs']
};

export function authorize(requiredPermission: string) {
  return (req, res, next) => {
    const user = req.user; // Set by authenticate middleware
    
    // Administrator has all permissions
    if (user.permissions.includes('all')) {
      return next();
    }
    
    // Check if user has required permission
    if (user.permissions.includes(requiredPermission)) {
      return next();
    }
    
    return res.status(403).json({ 
      error: 'Insufficient permissions' 
    });
  };
}
```

**Usage in Routes:**

```typescript
// routes/freight.routes.ts

import { authorize } from '../middleware/authorize';

router.get('/inquiries', 
  authenticate, 
  authorize('freight'), 
  getInquiries
);

router.post('/inquiries', 
  authenticate, 
  authorize('enquiry'), 
  createInquiry
);

router.delete('/inquiries/:id', 
  authenticate, 
  authorize('all'), // Only admin
  deleteInquiry
);
```

### 7.4 Data Security Measures

**1. SQL Injection Prevention:**
- Use Prisma ORM (parameterized queries)
- Never concatenate user input into SQL

**2. XSS Prevention:**
- Frontend: Sanitize user input
- Backend: Validate and escape data
- Use Content Security Policy headers

**3. CSRF Prevention:**
- Use CSRF tokens for state-changing operations
- Verify origin headers

**4. Data Encryption:**
```typescript
// Sensitive data at rest
- Database encryption (PostgreSQL pgcrypto)
- Encrypted backups

// Data in transit
- HTTPS/TLS for all API calls
- SSL certificate required
```

**5. Rate Limiting:**
```typescript
import rateLimit from 'express-rate-limit';

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later'
});

app.use('/api/', apiLimiter);

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 login attempts per 15 minutes
  message: 'Too many login attempts'
});

app.use('/api/auth/login', loginLimiter);
```

**6. Input Validation:**
```typescript
import { z } from 'zod';

const createInquirySchema = z.object({
  customerId: z.string().uuid(),
  serviceType: z.string().min(1).max(50),
  origin: z.string().min(1).max(100),
  destination: z.string().min(1).max(100),
  cargoWeight: z.number().positive(),
  expectedShipmentDate: z.string().date()
});

// In controller
const validated = createInquirySchema.parse(req.body);
```

### 7.5 Audit Logging

**Every sensitive action must be logged:**

```typescript
// services/auditService.ts

export async function logAudit(params: {
  userId: string;
  action: string;
  entityType: string;
  entityId?: string;
  changes?: any;
  ipAddress?: string;
}) {
  await prisma.auditLog.create({
    data: {
      userId: params.userId,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      changes: params.changes,
      ipAddress: params.ipAddress,
      createdAt: new Date()
    }
  });
}
```

**Usage:**

```typescript
// After updating a freight inquiry
await logAudit({
  userId: req.user.id,
  action: 'UPDATE',
  entityType: 'FreightInquiry',
  entityId: inquiry.id,
  changes: { status: 'old' -> 'new' },
  ipAddress: req.ip
});
```

**Auditable Actions:**
- User login/logout
- User creation/modification/deletion
- Password changes
- Job creation/delegation
- Status changes
- Financial transactions
- Document uploads
- Permission changes

---

## 8. DEPLOYMENT ARCHITECTURE

### 8.1 Infrastructure Options

**Option 1: Cloud Deployment (Recommended)**

**AWS Architecture:**

```
┌────────────────────────────────────────────────────────────┐
│                      AWS CLOUD                             │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────────────────────────────────────────┐    │
│  │  Route 53 (DNS)                                  │    │
│  │  - aerofreight.com.qa                            │    │
│  └──────────────────────────────────────────────────┘    │
│                       ↓                                    │
│  ┌──────────────────────────────────────────────────┐    │
│  │  CloudFront (CDN)                                │    │
│  │  - Static content caching                        │    │
│  │  - SSL/TLS termination                           │    │
│  └──────────────────────────────────────────────────┘    │
│                       ↓                                    │
│  ┌──────────────────────────────────────────────────┐    │
│  │  Application Load Balancer (ALB)                 │    │
│  │  - HTTPS listener                                │    │
│  │  - Health checks                                 │    │
│  └──────────────────────────────────────────────────┘    │
│                       ↓                                    │
│  ┌──────────────────────────────────────────────────┐    │
│  │  ECS/Fargate or EC2                              │    │
│  │  ┌────────────┐  ┌────────────┐                 │    │
│  │  │  Frontend  │  │  Backend   │                 │    │
│  │  │  (Nginx)   │  │  (Node.js) │                 │    │
│  │  │  React App │  │  Express   │                 │    │
│  │  └────────────┘  └────────────┘                 │    │
│  │  Auto-scaling group                              │    │
│  └──────────────────────────────────────────────────┘    │
│                       ↓                                    │
│  ┌──────────────────────────────────────────────────┐    │
│  │  RDS PostgreSQL                                  │    │
│  │  - Multi-AZ deployment                           │    │
│  │  - Automated backups                             │    │
│  │  - Read replicas                                 │    │
│  └──────────────────────────────────────────────────┘    │
│                                                            │
│  ┌──────────────────────────────────────────────────┐    │
│  │  ElastiCache Redis (Optional)                    │    │
│  │  - Session storage                               │    │
│  │  - Real-time cache                               │    │
│  └──────────────────────────────────────────────────┘    │
│                                                            │
│  ┌──────────────────────────────────────────────────┐    │
│  │  S3 Buckets                                      │    │
│  │  - Document storage                              │    │
│  │  - Image uploads                                 │    │
│  │  - Backup storage                                │    │
│  └──────────────────────────────────────────────────┘    │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Cost Estimate (AWS - Monthly):**
- EC2 (t3.medium x 2): $60-80
- RDS PostgreSQL (db.t3.medium): $80-120
- ALB: $20-30
- S3: $10-50
- Data Transfer: $20-50
- **Total:** ~$200-350/month

**Option 2: On-Premises Deployment**

```
Qatar Data Center
│
├── Load Balancer (HAProxy/Nginx)
│   └── SSL Certificate
│
├── Application Servers (2x)
│   ├── Ubuntu 22.04 LTS
│   ├── Node.js 18
│   ├── PM2 Process Manager
│   └── Frontend (Nginx)
│
├── Database Server
│   ├── PostgreSQL 14
│   ├── Daily backups
│   └── Replication setup
│
└── File Storage
    └── NFS/Samba share
```

**Hardware Requirements:**
- App Servers: 8GB RAM, 4 vCPU, 100GB SSD (each)
- DB Server: 16GB RAM, 8 vCPU, 500GB SSD
- Backup: 1TB storage

### 8.2 Deployment Process

**Frontend Deployment:**

```bash
# 1. Build React application
npm run build

# 2. Upload to S3 or web server
aws s3 sync build/ s3://aerofreight-frontend/

# 3. Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id XXX --paths "/*"
```

**Backend Deployment:**

```bash
# 1. Build TypeScript
npm run build

# 2. Install production dependencies
npm ci --production

# 3. Run database migrations
npx prisma migrate deploy

# 4. Start application with PM2
pm2 start dist/server.js --name aerofreight-api -i max

# 5. Save PM2 configuration
pm2 save
```

### 8.3 Environment Configuration

**.env (Production)**

```env
# Application
NODE_ENV=production
PORT=5000
APP_URL=https://aerofreight.com.qa

# Database
DATABASE_URL=postgresql://user:password@rds-endpoint:5432/aerofreight_prod?sslmode=require

# JWT
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRY=8h

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@aerofreight.com.qa
SMTP_PASSWORD=your-email-password
EMAIL_FROM=Aero Freight <noreply@aerofreight.com.qa>

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=/var/uploads
AWS_S3_BUCKET=aerofreight-documents
AWS_REGION=me-south-1

# Redis (Optional)
REDIS_URL=redis://elasticache-endpoint:6379

# CORS
CORS_ORIGIN=https://aerofreight.com.qa

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
LOG_FILE=/var/log/aerofreight/app.log
```

### 8.4 SSL/TLS Configuration

**Nginx SSL Configuration:**

```nginx
server {
    listen 80;
    server_name aerofreight.com.qa www.aerofreight.com.qa;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name aerofreight.com.qa www.aerofreight.com.qa;

    ssl_certificate /etc/ssl/certs/aerofreight.crt;
    ssl_certificate_key /etc/ssl/private/aerofreight.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    # Frontend
    location / {
        root /var/www/aerofreight/frontend;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 8.5 Backup Strategy

**Database Backups:**

```bash
# Daily backup script
#!/bin/bash

BACKUP_DIR="/var/backups/postgresql"
DATE=$(date +%Y%m%d_%H%M%S)
FILENAME="aerofreight_$DATE.sql.gz"

# Dump database
pg_dump -U postgres aerofreight_prod | gzip > $BACKUP_DIR/$FILENAME

# Upload to S3
aws s3 cp $BACKUP_DIR/$FILENAME s3://aerofreight-backups/database/

# Delete backups older than 30 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete

# Verify backup
gunzip -c $BACKUP_DIR/$FILENAME | head -n 10 > /dev/null
if [ $? -eq 0 ]; then
    echo "Backup successful: $FILENAME"
else
    echo "Backup failed!" | mail -s "Backup Failure" admin@aerofreight.com.qa
fi
```

**Backup Schedule:**
- **Full Backup:** Daily at 2:00 AM
- **Incremental Backup:** Every 6 hours
- **Retention:** 30 days local, 90 days S3

### 8.6 Monitoring & Logging

**Application Monitoring:**

```typescript
// Integrate with monitoring service
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

**Logging Configuration:**

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ 
      filename: '/var/log/aerofreight/error.log', 
      level: 'error' 
    }),
    new winston.transports.File({ 
      filename: '/var/log/aerofreight/combined.log' 
    })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
```

**Metrics to Monitor:**
- API response times
- Database query performance
- Error rates
- User activity
- Server CPU/RAM usage
- Disk space
- Network latency

---

## 9. MIGRATION ROADMAP

### 9.1 Phase 1: Backend Foundation (Weeks 1-3)

**Week 1: Infrastructure Setup**
- [ ] Set up PostgreSQL database
- [ ] Create backend project structure
- [ ] Configure development environment
- [ ] Set up Git repository
- [ ] Install dependencies (Express, Prisma, etc.)

**Week 2: Authentication & User Management**
- [ ] Create database schema (users, sessions, audit_logs)
- [ ] Implement JWT authentication
- [ ] Build login/logout APIs
- [ ] Implement password hashing (bcrypt)
- [ ] Create user CRUD APIs
- [ ] Add role-based authorization middleware

**Week 3: Testing & Documentation**
- [ ] Write unit tests for auth
- [ ] Test API endpoints with Postman
- [ ] Document API endpoints
- [ ] Security audit
- [ ] Performance testing

**Deliverable:** Working authentication system

### 9.2 Phase 2: Core Module APIs (Weeks 4-8)

**Week 4: Freight Module**
- [ ] Database schema (inquiries, quotations, jobs)
- [ ] Inquiry APIs (CRUD)
- [ ] Quotation APIs
- [ ] Job creation API
- [ ] Mother/Child job delegation

**Week 5: Warehouse Module**
- [ ] Database schema (inventory, locations, movements)
- [ ] GRN APIs
- [ ] Put-away APIs
- [ ] Pick list APIs
- [ ] Dispatch APIs

**Week 6: Transport Module**
- [ ] Database schema (trips, vehicles, drivers)
- [ ] Fleet management APIs
- [ ] Trip management APIs
- [ ] Driver management APIs

**Week 7: Customs & Container Yard**
- [ ] Customs database schema
- [ ] Customs declaration APIs
- [ ] Container database schema
- [ ] Gate in/out APIs
- [ ] Inspection APIs

**Week 8: Real Estate Module**
- [ ] Property database schema
- [ ] Property APIs
- [ ] Lease contract APIs
- [ ] Payment APIs

**Deliverable:** All module APIs functional

### 9.3 Phase 3: Frontend Integration (Weeks 9-11)

**Week 9: API Integration Layer**
- [ ] Create API client service
- [ ] Replace mock data imports
- [ ] Add loading states
- [ ] Add error handling
- [ ] Implement retry logic

**Week 10: Form Integration**
- [ ] Connect all forms to APIs
- [ ] Add validation feedback
- [ ] Implement file uploads
- [ ] Add success notifications

**Week 11: List & Report Integration**
- [ ] Connect list views to APIs
- [ ] Add pagination
- [ ] Add filtering/search
- [ ] Connect reports to backend data

**Deliverable:** Fully integrated application

### 9.4 Phase 4: Production Features (Weeks 12-14)

**Week 12: Document Management**
- [ ] File upload implementation
- [ ] S3 integration
- [ ] Document preview
- [ ] Download functionality

**Week 13: Notifications & Reports**
- [ ] Email service integration
- [ ] PDF generation
- [ ] Excel export
- [ ] SMS notifications (optional)

**Week 14: Testing & Optimization**
- [ ] End-to-end testing
- [ ] Performance optimization
- [ ] Security audit
- [ ] Load testing

**Deliverable:** Production-ready system

### 9.5 Phase 5: Deployment (Week 15)

- [ ] Set up production environment
- [ ] Configure SSL certificates
- [ ] Deploy backend to server
- [ ] Deploy frontend to CDN
- [ ] Configure monitoring
- [ ] Set up backup automation
- [ ] User acceptance testing
- [ ] Go-live

**Deliverable:** System in production

### 9.6 Migration Checklist

**Pre-Migration:**
- [ ] Document all current mock data
- [ ] Create database migration scripts
- [ ] Prepare user migration plan
- [ ] Back up all existing data

**During Migration:**
- [ ] Execute database migrations
- [ ] Seed initial data
- [ ] Migrate user accounts
- [ ] Test all integrations

**Post-Migration:**
- [ ] Verify data integrity
- [ ] Monitor system performance
- [ ] Train users
- [ ] Gather feedback

---

## 10. TECHNICAL REQUIREMENTS

### 10.1 Development Environment

**Required Software:**

| Software | Version | Purpose |
|----------|---------|---------|
| Node.js | 18+ | Runtime environment |
| npm | 9+ | Package manager |
| PostgreSQL | 14+ | Database |
| Git | 2.40+ | Version control |
| VS Code | Latest | IDE (recommended) |
| Postman | Latest | API testing |
| Docker | 24+ | Containerization (optional) |

**Development Machine Specs:**
- CPU: 4+ cores
- RAM: 16GB+
- Disk: 256GB SSD
- OS: Windows 10/11, macOS, or Linux

### 10.2 Production Environment

**Minimum Server Requirements:**

**Application Server:**
- OS: Ubuntu 22.04 LTS
- CPU: 4 vCPU
- RAM: 8GB
- Disk: 100GB SSD
- Network: 100 Mbps

**Database Server:**
- OS: Ubuntu 22.04 LTS
- CPU: 8 vCPU
- RAM: 16GB
- Disk: 500GB SSD
- Network: 1 Gbps

**Load Balancer:**
- CPU: 2 vCPU
- RAM: 4GB
- Disk: 50GB

### 10.3 npm Packages (Backend)

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "@prisma/client": "^5.7.0",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "morgan": "^1.10.0",
    "dotenv": "^16.3.1",
    "zod": "^3.22.4",
    "winston": "^3.11.0",
    "nodemailer": "^6.9.7",
    "multer": "^1.4.5-lts.1",
    "pdfkit": "^0.14.0",
    "exceljs": "^4.4.0",
    "express-rate-limit": "^7.1.5",
    "redis": "^4.6.11",
    "bull": "^4.12.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/bcrypt": "^5.0.2",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/node": "^20.10.5",
    "typescript": "^5.3.3",
    "prisma": "^5.7.0",
    "ts-node": "^10.9.2",
    "nodemon": "^3.0.2",
    "jest": "^29.7.0",
    "@types/jest": "^29.5.11"
  }
}
```

### 10.4 Browser Support

**Frontend Compatibility:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

### 10.5 Network Requirements

**Bandwidth:**
- Minimum: 10 Mbps
- Recommended: 100 Mbps

**Ports:**
- 80 (HTTP → redirect to HTTPS)
- 443 (HTTPS)
- 5432 (PostgreSQL - internal only)
- 6379 (Redis - internal only)

**Firewall Rules:**
- Allow outbound HTTPS (443) for external APIs
- Allow inbound HTTPS (443) from all
- Restrict database access to app servers only

---

## 11. RISK ASSESSMENT

### 11.1 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| Data loss during migration | Medium | Critical | Complete backup before migration, test restore procedures |
| Performance issues with large datasets | High | High | Implement pagination, indexing, caching |
| Security vulnerabilities | Medium | Critical | Security audit, penetration testing, code review |
| Third-party API failures | Low | Medium | Implement retry logic, fallback mechanisms |
| Database corruption | Low | Critical | Automated backups, replication, monitoring |
| Server downtime | Medium | High | Load balancing, auto-scaling, health checks |

### 11.2 Business Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| User resistance to change | Medium | Medium | Training, documentation, phased rollout |
| Budget overrun | Medium | High | Fixed scope, regular budget review |
| Timeline delays | High | Medium | Agile methodology, weekly sprints |
| Data privacy compliance | Low | Critical | GDPR/Qatar DPL compliance review |
| Vendor lock-in | Low | Medium | Use open-source technologies |

### 11.3 Contingency Plans

**Rollback Strategy:**
1. Keep old system running in parallel for 1 month
2. Maintain database backups before each deployment
3. Document rollback procedures
4. Test rollback in staging environment

**Disaster Recovery:**
- RPO (Recovery Point Objective): 4 hours
- RTO (Recovery Time Objective): 2 hours
- Maintain off-site backups
- Document recovery procedures

---

## 12. APPENDICES

### Appendix A: Glossary

| Term | Definition |
|------|------------|
| ASRS | Automated Storage and Retrieval System |
| API | Application Programming Interface |
| BCrypt | Password hashing algorithm |
| CORS | Cross-Origin Resource Sharing |
| ERP | Enterprise Resource Planning |
| FIFO | First In, First Out |
| GRN | Goods Receipt Note |
| JWT | JSON Web Token |
| LPN | License Plate Number |
| ORM | Object-Relational Mapping |
| QAR | Qatari Riyal |
| REST | Representational State Transfer |
| SSL/TLS | Secure Sockets Layer / Transport Layer Security |
| UUID | Universally Unique Identifier |

### Appendix B: Contact Information

**Development Team:**
- Project Manager: TBD
- Lead Developer: TBD
- DevOps Engineer: TBD
- QA Lead: TBD

**Stakeholders:**
- Business Owner: Aero Freight Management
- Technical Lead: IT Department
- Operations Manager: TBD

### Appendix C: References

**Documentation:**
- React Documentation: https://react.dev
- Express.js Guide: https://expressjs.com
- Prisma Documentation: https://prisma.io/docs
- PostgreSQL Manual: https://postgresql.org/docs

**Security:**
- OWASP Top 10: https://owasp.org/www-project-top-ten
- JWT Best Practices: https://tools.ietf.org/html/rfc8725

### Appendix D: Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-04-15 | Technical Team | Initial architecture documentation |

---

## APPROVAL SIGNATURES

**Prepared By:**

Name: ___________________________  
Title: Technical Architect  
Date: ___________________________  
Signature: ___________________________  

**Reviewed By:**

Name: ___________________________  
Title: IT Manager  
Date: ___________________________  
Signature: ___________________________  

**Approved By:**

Name: ___________________________  
Title: General Manager  
Date: ___________________________  
Signature: ___________________________  

---

**END OF DOCUMENT**

© 2026 Aero Freight Co. Ltd. All Rights Reserved.

This document contains proprietary and confidential information. Unauthorized distribution or copying is prohibited.

---

**Document Control:**
- **Filename:** ARCHITECTURE_DEPLOYMENT_GUIDE.md
- **Total Pages:** 86
- **Classification:** CONFIDENTIAL
- **Distribution:** Internal Use Only
