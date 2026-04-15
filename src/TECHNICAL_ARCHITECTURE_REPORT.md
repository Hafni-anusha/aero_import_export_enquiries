# Aero Freight Logistics Platform
## Technical Architecture Report

**Project:** Comprehensive Workflow Application Prototype  
**Client:** Aero Freight, Qatar  
**Report Date:** December 11, 2025  
**Version:** 1.0  

---

## Executive Summary

The Aero Freight Logistics Platform is a comprehensive web application prototype built using modern frontend technologies. It implements a complete business workflow for logistics operations including Freight Forwarding, Warehouse Management (ASRS Integration), Inventory Management, and ERPNext-inspired business process management. The application currently runs as a **pure frontend prototype** with mock data and requires backend implementation for production deployment.

---

## 1. Technology Stack

### 1.1 Core Framework
- **React 18+** - Component-based UI library
- **TypeScript** - Static typing for enhanced code quality and developer experience
- **Vite** - Build tool and development server (implicit from Figma Make environment)

### 1.2 Styling & UI
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Custom Design System** - CSS custom properties defined in `/styles/globals.css`
- **shadcn/ui Components** - Reusable UI component library located in `/components/ui/`
  - Button, Card, Input, Select, Table, Dialog, Tabs, Badge, etc.
  - All components are customized to match the design system

### 1.3 Icons & Assets
- **Lucide React** - Icon library for all interface icons
- **Figma Asset Integration** - Support for imported Figma assets using `figma:asset` scheme

### 1.4 Key Dependencies
```typescript
// State Management
import { useState } from "react";

// UI Components (shadcn/ui based)
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Table } from "./components/ui/table";
// ... 30+ UI components

// Icons
import { Package, Ship, Warehouse } from "lucide-react";
```

---

## 2. Application Architecture

### 2.1 Architecture Pattern
**Single Page Application (SPA)** with client-side routing and state management.

```
┌─────────────────────────────────────────────────────────────┐
│                      App.tsx (Root)                         │
│  - Global State Management (useState)                       │
│  - Navigation Logic                                          │
│  - Route Handling                                            │
└────────────┬────────────────────────────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
┌───▼────┐    ┌──────▼──────┐
│Sidebar │    │SecondaryNav │
│        │    │             │
└────────┘    └─────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
   ┌────▼───┐  ┌────▼────┐  ┌───▼─────┐
   │Workspace│  │ListView │  │FormView │
   │         │  │         │  │         │
   └─────────┘  └─────────┘  └─────────┘
```

### 2.2 Directory Structure
```
/
├── App.tsx                          # Main application entry point
├── styles/
│   └── globals.css                  # Design system & Tailwind config
├── components/
│   ├── ui/                          # Reusable UI components (40+ files)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   └── ...
│   ├── erpnext/                     # Core ERPNext-inspired components
│   │   ├── Sidebar.tsx              # Module navigation
│   │   ├── SecondaryNav.tsx         # Sub-module navigation
│   │   ├── Workspace.tsx            # Dashboard/workspace views
│   │   ├── ListView.tsx             # DocType list views
│   │   ├── FormView.tsx             # DocType form views
│   │   ├── ReportView.tsx           # Report views
│   │   └── JobDetailView.tsx        # Job detail view
│   ├── warehouse/                   # Warehouse module (20+ components)
│   │   ├── WarehouseMainWorkspace.tsx
│   │   ├── WarehouseInboundWorkspace.tsx
│   │   ├── WarehouseOutboundWorkspace.tsx
│   │   ├── CentralWarehouseWorkspace.tsx
│   │   ├── ASRSWorkspace.tsx
│   │   ├── GRNForm.tsx
│   │   ├── ASNForm.tsx
│   │   └── ...
│   ├── freight/                     # Freight forwarding module
│   │   ├── FreightMainWorkspace.tsx
│   │   ├── ExportFreightWorkspace.tsx
│   │   ├── ImportFreightWorkspace.tsx
│   │   ├── ExportInquiryList.tsx
│   │   └── ...
│   └── figma/
│       └── ImageWithFallback.tsx    # Protected system component
```

---

## 3. State Management Architecture

### 3.1 Current Implementation
**Local Component State** using React's `useState` hook.

```typescript
// App.tsx - Global Navigation State
const [currentView, setCurrentView] = useState("workspace");
const [currentModule, setCurrentModule] = useState("aero-freight");
const [currentDocType, setCurrentDocType] = useState("");
const [currentDoc, setCurrentDoc] = useState<string | null>(null);
const [warehouseSubModule, setWarehouseSubModule] = useState<string | null>(null);
```

### 3.2 Navigation System
Props drilling pattern for navigation callbacks:

```typescript
interface NavigationProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

// Navigation flow
handleNavigate("list", "warehouse", "GRN")
handleNavigate("form", "warehouse", "Customer-Order", "ORD-2025-0234")
handleNavigate("detail", "aero-freight", "Job", "JOB-2025-0234")
```

### 3.3 Data Management
**Mock Data Approach**: All data is currently hardcoded within components.

```typescript
// Example from ListView.tsx
const getListData = () => {
  switch (docType) {
    case "Customer-Order":
      return [
        { 
          id: "ORD-2025-0234", 
          customer: "Al Jazeera Trading", 
          status: "Pre-Allocated",
          // ... more fields
        },
        // ... more records
      ];
    case "GRN":
      return [ /* ... */ ];
  }
};
```

**⚠️ Critical Note**: There is **NO data persistence** currently. All data resets on page refresh.

---

## 4. Core Module Architecture

### 4.1 ERPNext-Inspired Design Pattern

The application follows ERPNext's conceptual architecture:

#### **Module → Workspace → DocType → List/Form**

```typescript
// Module Structure
modules = [
  "aero-freight",    // Main logistics operations
  "warehouse",       // Warehouse management
  "freight",         // Freight forwarding
  "export",          // Export operations
  "import",          // Import operations
  "packing",         // Packing operations
  "transport"        // Transport operations
];

// DocTypes (Document Types - Similar to Database Tables)
docTypes = [
  // Warehouse DocTypes
  "ASN",                    // Advance Shipping Notice
  "Receiving-Tally",        // Receiving tally sheet
  "GRN",                    // Goods Receipt Note
  "LPN-Generation",         // License Plate Number
  "Put-Away-List",          // Put-away tasks
  "Customer-Order",         // Customer orders
  "Stock-Preallocation",    // Stock allocation
  "Pick-List",              // Picking tasks
  "Load-Consolidation",     // Load consolidation
  "Delivery-Order",         // Delivery orders
  "Goods-Dispatch",         // Goods dispatch
  "Internal-Transfer",      // Internal transfers
  
  // Freight DocTypes
  "Export-Inquiries",       // Export inquiries
  "Export-Jobs",            // Export jobs
  "Import-Inquiries",       // Import inquiries
  "Import-Jobs",            // Import jobs
  
  // General DocTypes
  "Job",                    // Main job management
  "Enquiry",                // Customer enquiries
  "Work-Order"              // Work orders
];
```

### 4.2 View Types

#### 4.2.1 Workspace View
- Dashboard with KPIs, shortcuts, and recent documents
- Card-based interface for warehouse and freight modules
- Entry point for each module

#### 4.2.2 List View
- Tabular display of DocType records
- Search and filter functionality
- Actions: Create new, Edit, Delete, Export
- Example: `/components/erpnext/ListView.tsx`

#### 4.2.3 Form View
- Create/Edit individual DocType records
- Tabbed interface for complex forms
- Example: `/components/warehouse/GRNForm.tsx`

#### 4.2.4 Report View
- Analytics and reporting interface
- Example: `/components/erpnext/ReportView.tsx`

#### 4.2.5 Detail View
- Comprehensive view for specific records (e.g., Jobs)
- Example: `/components/erpnext/JobDetailView.tsx`

---

## 5. Business Modules

### 5.1 Warehouse Management System

#### **Five Main Workspaces:**

1. **Inbound Operations** (`WarehouseInboundWorkspace.tsx`)
   - ASN (Advance Shipping Notice)
   - Receiving Tally
   - GRN (Goods Receipt Note)
   - LPN Generation
   - Put-Away Lists

2. **Outbound Operations** (`WarehouseOutboundWorkspace.tsx`)
   - Customer Orders
   - Stock Pre-allocation
   - Pick Lists
   - Load Consolidation
   - Delivery Orders
   - Goods Dispatch

3. **Central Warehouse (CW)** (`CentralWarehouseWorkspace.tsx`)
   - 4-Point Custodianship Model
   - Inventory management
   - Stock movements

4. **Internal Operations** (`InternalOperationsWorkspace.tsx`)
   - Internal Transfer
   - Quarantine Management
   - NCR (Non-Conformance Report)

5. **ASRS Systems** (`ASRSWorkspace.tsx`)
   - Sieger ASRS
   - Nova ASRS
   - Toyota VNA System
   - Automated storage/retrieval operations

### 5.2 Freight Forwarding Module

#### **Two Main Workspaces:**

1. **Export Operations** (`ExportFreightWorkspace.tsx`)
   - Export Inquiries
   - Export Jobs
   - Quotation management
   - Shipment tracking

2. **Import Operations** (`ImportFreightWorkspace.tsx`)
   - Import Inquiries
   - Import Jobs
   - Customs clearance
   - Delivery coordination

### 5.3 Core Business Features

#### Mother/Child Job Delegation
- "Anybody can sell anything" philosophy
- Hierarchical job structure
- Multi-service job bundling

#### Financial Monitoring
- QAR (Qatari Riyal) currency
- Color-coded financial health indicators
- Real-time cost tracking

---

## 6. Data Models (Implicit)

### 6.1 Sample Data Structures

```typescript
// Customer Order
interface CustomerOrder {
  id: string;                    // "ORD-2025-0234"
  customer: string;              // "Al Jazeera Trading"
  priority: string;              // "10-Hour" | "Next Day" | "Normal"
  status: string;                // "Pre-Allocated" | "Pending" | "Completed"
  date: string;                  // "2025-11-25"
  items: string;                 // "2"
  method: string;                // "FIFO" | "FEFO" | "LIFO"
}

// GRN (Goods Receipt Note)
interface GRN {
  id: string;                    // "GRN-2025-0890"
  rts: string;                   // Reference to Receiving Tally
  customer: string;
  status: string;                // "Generated" | "Posted"
  date: string;
  value: string;                 // "QAR 67,300"
  items: GRNItem[];
}

interface GRNItem {
  item: string;                  // "ITEM-0045"
  description: string;
  receivedQty: string;
  acceptedQty: string;
  rejectedQty: string;
  unit: string;
  unitPrice: string;             // "QAR 125.00"
  totalValue: string;            // "QAR 25,000"
}

// Export Inquiry
interface ExportInquiry {
  id: string;                    // "ENQ-EXP-2025-0089"
  customer: string;
  commodity: string;
  mode: string;                  // "Sea" | "Air" | "Land"
  origin: string;
  destination: string;
  shipmentType: string;          // "FCL" | "LCL" | "FTL"
  expectedDate: string;
  status: string;
  salesperson: string;
  value: number;
  createdDate: string;
}

// Job (Master Record)
interface Job {
  id: string;                    // "JOB-2025-0234"
  type: string;                  // "Mother" | "Child"
  customer: string;
  status: string;
  services: string[];            // ["Export", "Packing", "Transport"]
  value: number;
  currency: "QAR";
  assignedTo: string;
  createdDate: string;
  childJobs?: string[];          // For Mother jobs
}
```

---

## 7. User Interface Design

### 7.1 Design System

```css
/* Key Design Tokens */
:root {
  --font-size: 16px;
  --background: #ffffff;
  --primary: #030213;
  --border: rgba(0, 0, 0, 0.1);
  --radius: 0.625rem;
  /* ... extensive token system */
}
```

### 7.2 Component Library

40+ reusable UI components including:
- **Forms**: Input, Select, Textarea, Checkbox, Radio, Switch
- **Data Display**: Table, Card, Badge, Avatar, Separator
- **Feedback**: Alert, Dialog, Toast, Progress
- **Navigation**: Tabs, Breadcrumb, Dropdown Menu, Sidebar
- **Overlays**: Modal, Popover, Tooltip, Sheet

### 7.3 Responsive Design
- Desktop-first approach (logistics/back-office application)
- Responsive utilities from Tailwind CSS
- Collapsible sidebars and navigation

---

## 8. Backend Requirements for Production

### 8.1 Critical Backend Services Needed

#### **1. Database Layer**
```
PostgreSQL / MySQL / MongoDB
├── DocTypes as Database Tables
├── User Management
├── Role-Based Access Control (RBAC)
├── Audit Logs
└── Document Versioning
```

**Recommended Schema Approach:**
- ERPNext-style single table architecture with custom fields
- OR traditional relational database with normalized tables
- Document numbering sequences (auto-increment with prefixes)

#### **2. RESTful API Layer**
```
Required Endpoints:

# DocType CRUD Operations
GET    /api/doctype/{doctype}           # List view
GET    /api/doctype/{doctype}/{id}      # Get single document
POST   /api/doctype/{doctype}           # Create new
PUT    /api/doctype/{doctype}/{id}      # Update
DELETE /api/doctype/{doctype}/{id}      # Delete

# Search & Filter
GET    /api/doctype/{doctype}/search?q={query}&filters={filters}

# Reports
GET    /api/reports/{report_type}       # Generate reports

# Dashboard
GET    /api/workspace/{module}/stats    # KPIs and statistics

# File Uploads
POST   /api/upload                      # Document/image uploads

# Authentication
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/user
```

#### **3. Authentication & Authorization**
- **User Authentication**: JWT tokens or session-based
- **Role-Based Access**: 
  - Admin
  - Manager
  - Warehouse Staff
  - Sales Representative
  - Customer (read-only portal)
- **Permission System**: Create, Read, Update, Delete per DocType

#### **4. Business Logic Layer**
- **Workflow Engine**: Status transitions, approvals
- **Validation Rules**: Business logic enforcement
- **Auto-numbering**: Document ID generation
- **Calculations**: Financial computations, stock calculations
- **Notifications**: Email/SMS alerts for status changes

#### **5. Integration Services**
- **ASRS Systems**: 
  - Sieger WMS API
  - Nova WMS API
  - Toyota VNA System API
- **EDI/XML Integration**: For ASN import
- **Email Service**: SMTP for notifications
- **SMS Gateway**: For critical alerts
- **Accounting System**: Export to QuickBooks/ERPNext

#### **6. File Storage**
- Document attachments (PDFs, images)
- Export documentation
- Packing lists
- Customs documents
- S3/MinIO/Local storage

---

## 9. State Management Migration Path

### 9.1 Current State: Local Component State
```typescript
// Problem: State is scattered across components
// Data doesn't persist
// No centralized data management
```

### 9.2 Recommended Approach for Production

#### **Option A: React Query + REST API**
```typescript
// Recommended for this application
import { useQuery, useMutation } from '@tanstack/react-query';

// Example: Fetch GRN list
const { data, isLoading } = useQuery({
  queryKey: ['grn', filters],
  queryFn: () => fetch('/api/doctype/GRN').then(r => r.json())
});

// Example: Create new order
const mutation = useMutation({
  mutationFn: (newOrder) => 
    fetch('/api/doctype/Customer-Order', {
      method: 'POST',
      body: JSON.stringify(newOrder)
    })
});
```

**Benefits:**
- Automatic caching
- Background refetching
- Optimistic updates
- Simple API

#### **Option B: Redux Toolkit + RTK Query**
```typescript
// For more complex state management needs
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getGRNList: builder.query({
      query: (filters) => `doctype/GRN?${filters}`,
    }),
    createOrder: builder.mutation({
      query: (order) => ({
        url: 'doctype/Customer-Order',
        method: 'POST',
        body: order,
      }),
    }),
  }),
});
```

#### **Option C: Zustand (Lightweight)**
```typescript
// For global UI state (not API data)
import create from 'zustand';

const useStore = create((set) => ({
  currentModule: 'aero-freight',
  setCurrentModule: (module) => set({ currentModule: module }),
}));
```

---

## 10. Backend Technology Recommendations

### 10.1 Full Stack Options

#### **Option 1: Node.js + Express + PostgreSQL** ⭐ Recommended
```
Frontend: React + TypeScript (existing)
Backend: Node.js + Express.js
Database: PostgreSQL
ORM: Prisma or TypeORM
Auth: Passport.js + JWT
```

**Pros:**
- Same language (TypeScript) for full stack
- Rich ecosystem
- Easy to find developers
- Good performance

#### **Option 2: Python + FastAPI + PostgreSQL**
```
Frontend: React + TypeScript (existing)
Backend: Python + FastAPI
Database: PostgreSQL
ORM: SQLAlchemy or Tortoise ORM
Auth: FastAPI security utilities
```

**Pros:**
- Excellent for data processing
- ERPNext is Python-based (similar ecosystem)
- Auto-generated API documentation (Swagger)
- Type hints similar to TypeScript

#### **Option 3: .NET Core + SQL Server**
```
Frontend: React + TypeScript (existing)
Backend: ASP.NET Core (C#)
Database: SQL Server
ORM: Entity Framework Core
Auth: ASP.NET Identity
```

**Pros:**
- Enterprise-grade
- Strong typing
- Excellent tooling
- Microsoft ecosystem integration

---

## 11. Database Schema Design (Proposed)

### 11.1 Core Tables

```sql
-- Users & Authentication
CREATE TABLE users (
  id UUID PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- DocType Metadata (ERPNext-style)
CREATE TABLE doctype_meta (
  name VARCHAR(100) PRIMARY KEY,
  module VARCHAR(50) NOT NULL,
  is_submittable BOOLEAN DEFAULT false,
  track_changes BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Generic Document Storage (ERPNext-style)
CREATE TABLE documents (
  id UUID PRIMARY KEY,
  doctype VARCHAR(100) REFERENCES doctype_meta(name),
  name VARCHAR(100) UNIQUE NOT NULL,  -- Human-readable ID
  data JSONB NOT NULL,                -- All fields stored as JSON
  status VARCHAR(50) NOT NULL,
  owner UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  modified_at TIMESTAMP DEFAULT NOW(),
  modified_by UUID REFERENCES users(id)
);

-- Alternatively: Dedicated Tables (Traditional approach)

CREATE TABLE customer_orders (
  id VARCHAR(50) PRIMARY KEY,
  customer VARCHAR(255) NOT NULL,
  priority VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL,
  order_date DATE NOT NULL,
  allocation_method VARCHAR(20),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE customer_order_items (
  id UUID PRIMARY KEY,
  order_id VARCHAR(50) REFERENCES customer_orders(id),
  item_code VARCHAR(100) NOT NULL,
  description TEXT,
  quantity DECIMAL(15,3) NOT NULL,
  unit VARCHAR(20),
  unit_price DECIMAL(15,2),
  total_value DECIMAL(15,2)
);

CREATE TABLE grn (
  id VARCHAR(50) PRIMARY KEY,
  rts_reference VARCHAR(50),
  customer VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL,
  grn_date DATE NOT NULL,
  total_value DECIMAL(15,2),
  currency VARCHAR(3) DEFAULT 'QAR',
  posted_to_accounting BOOLEAN DEFAULT false,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE grn_items (
  id UUID PRIMARY KEY,
  grn_id VARCHAR(50) REFERENCES grn(id),
  item_code VARCHAR(100) NOT NULL,
  description TEXT,
  received_qty DECIMAL(15,3),
  accepted_qty DECIMAL(15,3),
  rejected_qty DECIMAL(15,3),
  unit VARCHAR(20),
  unit_price DECIMAL(15,2),
  total_value DECIMAL(15,2)
);

CREATE TABLE export_inquiries (
  id VARCHAR(50) PRIMARY KEY,
  customer VARCHAR(255) NOT NULL,
  commodity TEXT,
  transport_mode VARCHAR(20),
  origin VARCHAR(255),
  destination VARCHAR(255),
  shipment_type VARCHAR(50),
  expected_date DATE,
  status VARCHAR(50) NOT NULL,
  salesperson UUID REFERENCES users(id),
  estimated_value DECIMAL(15,2),
  currency VARCHAR(3) DEFAULT 'QAR',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE jobs (
  id VARCHAR(50) PRIMARY KEY,
  job_type VARCHAR(20) NOT NULL,  -- 'Mother' or 'Child'
  parent_job_id VARCHAR(50) REFERENCES jobs(id),
  customer VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL,
  total_value DECIMAL(15,2),
  currency VARCHAR(3) DEFAULT 'QAR',
  assigned_to UUID REFERENCES users(id),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE job_services (
  id UUID PRIMARY KEY,
  job_id VARCHAR(50) REFERENCES jobs(id),
  service_type VARCHAR(50) NOT NULL,  -- 'Export', 'Import', 'Warehouse', etc.
  status VARCHAR(50) NOT NULL,
  cost DECIMAL(15,2)
);

-- Audit Log
CREATE TABLE audit_log (
  id UUID PRIMARY KEY,
  doctype VARCHAR(100),
  document_id VARCHAR(100),
  action VARCHAR(50),
  user_id UUID REFERENCES users(id),
  changes JSONB,
  timestamp TIMESTAMP DEFAULT NOW()
);
```

---

## 12. API Integration Points

### 12.1 Frontend API Client Structure

```typescript
// /src/api/client.ts
export const apiClient = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  
  async request(endpoint: string, options?: RequestInit) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        ...options?.headers
      }
    });
    
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    return response.json();
  }
};

// /src/api/doctype.ts
export const doctypeAPI = {
  list: (doctype: string, filters?: any) => 
    apiClient.request(`/doctype/${doctype}?${new URLSearchParams(filters)}`),
  
  get: (doctype: string, id: string) =>
    apiClient.request(`/doctype/${doctype}/${id}`),
  
  create: (doctype: string, data: any) =>
    apiClient.request(`/doctype/${doctype}`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  
  update: (doctype: string, id: string, data: any) =>
    apiClient.request(`/doctype/${doctype}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  
  delete: (doctype: string, id: string) =>
    apiClient.request(`/doctype/${doctype}/${id}`, {
      method: 'DELETE'
    })
};
```

### 12.2 Backend API Structure (Node.js Example)

```typescript
// /backend/src/routes/doctype.ts
import express from 'express';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// List documents
router.get('/:doctype', authenticate, async (req, res) => {
  const { doctype } = req.params;
  const filters = req.query;
  
  // Query database
  const documents = await db.query(
    `SELECT * FROM ${doctype.toLowerCase().replace('-', '_')} 
     WHERE ${buildWhereClause(filters)}`
  );
  
  res.json(documents);
});

// Get single document
router.get('/:doctype/:id', authenticate, async (req, res) => {
  const { doctype, id } = req.params;
  
  const document = await db.queryOne(
    `SELECT * FROM ${doctype.toLowerCase().replace('-', '_')} 
     WHERE id = $1`, [id]
  );
  
  if (!document) return res.status(404).json({ error: 'Not found' });
  res.json(document);
});

// Create new document
router.post('/:doctype', authenticate, authorize('create'), async (req, res) => {
  const { doctype } = req.params;
  const data = req.body;
  
  // Generate document ID
  const id = await generateDocId(doctype);
  
  // Insert into database
  const newDoc = await db.insert(
    doctype.toLowerCase().replace('-', '_'),
    { ...data, id, created_by: req.user.id }
  );
  
  res.status(201).json(newDoc);
});

// Update document
router.put('/:doctype/:id', authenticate, authorize('update'), async (req, res) => {
  const { doctype, id } = req.params;
  const data = req.body;
  
  const updated = await db.update(
    doctype.toLowerCase().replace('-', '_'),
    id,
    { ...data, updated_by: req.user.id, updated_at: new Date() }
  );
  
  res.json(updated);
});

// Delete document
router.delete('/:doctype/:id', authenticate, authorize('delete'), async (req, res) => {
  const { doctype, id } = req.params;
  
  await db.delete(doctype.toLowerCase().replace('-', '_'), id);
  res.status(204).send();
});

export default router;
```

---

## 13. Deployment Architecture

### 13.1 Proposed Production Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Load Balancer                           │
│                    (AWS ALB / Nginx)                         │
└────────────────┬────────────────────────────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
┌───────▼──────┐   ┌──────▼──────┐
│  Frontend    │   │   Backend   │
│  (React SPA) │   │   API       │
│  CDN/S3      │   │   (Node.js) │
└──────────────┘   └──────┬──────┘
                          │
                 ┌────────┴────────┐
                 │                 │
        ┌────────▼──────┐   ┌──────▼──────┐
        │   Database    │   │   Storage   │
        │  (PostgreSQL) │   │   (S3/MinIO)│
        └───────────────┘   └─────────────┘
```

### 13.2 Environment Configuration

```bash
# Frontend (.env)
VITE_API_BASE_URL=https://api.aerofreight.qa
VITE_ENVIRONMENT=production

# Backend (.env)
DATABASE_URL=postgresql://user:pass@host:5432/aerofreight
JWT_SECRET=your-secret-key
PORT=3000
NODE_ENV=production
AWS_S3_BUCKET=aerofreight-documents
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

---

## 14. Migration Roadmap

### Phase 1: Backend Foundation (2-3 weeks)
- [ ] Set up backend project structure
- [ ] Database design and migration scripts
- [ ] User authentication system
- [ ] Basic CRUD API for core DocTypes

### Phase 2: API Integration (2-3 weeks)
- [ ] Implement React Query in frontend
- [ ] Replace mock data with API calls
- [ ] Error handling and loading states
- [ ] Form submissions to backend

### Phase 3: Business Logic (3-4 weeks)
- [ ] Workflow engine implementation
- [ ] Document numbering system
- [ ] Financial calculations
- [ ] Status validation logic

### Phase 4: Advanced Features (2-3 weeks)
- [ ] File upload system
- [ ] Report generation
- [ ] Export to PDF/Excel
- [ ] Email notifications

### Phase 5: ASRS Integration (2-3 weeks)
- [ ] Sieger WMS API integration
- [ ] Nova WMS API integration
- [ ] Toyota VNA system integration
- [ ] EDI/XML parsing

### Phase 6: Testing & Deployment (2 weeks)
- [ ] Unit tests
- [ ] Integration tests
- [ ] User acceptance testing
- [ ] Production deployment

**Total Estimated Time: 13-18 weeks**

---

## 15. Performance Considerations

### 15.1 Frontend Optimization
- **Code Splitting**: Load modules on demand
- **Lazy Loading**: React.lazy() for routes
- **Memoization**: React.memo() for expensive components
- **Virtual Scrolling**: For long lists (react-window)

### 15.2 Backend Optimization
- **Database Indexing**: Index commonly queried fields
- **Query Optimization**: Use joins instead of multiple queries
- **Caching**: Redis for frequently accessed data
- **Pagination**: Limit results per page

### 15.3 Monitoring
- **Frontend**: LogRocket, Sentry
- **Backend**: New Relic, DataDog
- **Database**: pg_stat_statements, slow query log

---

## 16. Security Considerations

### 16.1 Authentication
- JWT tokens with expiration
- Refresh token mechanism
- Password hashing (bcrypt)
- Rate limiting on login attempts

### 16.2 Authorization
- Role-Based Access Control (RBAC)
- Permission checks at API level
- Row-level security (user can only see own data)

### 16.3 Data Protection
- HTTPS/TLS encryption
- SQL injection prevention (parameterized queries)
- XSS protection (Content Security Policy)
- CSRF tokens for state-changing operations
- Input validation and sanitization

### 16.4 Compliance
- **Data Residency**: Host in Qatar or approved regions
- **Audit Logging**: Track all data changes
- **Backup Strategy**: Daily backups with retention
- **GDPR/Data Protection**: If handling EU customers

---

## 17. Testing Strategy

### 17.1 Frontend Testing
```typescript
// Unit Tests (Vitest/Jest)
describe('Customer Order Form', () => {
  it('should validate required fields', () => {
    // Test logic
  });
});

// Component Tests (React Testing Library)
import { render, screen } from '@testing-library/react';

test('renders GRN form', () => {
  render(<GRNForm docId="new" onNavigate={() => {}} />);
  expect(screen.getByText('New Goods Receipt Note')).toBeInTheDocument();
});

// E2E Tests (Playwright/Cypress)
test('complete order workflow', async () => {
  await page.goto('/warehouse');
  await page.click('text=Customer Orders');
  // ... test steps
});
```

### 17.2 Backend Testing
```typescript
// API Integration Tests
describe('GET /api/doctype/GRN', () => {
  it('should return list of GRN records', async () => {
    const response = await request(app).get('/api/doctype/GRN');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
});
```

---

## 18. Documentation Requirements

### 18.1 Technical Documentation
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Database schema documentation
- [ ] Component documentation (Storybook)
- [ ] Deployment guides

### 18.2 User Documentation
- [ ] User manual
- [ ] Training materials
- [ ] Video tutorials
- [ ] FAQ

---

## 19. Current Limitations

### 19.1 Prototype Limitations
1. **No Data Persistence**: All data is in-memory, resets on refresh
2. **No Authentication**: Anyone can access everything
3. **No Validation**: Form validation is minimal
4. **No Error Handling**: Limited error states
5. **No Real-time Updates**: No WebSocket/SSE for live updates
6. **No File Uploads**: Document attachment not implemented
7. **No Printing**: No PDF generation for reports
8. **No Email**: No notification system
9. **No Audit Trail**: No change history tracking
10. **No Multi-tenancy**: No customer isolation

### 19.2 Production Requirements
- All above limitations must be addressed
- Comprehensive testing suite
- CI/CD pipeline
- Monitoring and alerting
- Disaster recovery plan
- User training program

---

## 20. Cost Estimation (Infrastructure)

### Monthly Operating Costs (AWS Estimates)

| Service | Specifications | Cost (USD) |
|---------|---------------|------------|
| EC2 (Backend) | t3.medium (2 instances) | $120 |
| RDS (PostgreSQL) | db.t3.large | $180 |
| S3 (Storage) | 500GB + transfer | $50 |
| CloudFront (CDN) | 1TB transfer | $85 |
| Load Balancer | Application LB | $25 |
| Backup | Automated snapshots | $30 |
| **Total** | | **~$490/month** |

*Note: Prices are estimates and vary by region*

---

## 21. Key Technical Contacts & Resources

### Development Team Roles Needed
1. **Full Stack Developer** (2-3) - Node.js + React
2. **Backend Developer** (1-2) - API + Database
3. **DevOps Engineer** (1) - Infrastructure + CI/CD
4. **QA Engineer** (1) - Testing
5. **UI/UX Designer** (1) - Design system refinement

### Training Resources
- ERPNext Documentation: https://docs.erpnext.com
- React Query Docs: https://tanstack.com/query
- Prisma Docs: https://www.prisma.io/docs
- PostgreSQL Best Practices

---

## 22. Conclusion

The Aero Freight Logistics Platform prototype demonstrates a comprehensive and well-structured frontend application following ERPNext-inspired architecture patterns. The codebase is clean, modular, and follows React best practices with TypeScript.

### Strengths:
✅ Comprehensive business logic representation  
✅ Well-organized component structure  
✅ Consistent UI/UX patterns  
✅ Modular and maintainable codebase  
✅ TypeScript for type safety  

### Next Critical Steps:
1. **Backend Development**: Implement REST API with Node.js/Python
2. **Database Design**: PostgreSQL with proper schema
3. **Authentication**: Implement user login and RBAC
4. **API Integration**: Replace mock data with real API calls
5. **Testing**: Comprehensive test coverage
6. **Deployment**: Production infrastructure setup

### Timeline to Production:
**3-4 months** with a dedicated team of 4-5 developers

---

## Appendix A: File Inventory

### Frontend Files Count
- **Total Files**: 80+
- **Components**: 60+
- **UI Components**: 40+
- **Business Components**: 20+
- **Lines of Code**: ~15,000+ (estimated)

### Key Files Reference
| File | Purpose | Lines |
|------|---------|-------|
| `/App.tsx` | Main entry point | 149 |
| `/components/erpnext/ListView.tsx` | List view handler | 500+ |
| `/components/erpnext/FormView.tsx` | Form view router | 300+ |
| `/components/warehouse/GRNForm.tsx` | GRN form | 400+ |
| `/components/warehouse/WarehouseInboundWorkspace.tsx` | Inbound workspace | 300+ |
| `/components/freight/ExportInquiryList.tsx` | Export inquiries | 400+ |

---

## Appendix B: Technology Versions

```json
{
  "frontend": {
    "react": "^18.3.0",
    "typescript": "^5.0.0",
    "tailwindcss": "^4.0.0",
    "lucide-react": "latest",
    "vite": "^5.0.0"
  },
  "recommended_backend": {
    "node": "^20.x",
    "express": "^4.18.0",
    "typescript": "^5.0.0",
    "prisma": "^5.0.0",
    "postgresql": "^15.x"
  }
}
```

---

**Document Prepared By:** Figma Make AI Assistant  
**For:** Aero Freight Full Stack Development Team  
**Classification:** Internal Technical Documentation  
**Version:** 1.0  
**Last Updated:** December 11, 2025

---

## Questions or Clarifications?

For technical questions about this architecture, please contact your development team lead or refer to the inline code documentation in the repository.
