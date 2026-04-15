import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Container, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  Package, 
  Wrench, 
  Radio, 
  BarChart3, 
  Grid3x3, 
  ClipboardCheck,
  DollarSign,
  FileText,
  Settings,
  TrendingUp,
  AlertCircle
} from "lucide-react";

interface ContainerYardMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ContainerYardMainWorkspace({ onNavigate }: ContainerYardMainWorkspaceProps) {
  const gateOperations = [
    {
      title: "Gate In",
      icon: ArrowDownToLine,
      description: "Container arrival & acceptance",
      docType: "CY-Gate-In",
      color: "text-green-600",
      bgColor: "bg-green-50",
      count: 12,
    },
    {
      title: "Gate Out",
      icon: ArrowUpFromLine,
      description: "Container departure & release",
      docType: "CY-Gate-Out",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      count: 8,
    },
  ];

  const inventoryOperations = [
    {
      title: "Container Inventory",
      icon: Container,
      description: "View all containers in yard",
      docType: "CY-Container",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      count: 3847,
    },
    {
      title: "Yard Capacity",
      icon: Grid3x3,
      description: "Zone management & capacity",
      docType: "CY-Capacity",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      count: "96%",
    },
    {
      title: "Container Grading",
      icon: ClipboardCheck,
      description: "Grade A/B/C management",
      docType: "CY-Grading",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      count: "A: 1240",
    },
  ];

  const maintenanceOperations = [
    {
      title: "Inspection",
      icon: ClipboardCheck,
      description: "Container damage inspection",
      docType: "CMNR-Inspection",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      count: 15,
    },
    {
      title: "M&R Estimation",
      icon: Wrench,
      description: "Repair estimates & approvals",
      docType: "CMNR-Estimation",
      color: "text-red-600",
      bgColor: "bg-red-50",
      count: 7,
    },
    {
      title: "Project Fabrication",
      icon: Package,
      description: "Container modification projects",
      docType: "CMNR-Project",
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      count: 3,
    },
  ];

  const dataOperations = [
    {
      title: "EDI Transmission",
      icon: Radio,
      description: "Electronic data to liners",
      docType: "CY-EDI",
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      status: "Active",
    },
    {
      title: "Billing & Invoices",
      icon: DollarSign,
      description: "Storage, LOLO, and repair charges",
      docType: "CY-Invoice",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      count: "QAR 145K",
    },
  ];

  const reports = [
    {
      title: "Daily Inventory Report",
      description: "Current yard status",
      reportType: "CY-Daily-Inventory",
    },
    {
      title: "In/Out Movement Report",
      description: "Daily throughput tracking",
      reportType: "CY-Movement",
    },
    {
      title: "Storage Revenue Report",
      description: "Storage & detention charges",
      reportType: "CY-Storage-Revenue",
    },
    {
      title: "EDI Transmission Log",
      description: "Success/failure tracking",
      reportType: "CY-EDI-Log",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl mb-2">Container Yard & Maintenance</h1>
          <p className="text-gray-600">
            Manage container lifecycle from gate-in to gate-out with FIFO storage, grading, and M&R operations
          </p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-blue-600 text-white px-3 py-1">
            <Container className="w-4 h-4 mr-2" />
            Capacity: 3,847 / 4,000 TEU
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            <Radio className="w-4 h-4 mr-2" />
            EDI: Active
          </Badge>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Today's Gate In</span>
            <ArrowDownToLine className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-2xl">12</div>
          <div className="text-sm text-gray-500">+3 from yesterday</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Today's Gate Out</span>
            <ArrowUpFromLine className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-2xl">8</div>
          <div className="text-sm text-gray-500">-2 from yesterday</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pending Inspection</span>
            <AlertCircle className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-2xl">15</div>
          <div className="text-sm text-gray-500">Awaiting review</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Avg. Dwell Time</span>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-2xl">42d</div>
          <div className="text-sm text-gray-500">Within 45d target</div>
        </Card>
      </div>

      {/* Gate Operations */}
      <div>
        <h2 className="text-xl mb-4">Gate Operations</h2>
        <div className="grid grid-cols-2 gap-4">
          {gateOperations.map((op) => {
            const Icon = op.icon;
            return (
              <Card key={op.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${op.bgColor}`}>
                    <Icon className={`w-6 h-6 ${op.color}`} />
                  </div>
                  <Badge variant="secondary">{op.count}</Badge>
                </div>
                <h3 className="mb-2">{op.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{op.description}</p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => onNavigate("form", "containeryard", op.docType, "new")}
                  >
                    Create New
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate("list", "containeryard", op.docType)}
                  >
                    View All
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Inventory Management */}
      <div>
        <h2 className="text-xl mb-4">Inventory Management</h2>
        <div className="grid grid-cols-3 gap-4">
          {inventoryOperations.map((op) => {
            const Icon = op.icon;
            return (
              <Card key={op.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${op.bgColor}`}>
                    <Icon className={`w-6 h-6 ${op.color}`} />
                  </div>
                  <Badge variant="secondary">{op.count}</Badge>
                </div>
                <h3 className="mb-2">{op.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{op.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate("list", "containeryard", op.docType)}
                  className="w-full"
                >
                  View Details
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Maintenance & Repair */}
      <div>
        <h2 className="text-xl mb-4">Maintenance & Repair (M&R)</h2>
        <div className="grid grid-cols-3 gap-4">
          {maintenanceOperations.map((op) => {
            const Icon = op.icon;
            return (
              <Card key={op.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${op.bgColor}`}>
                    <Icon className={`w-6 h-6 ${op.color}`} />
                  </div>
                  <Badge variant="secondary">{op.count}</Badge>
                </div>
                <h3 className="mb-2">{op.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{op.description}</p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => onNavigate("form", "containeryard", op.docType, "new")}
                  >
                    Create
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate("list", "containeryard", op.docType)}
                  >
                    View
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Data & Billing */}
      <div>
        <h2 className="text-xl mb-4">Data Management & Billing</h2>
        <div className="grid grid-cols-2 gap-4">
          {dataOperations.map((op) => {
            const Icon = op.icon;
            return (
              <Card key={op.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${op.bgColor}`}>
                    <Icon className={`w-6 h-6 ${op.color}`} />
                  </div>
                  <Badge variant="secondary">{op.status || op.count}</Badge>
                </div>
                <h3 className="mb-2">{op.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{op.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate("list", "containeryard", op.docType)}
                  className="w-full"
                >
                  Manage
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Reports */}
      <div>
        <h2 className="text-xl mb-4">Reports & Analytics</h2>
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {reports.map((report) => (
              <div
                key={report.title}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => onNavigate("report", "containeryard", report.reportType)}
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-gray-600" />
                  <div>
                    <div>{report.title}</div>
                    <div className="text-sm text-gray-500">{report.description}</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <FileText className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Critical Operations Alert */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Radio className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-blue-900 mb-1">EDI Transmission System</h3>
            <p className="text-sm text-blue-700 mb-2">
              Automated data transmission to shipping liners every 2 hours. Last transmission: 14:00 - Success (50/50 records)
            </p>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate("list", "containeryard", "CY-EDI")}
            >
              View Transmission Log
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
