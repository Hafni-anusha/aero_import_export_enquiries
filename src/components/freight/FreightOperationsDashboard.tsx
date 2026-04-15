import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Ship, 
  Plane, 
  Truck, 
  Package, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  FileText,
  Users,
  DollarSign
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface FreightOperationsDashboardProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function FreightOperationsDashboard({ onNavigate }: FreightOperationsDashboardProps) {
  // Active shipments by stage
  const shipmentStages = [
    { stage: "Booking Confirmed", count: 23, color: "#3b82f6" },
    { stage: "Documentation", count: 34, color: "#8b5cf6" },
    { stage: "At Port/Terminal", count: 18, color: "#f59e0b" },
    { stage: "In Transit", count: 56, color: "#10b981" },
    { stage: "Customs Clearance", count: 28, color: "#ef4444" },
    { stage: "Ready for Delivery", count: 12, color: "#06b6d4" },
  ];

  // Weekly shipment volume
  const weeklyVolume = [
    { week: "Week 1", export: 38, import: 28 },
    { week: "Week 2", export: 42, import: 31 },
    { week: "Week 3", export: 45, import: 35 },
    { week: "Week 4", export: 43, import: 28 },
  ];

  // Active alerts
  const alerts = [
    { 
      id: "EXP-SEA-2025-0678", 
      type: "Delay", 
      severity: "Medium", 
      message: "Vessel delayed by 6 hours due to port congestion",
      customer: "Al-Khaleej Trading LLC"
    },
    { 
      id: "IMP-AIR-2025-0234", 
      type: "Documentation", 
      severity: "High", 
      message: "Missing commercial invoice - urgent action required",
      customer: "Qatar Manufacturing Co."
    },
    { 
      id: "EXP-LND-2025-0567", 
      type: "Customs", 
      severity: "Medium", 
      message: "Additional customs inspection requested",
      customer: "Al-Noor Trading"
    },
    { 
      id: "IMP-SEA-2025-0445", 
      type: "Payment", 
      severity: "Low", 
      message: "Pending freight charges payment",
      customer: "Tech Solutions Qatar"
    },
  ];

  // Pending actions
  const pendingActions = [
    { job: "EXP-AIR-2025-0456", action: "Generate Air Waybill", deadline: "Today", priority: "High" },
    { job: "IMP-SEA-2025-0789", action: "Submit Customs Declaration", deadline: "Today", priority: "High" },
    { job: "EXP-SEA-2025-0234", action: "Book Container", deadline: "Tomorrow", priority: "Medium" },
    { job: "IMP-LND-2025-0123", action: "Arrange Delivery", deadline: "Tomorrow", priority: "Medium" },
    { job: "EXP-LND-2025-0345", action: "Send Invoice", deadline: "2 days", priority: "Low" },
  ];

  // Recent activities
  const recentActivities = [
    { time: "10 mins ago", action: "Customs cleared", job: "EXP-LND-2025-0567", user: "Ahmed Al-Mansouri" },
    { time: "25 mins ago", action: "Documentation complete", job: "IMP-AIR-2025-0678", user: "Fatima Hassan" },
    { time: "1 hour ago", action: "Booking confirmed", job: "EXP-SEA-2025-0789", user: "Mohammed Al-Thani" },
    { time: "2 hours ago", action: "Shipment delivered", job: "IMP-SEA-2025-0334", user: "Ahmed Al-Mansouri" },
    { time: "3 hours ago", action: "In transit", job: "EXP-AIR-2025-0445", user: "Fatima Hassan" },
  ];

  // Performance metrics
  const todayMetrics = {
    newInquiries: 12,
    jobsCreated: 8,
    shipmentsDispatched: 15,
    deliveriesCompleted: 18,
    documentsProcessed: 34,
    customsCleared: 22,
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">Freight Operations Dashboard</h1>
        <p className="text-gray-600">Real-time operational status and performance monitoring</p>
      </div>

      {/* Today's Metrics */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <span className="text-gray-600">New Inquiries</span>
          </div>
          <div className="text-gray-900">{todayMetrics.newInquiries}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-purple-600" />
            <span className="text-gray-600">Jobs Created</span>
          </div>
          <div className="text-gray-900">{todayMetrics.jobsCreated}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Ship className="w-4 h-4 text-green-600" />
            <span className="text-gray-600">Dispatched</span>
          </div>
          <div className="text-gray-900">{todayMetrics.shipmentsDispatched}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span className="text-gray-600">Delivered</span>
          </div>
          <div className="text-gray-900">{todayMetrics.deliveriesCompleted}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-orange-600" />
            <span className="text-gray-600">Documents</span>
          </div>
          <div className="text-gray-900">{todayMetrics.documentsProcessed}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span className="text-gray-600">Customs Cleared</span>
          </div>
          <div className="text-gray-900">{todayMetrics.customsCleared}</div>
        </Card>
      </div>

      {/* Active Shipments & Alerts */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Shipment Stages */}
        <Card className="p-6 col-span-2">
          <h3 className="text-gray-900 mb-4">Active Shipments by Stage (171 total)</h3>
          <div className="space-y-3">
            {shipmentStages.map((stage, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-40 text-gray-700">{stage.stage}</div>
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="h-3 rounded-full" 
                      style={{ 
                        width: `${(stage.count / 171) * 100}%`,
                        backgroundColor: stage.color
                      }}
                    />
                  </div>
                </div>
                <div className="w-16 text-right">
                  <span className="text-gray-900">{stage.count}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate("list", "freight", "jobs")}
                >
                  View
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
              <div>
                <div className="text-gray-600">Total Active Jobs</div>
                <div className="text-gray-900">171</div>
              </div>
              <Ship className="w-8 h-8 text-blue-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded">
              <div>
                <div className="text-gray-600">On-Time Performance</div>
                <div className="text-gray-900">92.5%</div>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
              <div>
                <div className="text-gray-600">Pending Actions</div>
                <div className="text-gray-900">38</div>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-red-50 rounded">
              <div>
                <div className="text-gray-600">Active Alerts</div>
                <div className="text-gray-900">4</div>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly Volume & Mode Distribution */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Weekly Shipment Volume (Nov 2025)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyVolume}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="export" fill="#3b82f6" name="Export" />
              <Bar dataKey="import" fill="#10b981" name="Import" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Transport Mode Distribution</h3>
          <div className="space-y-4 mt-8">
            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <Ship className="w-8 h-8 text-blue-600" />
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-900">Sea Freight</span>
                  <span className="text-gray-900">145 shipments (50.0%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "50%" }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <Plane className="w-8 h-8 text-green-600" />
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-900">Air Freight</span>
                  <span className="text-gray-900">89 shipments (30.7%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: "30.7%" }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <Truck className="w-8 h-8 text-orange-600" />
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-900">Land Transport</span>
                  <span className="text-gray-900">56 shipments (19.3%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: "19.3%" }} />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Alerts & Pending Actions */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Active Alerts */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Active Alerts</h3>
          <div className="space-y-3">
            {alerts.map((alert, idx) => (
              <div key={idx} className={`p-3 border-l-4 rounded ${
                alert.severity === "High" ? "border-red-500 bg-red-50" :
                alert.severity === "Medium" ? "border-yellow-500 bg-yellow-50" :
                "border-blue-500 bg-blue-50"
              }`}>
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={`w-4 h-4 ${
                      alert.severity === "High" ? "text-red-600" :
                      alert.severity === "Medium" ? "text-yellow-600" :
                      "text-blue-600"
                    }`} />
                    <span className="text-gray-900">{alert.id}</span>
                  </div>
                  <Badge variant={
                    alert.severity === "High" ? "destructive" :
                    alert.severity === "Medium" ? "secondary" :
                    "outline"
                  }>
                    {alert.severity}
                  </Badge>
                </div>
                <div className="text-gray-700 ml-6">{alert.message}</div>
                <div className="text-gray-600 ml-6 mt-1">{alert.customer}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Pending Actions */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Pending Actions (Today & Tomorrow)</h3>
          <div className="space-y-2">
            {pendingActions.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-900">{item.job}</span>
                    <Badge variant={
                      item.priority === "High" ? "destructive" :
                      item.priority === "Medium" ? "secondary" :
                      "outline"
                    }>
                      {item.priority}
                    </Badge>
                  </div>
                  <div className="text-gray-600">{item.action}</div>
                  <div className="text-gray-500 flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {item.deadline}
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Take Action
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent Activities</h3>
        <div className="space-y-3">
          {recentActivities.map((activity, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 border-b last:border-b-0 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <div>
                  <div className="text-gray-900">{activity.action}</div>
                  <div className="text-gray-600">{activity.job}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-gray-600">{activity.time}</div>
                <div className="text-gray-500">{activity.user}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
