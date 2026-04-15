import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Plus, FileText, List, Package, TrendingUp, 
  Clock, CheckCircle, Truck, Scan, ClipboardCheck,
  AlertCircle, Send, Box, Users
} from "lucide-react";

interface WarehouseOutboundWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function WarehouseOutboundWorkspace({ onNavigate }: WarehouseOutboundWorkspaceProps) {
  const shortcuts = [
    { label: "New Customer Order", icon: Plus, docType: "Customer-Order", action: "new", color: "blue" },
    { label: "Stock Pre-Allocation", icon: ClipboardCheck, docType: "Stock-Preallocation", action: "list", color: "green" },
    { label: "Pick List", icon: Scan, docType: "Pick-List", action: "list", color: "purple" },
    { label: "Load Consolidation", icon: Box, docType: "Load-Consolidation", action: "list", color: "orange" },
    { label: "Delivery Orders", icon: Truck, docType: "Delivery-Order", action: "list", color: "indigo" },
    { label: "Dispatch", icon: Send, docType: "Goods-Dispatch", action: "list", color: "teal" },
    { label: "Internal Transfer", icon: Package, docType: "Internal-Transfer", action: "list", color: "cyan" },
    { label: "Accountability", icon: Users, docType: "Accountability", action: "report", color: "pink" },
  ];

  const metrics = [
    { name: "Pending Orders", value: "18", icon: Clock, trend: "+4", color: "yellow" },
    { name: "Picking Today", value: "32", icon: Scan, trend: "+8", color: "blue" },
    { name: "Ready for Dispatch", value: "12", icon: CheckCircle, trend: "+3", color: "green" },
    { name: "In Transit", value: "27", icon: Truck, trend: "+6", color: "indigo" },
    { name: "10-Hour Commits", value: "8", icon: Clock, trend: "+2", color: "orange" },
    { name: "Internal Transfers", value: "15", icon: Package, trend: "+5", color: "cyan" },
    { name: "Pick Accuracy", value: "99.2%", icon: TrendingUp, trend: "+0.3%", color: "green" },
    { name: "On-Time Delivery", value: "97.8%", icon: CheckCircle, trend: "+1.2%", color: "green" },
  ];

  const allocationMethods = [
    { 
      method: "FIFO (First In, First Out)", 
      orders: 45, 
      description: "Oldest stock dispatched first",
      icon: "📦→"
    },
    { 
      method: "FEFO (First Expired, First Out)", 
      orders: 23, 
      description: "Earliest expiry dispatched first",
      icon: "📅→"
    },
    { 
      method: "LIFO (Last In, First Out)", 
      orders: 12, 
      description: "Newest stock dispatched first",
      icon: "←📦"
    },
  ];

  const recentActivity = [
    { type: "Order", id: "ORD-2025-0234", status: "Pre-Allocated", time: "3 mins ago", customer: "Al Jazeera Trading", method: "FIFO" },
    { type: "Pick", id: "PICK-2025-0456", status: "In Progress", time: "8 mins ago", customer: "Qatar Imports", items: "12" },
    { type: "Dispatch", id: "DISP-2025-0089", status: "Dispatched", time: "15 mins ago", customer: "Gulf Trading Co", truck: "TRK-045" },
    { type: "Transfer", id: "ITR-2025-0123", status: "Completed", time: "22 mins ago", from: "A1", to: "B2" },
    { type: "Delivery", id: "DEL-2025-0678", status: "Delivered", time: "35 mins ago", customer: "Doha Logistics", proof: "Signed" },
  ];

  const deliveryCommitments = [
    { customer: "Emirates Trading", orders: 3, commitment: "10 hours", remaining: "6h 45m", status: "on-track" },
    { customer: "Qatar Steel", orders: 2, commitment: "Next Day", remaining: "18h 30m", status: "on-track" },
    { customer: "Gulf Petrochemicals", orders: 1, commitment: "10 hours", remaining: "2h 15m", status: "urgent" },
    { customer: "Doha Construction", orders: 4, commitment: "Next Day", remaining: "22h 10m", status: "on-track" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-2">Warehouse Outbound Operations</h1>
        <p className="text-gray-600">
          FIFO/FEFO/LIFO Stock Allocation | 10-Hour Commitment | Real-Time Tracking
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
            cyan: "border-l-cyan-600 bg-cyan-50",
            pink: "border-l-pink-600 bg-pink-50",
          };
          
          return (
            <Card 
              key={index}
              className={`p-4 hover:shadow-lg transition-shadow cursor-pointer border-l-4 ${colorMap[shortcut.color]}`}
              onClick={() => {
                if (shortcut.action === "new") {
                  onNavigate("form", "warehouse", shortcut.docType, "new");
                } else if (shortcut.action === "report") {
                  onNavigate("report", "warehouse", shortcut.docType);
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
        <h2 className="text-gray-900 mb-4">Outbound Process Metrics</h2>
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

      {/* Stock Allocation Methods */}
      <div>
        <h2 className="text-gray-900 mb-4">Stock Allocation Methods (Active Orders)</h2>
        <div className="grid grid-cols-3 gap-4">
          {allocationMethods.map((method, index) => (
            <Card key={index} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl">{method.icon}</div>
                <div>
                  <h3 className="text-gray-900">{method.method}</h3>
                  <p className="text-gray-500">{method.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Active Orders:</span>
                <Badge variant="default">{method.orders}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Delivery Commitments */}
      <div>
        <h2 className="text-gray-900 mb-4">Delivery Commitments (Time-Critical)</h2>
        <Card>
          <div className="divide-y">
            {deliveryCommitments.map((commitment, index) => (
              <div 
                key={index}
                className="p-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded flex items-center justify-center ${
                    commitment.status === 'urgent' ? 'bg-red-100' : 'bg-green-100'
                  }`}>
                    <Clock className={`w-6 h-6 ${
                      commitment.status === 'urgent' ? 'text-red-600' : 'text-green-600'
                    }`} />
                  </div>
                  <div>
                    <div className="text-gray-900">{commitment.customer}</div>
                    <div className="text-gray-500">{commitment.orders} orders | {commitment.commitment} delivery</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-gray-600">Time Remaining</div>
                    <div className={`${
                      commitment.status === 'urgent' ? 'text-red-600' : 'text-gray-900'
                    }`}>
                      {commitment.remaining}
                    </div>
                  </div>
                  <Badge variant={commitment.status === 'urgent' ? 'destructive' : 'default'}>
                    {commitment.status === 'urgent' ? 'Urgent' : 'On Track'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-gray-900 mb-4">Recent Outbound Activity</h2>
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
                    <div className="text-gray-500">
                      {activity.type} - {activity.customer || `${activity.from} → ${activity.to}`}
                      {activity.method && ` | ${activity.method}`}
                      {activity.items && ` | ${activity.items} items`}
                      {activity.truck && ` | ${activity.truck}`}
                      {activity.proof && ` | ${activity.proof}`}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={
                    activity.status === "Completed" || activity.status === "Delivered" || activity.status === "Dispatched" ? "default" :
                    activity.status === "In Progress" || activity.status === "Pre-Allocated" ? "secondary" : "outline"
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

      {/* Process Efficiency */}
      <div>
        <h2 className="text-gray-900 mb-4">Process Efficiency & Accountability</h2>
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Pick Accuracy by Operator</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Ahmed Al-Thani</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-600" style={{ width: "99.5%" }} />
                  </div>
                  <span className="text-gray-900">99.5%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Mohammed Hassan</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-600" style={{ width: "98.8%" }} />
                  </div>
                  <span className="text-gray-900">98.8%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Fatima Al-Kuwari</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-600" style={{ width: "99.8%" }} />
                  </div>
                  <span className="text-gray-900">99.8%</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Today's Performance</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Orders Processed:</span>
                <span className="text-gray-900">47 orders</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Items Picked:</span>
                <span className="text-gray-900">1,234 items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg Pick Time:</span>
                <span className="text-gray-900">2.3 mins/item</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Mispicks:</span>
                <span className="text-red-600">3 items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Damaged Items:</span>
                <span className="text-yellow-600">1 item</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
