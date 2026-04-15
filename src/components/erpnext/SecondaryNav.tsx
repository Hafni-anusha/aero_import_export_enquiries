import { useState } from "react";
import { ChevronDown, ChevronRight, FileText, List, BarChart3, Plus } from "lucide-react";
import { cn } from "../ui/utils";

interface NavItem {
  id: string;
  label: string;
  icon?: any;
  docType?: string;
  action?: string;
  children?: NavItem[];
}

interface SecondaryNavProps {
  currentModule: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function SecondaryNav({ currentModule, onNavigate }: SecondaryNavProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(["warehouse-operations", "central-warehouse", "asrs-systems"]);

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleItemClick = (item: NavItem) => {
    if (item.children && item.children.length > 0) {
      toggleExpand(item.id);
    } else if (item.docType) {
      if (item.action === "new") {
        onNavigate("form", currentModule, item.docType, "new");
      } else if (item.action === "list") {
        onNavigate("list", currentModule, item.docType);
      } else if (item.action === "report") {
        onNavigate("report", currentModule, item.docType);
      }
    } else if (item.action) {
      onNavigate(item.action, item.id);
    }
  };

  // Navigation structure for each module
  const navigationConfig: Record<string, NavItem[]> = {
    "warehouse": [
      {
        id: "warehouse-operations",
        label: "Warehouse Operations",
        children: [
          {
            id: "inbound-process",
            label: "Inbound Process",
            children: [
              { id: "asn", label: "Advance Shipment Notice (ASN)", icon: FileText, docType: "ASN", action: "list" },
              { id: "asn-new", label: "New ASN", icon: Plus, docType: "ASN", action: "new" },
              { id: "receiving-tally", label: "Receiving Tally Sheet", icon: FileText, docType: "Receiving-Tally", action: "list" },
              { id: "lpn-generation", label: "LPN Generation", icon: FileText, docType: "LPN-Generation", action: "list" },
              { id: "put-away", label: "Put-Away List", icon: FileText, docType: "Put-Away", action: "list" },
              { id: "ncr", label: "NCR / Quarantine", icon: FileText, docType: "NCR", action: "list" },
              { id: "grn", label: "Goods Receipt Note (GRN)", icon: FileText, docType: "GRN", action: "list" },
            ]
          },
          {
            id: "outbound-process",
            label: "Outbound Process",
            children: [
              { id: "customer-order", label: "Customer Orders", icon: FileText, docType: "Customer-Order", action: "list" },
              { id: "customer-order-new", label: "New Customer Order", icon: Plus, docType: "Customer-Order", action: "new" },
              { id: "stock-preallocation", label: "Stock Pre-Allocation", icon: FileText, docType: "Stock-Preallocation", action: "list" },
              { id: "pick-list", label: "Pick Lists", icon: FileText, docType: "Pick-List", action: "list" },
              { id: "load-consolidation", label: "Load Consolidation", icon: FileText, docType: "Load-Consolidation", action: "list" },
              { id: "delivery-order", label: "Delivery Orders", icon: FileText, docType: "Delivery-Order", action: "list" },
              { id: "goods-dispatch", label: "Goods Dispatch", icon: FileText, docType: "Goods-Dispatch", action: "list" },
            ]
          },
          {
            id: "internal-operations",
            label: "Internal Operations",
            children: [
              { id: "internal-transfer", label: "Internal Transfers", icon: FileText, docType: "Internal-Transfer", action: "list" },
              { id: "internal-transfer-new", label: "New Internal Transfer", icon: Plus, docType: "Internal-Transfer", action: "new" },
              { id: "cycle-count", label: "Cycle Count", icon: FileText, docType: "Cycle-Count", action: "list" },
              { id: "stock-adjustment", label: "Stock Adjustments", icon: FileText, docType: "Stock-Adjustment", action: "list" },
            ]
          },
        ]
      },
      {
        id: "central-warehouse",
        label: "Central Warehouse (CW)",
        children: [
          { id: "cw-receipt", label: "CW Receipts (In-House Stock)", icon: FileText, docType: "Central-Warehouse", action: "list" },
          { id: "cw-receipt-new", label: "New CW Receipt", icon: Plus, docType: "Central-Warehouse", action: "new" },
          { id: "cw-custodianship", label: "Custodianship Records", icon: FileText, docType: "CW-Custodianship", action: "list" },
          { id: "cw-distribution", label: "Distribution Orders", icon: FileText, docType: "CW-Distribution", action: "list" },
          { id: "cw-storage-billing", label: "Storage Billing", icon: FileText, docType: "CW-Storage-Billing", action: "list" },
          { id: "cw-virtual-inventory", label: "Virtual Warehouse View", icon: FileText, docType: "CW-Virtual-Inventory", action: "list" },
        ]
      },
      {
        id: "asrs-systems",
        label: "ASRS Systems",
        children: [
          { id: "sieger-system", label: "Sieger (QFZ Cold Storage)", icon: FileText, docType: "Sieger-Operations", action: "list" },
          { id: "nova-system", label: "Nova (Tote-Based)", icon: FileText, docType: "Nova-Operations", action: "list" },
          { id: "toyota-vna", label: "Toyota VNA BT", icon: FileText, docType: "Toyota-VNA", action: "list" },
        ]
      },
      {
        id: "reports",
        label: "Reports & Analytics",
        children: [
          { id: "inventory-report", label: "Inventory Summary", icon: BarChart3, docType: "Inventory-Report", action: "report" },
          { id: "inbound-report", label: "Inbound Performance", icon: BarChart3, docType: "Inbound-Report", action: "report" },
          { id: "outbound-report", label: "Outbound Performance", icon: BarChart3, docType: "Outbound-Report", action: "report" },
          { id: "transfer-report", label: "Transfer Analysis", icon: BarChart3, docType: "Transfer-Report", action: "report" },
          { id: "cw-report", label: "Central Warehouse Report", icon: BarChart3, docType: "CW-Report", action: "report" },
        ]
      },
    ],
    "export": [
      {
        id: "export-operations",
        label: "Export Operations",
        children: [
          { id: "export-job", label: "Export Jobs", icon: FileText, docType: "Export-Job", action: "list" },
          { id: "export-job-new", label: "New Export Job", icon: Plus, docType: "Export-Job", action: "new" },
          { id: "shipment", label: "Shipments", icon: FileText, docType: "Shipment", action: "list" },
          { id: "booking", label: "Bookings", icon: FileText, docType: "Booking", action: "list" },
        ]
      },
      {
        id: "export-reports",
        label: "Reports",
        children: [
          { id: "export-revenue", label: "Revenue Report", icon: BarChart3, docType: "Export-Report", action: "report" },
        ]
      },
    ],
    "import": [
      {
        id: "import-operations",
        label: "Import Operations",
        children: [
          { id: "import-job", label: "Import Jobs", icon: FileText, docType: "Import-Job", action: "list" },
          { id: "import-job-new", label: "New Import Job", icon: Plus, docType: "Import-Job", action: "new" },
          { id: "clearance", label: "Clearances", icon: FileText, docType: "Clearance", action: "list" },
        ]
      },
      {
        id: "import-reports",
        label: "Reports",
        children: [
          { id: "import-revenue", label: "Revenue Report", icon: BarChart3, docType: "Import-Report", action: "report" },
        ]
      },
    ],
    "transport": [
      {
        id: "transport-operations",
        label: "Transport Operations",
        children: [
          { id: "transport-job", label: "Transport Jobs", icon: FileText, docType: "Transport-Job", action: "list" },
          { id: "transport-job-new", label: "New Transport Job", icon: Plus, docType: "Transport-Job", action: "new" },
          { id: "vehicle", label: "Vehicles", icon: FileText, docType: "Vehicle", action: "list" },
        ]
      },
    ],
    "enquiry": [
      {
        id: "enquiry-management",
        label: "Enquiry Management",
        children: [
          { id: "enquiry-list", label: "All Enquiries", icon: FileText, docType: "Enquiry", action: "list" },
          { id: "enquiry-new", label: "New Enquiry", icon: Plus, docType: "Enquiry", action: "new" },
          { id: "quotation", label: "Quotations", icon: FileText, docType: "Quotation", action: "list" },
        ]
      },
    ],
  };

  const renderNavItem = (item: NavItem, level: number = 0) => {
    const isExpanded = expandedItems.includes(item.id);
    const hasChildren = item.children && item.children.length > 0;
    const Icon = item.icon;

    return (
      <div key={item.id}>
        <button
          onClick={() => handleItemClick(item)}
          className={cn(
            "w-full flex items-center gap-2 px-3 py-2 text-left transition-colors rounded",
            level === 0 && "font-medium text-gray-900 hover:bg-gray-100",
            level === 1 && "text-gray-700 hover:bg-gray-100 pl-6",
            level === 2 && "text-gray-600 hover:bg-gray-50 pl-9"
          )}
          style={{ paddingLeft: `${12 + level * 16}px` }}
        >
          {hasChildren && (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )
          )}
          {!hasChildren && Icon && <Icon className="w-4 h-4 text-gray-400" />}
          {!hasChildren && !Icon && <div className="w-4" />}
          <span className="flex-1">{item.label}</span>
        </button>
        
        {hasChildren && isExpanded && (
          <div className="mt-1">
            {item.children!.map(child => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const currentNav = navigationConfig[currentModule] || [];

  if (currentNav.length === 0) {
    return null;
  }

  return (
    <div className="w-64 bg-white border-r border-gray-300 overflow-y-auto">
      <div className="p-4">
        <h3 className="text-gray-900 mb-4">
          {currentModule.charAt(0).toUpperCase() + currentModule.slice(1).replace("-", " ")}
        </h3>
        <div className="space-y-1">
          {currentNav.map(item => renderNavItem(item))}
        </div>
      </div>
    </div>
  );
}