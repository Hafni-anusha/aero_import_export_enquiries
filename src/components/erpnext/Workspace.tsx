import { Card } from "../ui/card";
import { Plus, FileText, List, BarChart3, TrendingUp, AlertCircle, Package, Ship, Anchor, Truck, Warehouse as WarehouseIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { WarehouseInboundWorkspace } from "../warehouse/WarehouseInboundWorkspace";
import { WarehouseOutboundWorkspace } from "../warehouse/WarehouseOutboundWorkspace";
import { WarehouseMainWorkspace } from "../warehouse/WarehouseMainWorkspace";
import { CentralWarehouseWorkspace } from "../warehouse/CentralWarehouseWorkspace";
import { InternalOperationsWorkspace } from "../warehouse/InternalOperationsWorkspace";
import { ASRSWorkspace } from "../warehouse/ASRSWorkspace";
import { FreightMainWorkspace } from "../freight/FreightMainWorkspace";
import { ExportFreightWorkspace } from "../freight/ExportFreightWorkspace";
import { ImportFreightWorkspace } from "../freight/ImportFreightWorkspace";
import { TransportMainWorkspace } from "../transport/TransportMainWorkspace";
import { FleetManagementWorkspace } from "../transport/FleetManagementWorkspace";
import { DriverManagementWorkspace } from "../transport/DriverManagementWorkspace";
import { TripManagementWorkspace } from "../transport/TripManagementWorkspace";
import { MaintenanceRepairWorkspace } from "../transport/MaintenanceRepairWorkspace";
import { CustomsMainWorkspace } from "../customs/CustomsMainWorkspace";
import { ImportClearanceWorkspace } from "../customs/ImportClearanceWorkspace";
import { CCQMainWorkspace } from "../ccq/CCQMainWorkspace";
import { RealEstateWorkspace } from "../realestate/RealEstateWorkspace";
import { MobilityMainWorkspace } from "../mobility/MobilityMainWorkspace";
import { ContainerYardMainWorkspace } from "../containeryard/ContainerYardMainWorkspace";

interface WorkspaceProps {
  module: string;
  warehouseSubModule?: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function Workspace({ module, warehouseSubModule, onNavigate }: WorkspaceProps) {
  // If warehouse module, determine which workspace to show
  if (module === "warehouse") {
    // Show specific sub-module workspace
    if (warehouseSubModule === "warehouse-inbound") {
      return <WarehouseInboundWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "warehouse-outbound") {
      return <WarehouseOutboundWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "warehouse-central") {
      return <CentralWarehouseWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "warehouse-internal") {
      return <InternalOperationsWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "warehouse-asrs") {
      return <ASRSWorkspace onNavigate={onNavigate} />;
    }
    
    // Default: show main warehouse workspace with all options
    return <WarehouseMainWorkspace onNavigate={onNavigate} />;
  }

  // If freight module, determine which workspace to show
  if (module === "freight") {
    // Show specific sub-module workspace
    if (warehouseSubModule === "freight-export") {
      return <ExportFreightWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "freight-import") {
      return <ImportFreightWorkspace onNavigate={onNavigate} />;
    }
    
    // Default: show main freight workspace with export and import options
    return <FreightMainWorkspace onNavigate={onNavigate} />;
  }

  // If transport module, determine which workspace to show
  if (module === "transport") {
    // Show specific sub-module workspace
    if (warehouseSubModule === "transport-fleet") {
      return <FleetManagementWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "transport-drivers") {
      return <DriverManagementWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "transport-trips") {
      return <TripManagementWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "transport-maintenance") {
      return <MaintenanceRepairWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "transport-gps") {
      // GPS Tracking workspace - can be added later
      return <TransportMainWorkspace onNavigate={onNavigate} />;
    } else if (warehouseSubModule === "transport-compliance") {
      // Compliance workspace - can be added later
      return <TransportMainWorkspace onNavigate={onNavigate} />;
    }
    
    // Default: show main transport workspace with all options
    return <TransportMainWorkspace onNavigate={onNavigate} />;
  }

  // If customs module, determine which workspace to show
  if (module === "customs") {
    // Show specific sub-module workspace
    if (warehouseSubModule === "customs-import") {
      return <ImportClearanceWorkspace onNavigate={onNavigate} />;
    }
    
    // Default: show main customs workspace with import options
    return <CustomsMainWorkspace onNavigate={onNavigate} />;
  }

  // If CCQ module, determine which workspace to show
  if (module === "ccq") {
    return <CCQMainWorkspace onNavigate={onNavigate} />;
  }

  // If Real Estate module, determine which workspace to show
  if (module === "realestate") {
    return <RealEstateWorkspace onNavigate={onNavigate} />;
  }

  // If Mobility module, determine which workspace to show
  if (module === "mobility") {
    return <MobilityMainWorkspace onNavigate={onNavigate} />;
  }

  // If Container Yard module, determine which workspace to show
  if (module === "containeryard") {
    return <ContainerYardMainWorkspace onNavigate={onNavigate} />;
  }

  const workspaceConfig: Record<string, any> = {
    "aero-freight": {
      title: "Aero Freight - Integrated Operations Platform",
      description: "Mother/Child Job Delegation System | Anybody can sell anything",
      shortcuts: [
        { label: "New Enquiry", icon: Plus, docType: "Enquiry", action: "new" },
        { label: "Job List", icon: List, docType: "Job", action: "list" },
        { label: "Work Orders", icon: FileText, docType: "Work-Order", action: "list" },
        { label: "Financial Report", icon: BarChart3, docType: "Financial-Report", action: "report" },
      ],
      reports: [
        { name: "Job Revenue Analysis", value: "QAR 1,245,890", change: "+12.5%", status: "up" },
        { name: "Active Jobs", value: "47", change: "+5", status: "up" },
        { name: "Pending Invoices", value: "QAR 234,560", change: "-8.2%", status: "down" },
        { name: "Mother Jobs", value: "23", change: "+3", status: "up" },
      ],
      recentDocs: [
        { type: "Enquiry", name: "ENQ-2025-0089", status: "Open", date: "2025-11-25" },
        { type: "Job", name: "JOB-2025-0234", status: "In Progress", date: "2025-11-24" },
        { type: "Work Order", name: "WO-2025-0445", status: "Completed", date: "2025-11-24" },
      ],
      modules: [
        { name: "Export Operations", icon: Ship, id: "export", count: 12 },
        { name: "Import Operations", icon: Anchor, id: "import", count: 8 },
        { name: "Packing Operations", icon: Package, id: "packing", count: 15 },
        { name: "Transport Operations", icon: Truck, id: "transport", count: 23 },
        { name: "Warehouse Operations", icon: WarehouseIcon, id: "warehouse", count: 34 },
      ],
    },
    "export": {
      title: "Export Operations",
      description: "Air & Sea freight export management",
      shortcuts: [
        { label: "New Export Job", icon: Plus, docType: "Export-Job", action: "new" },
        { label: "Shipments", icon: List, docType: "Shipment", action: "list" },
        { label: "Export Report", icon: BarChart3, docType: "Export-Report", action: "report" },
      ],
      reports: [
        { name: "Active Shipments", value: "34", change: "+6", status: "up" },
        { name: "Export Revenue", value: "QAR 890,234", change: "+15.2%", status: "up" },
        { name: "Pending Bookings", value: "12", change: "+3", status: "up" },
      ],
    },
    "import": {
      title: "Import Operations",
      description: "Import clearance and delivery management",
      shortcuts: [
        { label: "New Import Job", icon: Plus, docType: "Import-Job", action: "new" },
        { label: "Clearances", icon: List, docType: "Clearance", action: "list" },
        { label: "Import Report", icon: BarChart3, docType: "Import-Report", action: "report" },
      ],
      reports: [
        { name: "Active Imports", value: "28", change: "+4", status: "up" },
        { name: "Import Revenue", value: "QAR 567,890", change: "+8.7%", status: "up" },
        { name: "Pending Clearance", value: "9", change: "+2", status: "up" },
      ],
    },
    "transport": {
      title: "Transport Operations",
      description: "HDV & LMV fleet management and delivery operations",
      shortcuts: [
        { label: "New Transport Job", icon: Plus, docType: "Transport-Job", action: "new" },
        { label: "Vehicles", icon: List, docType: "Vehicle", action: "list" },
        { label: "Transport Report", icon: BarChart3, docType: "Transport-Report", action: "report" },
      ],
      reports: [
        { name: "Active Deliveries", value: "56", change: "+8", status: "up" },
        { name: "Fleet Utilization", value: "78%", change: "+5%", status: "up" },
        { name: "Revenue (HDV)", value: "QAR 234,567", change: "+12%", status: "up" },
        { name: "Revenue (LMV)", value: "QAR 123,456", change: "+9%", status: "up" },
      ],
    },
  };

  const config = workspaceConfig[module] || workspaceConfig["aero-freight"];

  const handleShortcutClick = (shortcut: any) => {
    if (shortcut.action === "new") {
      onNavigate("form", module, shortcut.docType, "new");
    } else if (shortcut.action === "list") {
      onNavigate("list", module, shortcut.docType);
    } else if (shortcut.action === "report") {
      onNavigate("report", module, shortcut.docType);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">{config.title}</h1>
        <p className="text-gray-600">{config.description}</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {config.shortcuts.map((shortcut: any, index: number) => {
          const Icon = shortcut.icon;
          return (
            <Card 
              key={index}
              className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-600"
              onClick={() => handleShortcutClick(shortcut)}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700">{shortcut.label}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Reports Section */}
      <div className="mb-8">
        <h2 className="text-gray-900 mb-4">Key Metrics</h2>
        <div className="grid grid-cols-4 gap-4">
          {config.reports.map((report: any, index: number) => (
            <Card key={index} className="p-5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-gray-600">{report.name}</span>
                {report.status === "up" && (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                )}
                {report.status === "down" && (
                  <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                )}
              </div>
              <div className="text-gray-900 mb-1">{report.value}</div>
              <div className={`text-${report.status === "up" ? "green" : report.status === "down" ? "red" : "gray"}-600`}>
                {report.change}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Documents */}
      {config.recentDocs && (
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">Recent Documents</h2>
          <Card>
            <div className="divide-y">
              {config.recentDocs.map((doc: any, index: number) => (
                <div 
                  key={index}
                  className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer"
                  onClick={() => onNavigate("form", module, doc.type.replace(" ", "-"), doc.name)}
                >
                  <div className="flex items-center gap-4">
                    <FileText className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-gray-900">{doc.name}</div>
                      <div className="text-gray-500">{doc.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={doc.status === "Completed" ? "default" : doc.status === "Open" ? "secondary" : "outline"}>
                      {doc.status}
                    </Badge>
                    <span className="text-gray-500">{doc.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Module Cards (for main workspace) */}
      {config.modules && (
        <div>
          <h2 className="text-gray-900 mb-4">Operations Modules</h2>
          <div className="grid grid-cols-3 gap-4">
            {config.modules.map((mod: any, index: number) => {
              const Icon = mod.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => onNavigate("workspace", mod.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-blue-100 rounded">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <Badge>{mod.count} active</Badge>
                  </div>
                  <h3 className="text-gray-900">{mod.name}</h3>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}