import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Plus, FileText, List, BarChart3, Package, TrendingUp, 
  AlertTriangle, CheckCircle, Clock, Truck, Box, Scan,
  FileCheck, AlertCircle, ClipboardCheck, MapPin
} from "lucide-react";

interface WarehouseInboundWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function WarehouseInboundWorkspace({ onNavigate }: WarehouseInboundWorkspaceProps) {
  const shortcuts = [
    { label: "New ASN", icon: Plus, docType: "ASN", action: "new", color: "blue" },
    { label: "Receiving Tally", icon: ClipboardCheck, docType: "Receiving-Tally", action: "list", color: "green" },
    { label: "Quality Inspection", icon: FileCheck, docType: "Quality-Inspection", action: "list", color: "purple" },
    { label: "Generate LPN", icon: Scan, docType: "LPN-Generation", action: "new", color: "orange" },
    { label: "Put Away List", icon: MapPin, docType: "Put-Away-List", action: "list", color: "indigo" },
    { label: "GRN", icon: FileText, docType: "GRN", action: "list", color: "teal" },
    { label: "NCR Reports", icon: AlertTriangle, docType: "NCR", action: "list", color: "red" },
    { label: "Quarantine Items", icon: AlertCircle, docType: "Quarantine", action: "list", color: "yellow" },
  ];

  const metrics = [
    { name: "ASN Pending", value: "12", icon: Clock, trend: "+3", color: "yellow" },
    { name: "Receiving Today", value: "23", icon: Truck, trend: "+5", color: "blue" },
    { name: "In Inspection", value: "8", icon: FileCheck, trend: "-2", color: "purple" },
    { name: "Awaiting Put-Away", value: "15", icon: Box, trend: "+4", color: "orange" },
    { name: "NCR Active", value: "3", icon: AlertTriangle, trend: "-1", color: "red" },
    { name: "Quarantine Items", value: "5", icon: AlertCircle, trend: "0", color: "yellow" },
    { name: "GRN Generated", value: "45", icon: CheckCircle, trend: "+12", color: "green" },
    { name: "ASRS Utilization", value: "78%", icon: TrendingUp, trend: "+5%", color: "indigo" },
  ];

  const asrsStatus = [
    { 
      name: "Sieger ASRS - QFZ", 
      location: "Cold Storage (+5 to -15°C)",
      status: "Active", 
      containers: "136 (68x20ft + 68x40ft)",
      utilization: "82%",
      type: "Automated",
      lastSync: "2 mins ago"
    },
    { 
      name: "Nova ASRS - Fulfillment", 
      location: "Chiller Range",
      status: "Active", 
      containers: "2 Lifts (Tote-based)",
      utilization: "67%",
      type: "Automated",
      lastSync: "1 min ago"
    },
    { 
      name: "Toyota VNA BT", 
      location: "Main Warehouse",
      status: "Manual", 
      containers: "Standard Racking",
      utilization: "73%",
      type: "Manual",
      lastSync: "5 mins ago"
    },
  ];

  const recentActivity = [
    { type: "ASN", id: "ASN-2025-0089", status: "Received", time: "5 mins ago", customer: "Al Jazeera Trading" },
    { type: "Inspection", id: "INS-2025-0234", status: "Completed", time: "12 mins ago", customer: "Qatar Imports" },
    { type: "NCR", id: "NCR-2025-0045", status: "Pending", time: "18 mins ago", customer: "Gulf Trading Co" },
    { type: "Put-Away", id: "PWA-2025-0567", status: "In Progress", time: "22 mins ago", customer: "Doha Logistics" },
    { type: "GRN", id: "GRN-2025-0890", status: "Generated", time: "28 mins ago", customer: "Emirates Trading" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-2">Warehouse Inbound Operations</h1>
        <p className="text-gray-600">
          Integrated ASRS Management | EDI/XML Automation | QAR Currency
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        {shortcuts.map((shortcut, index) => {
          const Icon = shortcut.icon;
          const colorMap: Record<string, string> = {
            blue: "border-l-blue-600 bg-blue-50",
            green: "border-l-green-600 bg-green-50",
            purple: "border-l-purple-600 bg-purple-50",
            orange: "border-l-orange-600 bg-orange-50",
            indigo: "border-l-indigo-600 bg-indigo-50",
            teal: "border-l-teal-600 bg-teal-50",
            red: "border-l-red-600 bg-red-50",
            yellow: "border-l-yellow-600 bg-yellow-50",
          };
          
          return (
            <Card 
              key={index}
              className={`p-4 hover:shadow-lg transition-shadow cursor-pointer border-l-4 ${colorMap[shortcut.color]}`}
              onClick={() => {
                if (shortcut.action === "new") {
                  onNavigate("form", "warehouse", shortcut.docType, "new");
                } else {
                  onNavigate("list", "warehouse", shortcut.docType);
                }
              }}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 bg-${shortcut.color}-100 rounded`}>
                  <Icon className={`w-5 h-5 text-${shortcut.color}-600`} />
                </div>
                <span className="text-gray-700">{shortcut.label}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Key Metrics */}
      <div>
        <h2 className="text-gray-900 mb-4">Inbound Process Metrics</h2>
        <div className="grid grid-cols-4 gap-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index} className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">{metric.name}</span>
                  <Icon className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-gray-900">{metric.value}</div>
                  <div className={`text-${metric.trend.startsWith('+') ? 'green' : metric.trend.startsWith('-') ? 'red' : 'gray'}-600`}>
                    {metric.trend}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* ASRS System Status */}
      <div>
        <h2 className="text-gray-900 mb-4">ASRS System Status</h2>
        <div className="grid grid-cols-3 gap-4">
          {asrsStatus.map((asrs, index) => (
            <Card key={index} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-gray-900 mb-1">{asrs.name}</h3>
                  <p className="text-gray-500">{asrs.location}</p>
                </div>
                <Badge variant={asrs.status === "Active" ? "default" : "secondary"}>
                  {asrs.status}
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Type:</span>
                  <span className="text-gray-900">{asrs.type}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Capacity:</span>
                  <span className="text-gray-900">{asrs.containers}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Utilization:</span>
                  <span className="text-gray-900">{asrs.utilization}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Last Sync:</span>
                  <span className="text-gray-900">{asrs.lastSync}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600"
                    style={{ width: asrs.utilization }}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-gray-900 mb-4">Recent Inbound Activity</h2>
        <Card>
          <div className="divide-y">
            {recentActivity.map((activity, index) => (
              <div 
                key={index}
                className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-gray-900">{activity.id}</div>
                    <div className="text-gray-500">{activity.type} - {activity.customer}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={
                    activity.status === "Completed" || activity.status === "Generated" ? "default" :
                    activity.status === "Pending" ? "outline" : "secondary"
                  }>
                    {activity.status}
                  </Badge>
                  <span className="text-gray-500">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Integration Status */}
      <div>
        <h2 className="text-gray-900 mb-4">System Integration Status</h2>
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">EDI/API Connections</h3>
              <Badge>6 Active</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Sieger WMS</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-600">Connected</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Nova Tracking</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-600">Connected</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">BMS System</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-600">Connected</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Customer EDI (XML)</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-600">Active</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Automation Health</h3>
              <Badge variant="default">Optimal</Badge>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600">ASN Auto-Processing</span>
                  <span className="text-gray-900">98%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{ width: "98%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600">Barcode Scan Accuracy</span>
                  <span className="text-gray-900">99.7%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{ width: "99.7%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600">ASRS Sync Rate</span>
                  <span className="text-gray-900">97.5%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{ width: "97.5%" }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
