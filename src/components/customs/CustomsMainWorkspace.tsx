import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Ship, 
  Plane, 
  Truck, 
  FileText, 
  Plus,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  Upload,
  Shield,
  BarChart3
} from "lucide-react";

interface CustomsMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CustomsMainWorkspace({ onNavigate }: CustomsMainWorkspaceProps) {
  const workspaceCards = [
    {
      id: "import-clearance",
      title: "Import Clearance",
      description: "Sea, Air & Land Import Operations",
      icon: Ship,
      color: "bg-blue-500",
      module: "customs-import",
      items: [
        { label: "JIP (Job in Progress)", docType: "JIP", count: 45 },
        { label: "Import Jobs - Sea", docType: "Import-Job-Sea", count: 28 },
        { label: "Import Jobs - Air", docType: "Import-Job-Air", count: 34 },
        { label: "Import Jobs - Land", docType: "Import-Job-Land", count: 12 },
      ]
    },
    {
      id: "export-clearance",
      title: "Export Clearance",
      description: "Sea, Air & Land Export Operations",
      icon: Plane,
      color: "bg-green-500",
      module: "customs-export",
      items: [
        { label: "Export Jobs - Sea", docType: "Export-Job-Sea", count: 22 },
        { label: "Export Jobs - Air", docType: "Export-Job-Air", count: 38 },
        { label: "Export Jobs - Land", docType: "Export-Job-Land", count: 15 },
        { label: "Re-Export Jobs", docType: "Re-Export-Job", count: 8 },
      ]
    },
    {
      id: "bayan-management",
      title: "Bayan Management",
      description: "Customs Declaration & Filing",
      icon: FileText,
      color: "bg-purple-500",
      module: "customs-bayan",
      items: [
        { label: "Bayan Declarations", docType: "Bayan-Declaration", count: 156 },
        { label: "Temporary Import", docType: "Temporary-Import", count: 12 },
        { label: "EOC Jobs", docType: "EOC-Job", count: 6 },
        { label: "Transfer Applications", docType: "Transfer-Application", count: 8 },
      ]
    },
    {
      id: "document-management",
      title: "Document Management",
      description: "Shipping & Customs Documents",
      icon: Upload,
      color: "bg-orange-500",
      module: "customs-documents",
      items: [
        { label: "Document Repository", docType: "Document-Repository", count: 450 },
        { label: "DO (Delivery Orders)", docType: "Delivery-Order-Customs", count: 45 },
        { label: "Gate Pass", docType: "Gate-Pass-Customs", count: 67 },
        { label: "POD (Proof of Delivery)", docType: "POD", count: 89 },
      ]
    },
    {
      id: "financial-controls",
      title: "Financial Controls",
      description: "Duty Payment & Cost Tracking",
      icon: DollarSign,
      color: "bg-teal-500",
      module: "customs-finance",
      items: [
        { label: "Duty Payment Requests", docType: "Duty-Payment-Request", count: 34 },
        { label: "Cost Entries", docType: "Cost-Entry-Customs", count: 234 },
        { label: "Performa Invoices", docType: "Performa-Invoice", count: 45 },
        { label: "Customer Invoices", docType: "Customer-Invoice-Customs", count: 123 },
      ]
    },
    {
      id: "card-holder",
      title: "Card Holder Activities",
      description: "Customs Card Management",
      icon: Shield,
      color: "bg-red-500",
      module: "customs-cardholder",
      items: [
        { label: "Card Holders", docType: "Card-Holder", count: 8 },
        { label: "Card Transactions", docType: "Card-Transaction", count: 345 },
        { label: "Payment Tracking", docType: "Payment-Tracking", count: 289 },
        { label: "Risk Flags", docType: "Risk-Flag", count: 3 },
      ]
    },
  ];

  const kpiCards = [
    { label: "Active JIPs", value: "45", change: "+8", trend: "up", color: "text-blue-600" },
    { label: "Jobs This Month", value: "156", change: "+23", trend: "up", color: "text-green-600" },
    { label: "Pending Clearance", value: "34", change: "-5", trend: "down", color: "text-orange-600" },
    { label: "Revenue (MTD)", value: "QAR 485K", change: "+12%", trend: "up", color: "text-teal-600" },
    { label: "Avg Clearance Time", value: "2.3 days", change: "-0.3", trend: "down", color: "text-purple-600" },
    { label: "Compliance Rate", value: "98.5%", change: "+1.2%", trend: "up", color: "text-indigo-600" },
  ];

  const modeDistribution = [
    { mode: "Sea", jobs: 28, icon: Ship, color: "bg-blue-500" },
    { mode: "Air", jobs: 34, icon: Plane, color: "bg-green-500" },
    { mode: "Land", jobs: 12, icon: Truck, color: "bg-orange-500" },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Customs Clearance Management</h1>
        <p className="text-gray-600">
          Import & Export Clearance | Bayan Filing | Document Management | Financial Controls
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="p-4">
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">{kpi.label}</span>
              <div className="flex items-end justify-between">
                <span className={`${kpi.color}`}>{kpi.value}</span>
                <div className="flex items-center gap-1">
                  {kpi.trend === "up" && <TrendingUp className="w-3 h-3 text-green-600" />}
                  {kpi.trend === "down" && <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />}
                  <span className={`text-xs ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Mode Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {modeDistribution.map((mode) => {
          const Icon = mode.icon;
          return (
            <Card key={mode.mode} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">{mode.mode} Clearance</p>
                  <p className="text-gray-900 text-2xl">{mode.jobs}</p>
                  <p className="text-gray-500 text-xs mt-1">Active jobs</p>
                </div>
                <div className={`${mode.color} p-3 rounded-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Workspace Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {workspaceCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card 
              key={card.id} 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onNavigate("workspace", card.module)}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">{card.title}</h3>
                  <p className="text-gray-500 text-sm">{card.description}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {card.items.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate("list", card.module, item.docType);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded hover:bg-gray-50 text-left group"
                  >
                    <span className="text-gray-700 text-sm group-hover:text-blue-600">
                      {item.label}
                    </span>
                    <span className="text-gray-500 text-sm bg-gray-100 px-2 py-0.5 rounded">
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>
              
              <Button 
                className="w-full mt-4" 
                variant="outline" 
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate("workspace", card.module);
                }}
              >
                View All
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <Button 
            className="w-full" 
            onClick={() => onNavigate("form", "customs-import", "JIP", "new")}
          >
            <Plus className="w-4 h-4 mr-2" />
            New JIP
          </Button>
        </Card>
        <Card className="p-4">
          <Button 
            className="w-full" 
            variant="outline"
            onClick={() => onNavigate("list", "customs-bayan", "Bayan-Declaration")}
          >
            <FileText className="w-4 h-4 mr-2" />
            Bayan Declarations
          </Button>
        </Card>
        <Card className="p-4">
          <Button 
            className="w-full" 
            variant="outline"
            onClick={() => onNavigate("list", "customs-finance", "Duty-Payment-Request")}
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Payment Requests
          </Button>
        </Card>
        <Card className="p-4">
          <Button 
            className="w-full" 
            variant="outline"
            onClick={() => onNavigate("report", "customs", "BRM-Report")}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            BRM Reports
          </Button>
        </Card>
      </div>

      {/* Alerts & Notifications */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-orange-600" />
          <h3 className="text-gray-900">Urgent Alerts & Notifications</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-red-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-900 mb-1">8 JIPs Approaching ETA</p>
                <p className="text-xs text-gray-500 mb-2">Require conversion to Jobs</p>
                <Button size="sm" variant="outline" onClick={() => onNavigate("list", "customs-import", "JIP")}>
                  View JIPs
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-orange-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-900 mb-1">12 Temporary Jobs</p>
                <p className="text-xs text-gray-500 mb-2">Re-export deadline approaching</p>
                <Button size="sm" variant="outline" onClick={() => onNavigate("list", "customs-bayan", "Temporary-Import")}>
                  View Details
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-start gap-3">
              <DollarSign className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-900 mb-1">34 Pending Duty Payments</p>
                <p className="text-xs text-gray-500 mb-2">Awaiting approval</p>
                <Button size="sm" variant="outline" onClick={() => onNavigate("list", "customs-finance", "Duty-Payment-Request")}>
                  View Requests
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
