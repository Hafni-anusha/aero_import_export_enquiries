import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Plane,
  Package,
  ArrowRight,
  TrendingUp,
  FileText,
  DollarSign,
  Users,
  CheckCircle,
  ClipboardList,
  Home,
  Ship,
  MapPin,
  AlertCircle
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface MobilityMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function MobilityMainWorkspace({ onNavigate }: MobilityMainWorkspaceProps) {
  // Dashboard data
  const monthlyRevenue = [
    { month: "Jun", revenue: 285000 },
    { month: "Jul", revenue: 320000 },
    { month: "Aug", revenue: 298000 },
    { month: "Sep", revenue: 355000 },
    { month: "Oct", revenue: 410000 },
    { month: "Nov", revenue: 445000 },
  ];

  const serviceBreakdown = [
    { service: "HHG Export", count: 45 },
    { service: "HHG Import", count: 38 },
    { service: "Personal Effects", count: 27 },
  ];

  const destinationData = [
    { name: "Australia/NZ", value: 35, color: "#3b82f6" },
    { name: "Europe", value: 28, color: "#10b981" },
    { name: "Americas", value: 22, color: "#f59e0b" },
    { name: "Asia", value: 15, color: "#8b5cf6" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Aero Mobility - Personal Effects & Household Goods</h1>
        <p className="text-gray-600">
          Specialized relocation services for personal effects and household goods - Export & Import operations with comprehensive packing, survey, and delivery services
        </p>
      </div>

      {/* Quick Stats Dashboard */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Monthly Revenue</div>
          <div className="text-gray-900 mb-1">QAR 445K</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+8.5%</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Active Jobs</div>
          <div className="text-gray-900 mb-1">110 jobs</div>
          <div className="text-gray-600">67 in progress</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Open Inquiries</div>
          <div className="text-gray-900 mb-1">23</div>
          <div className="text-yellow-600">Awaiting survey</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Satisfaction Rate</div>
          <div className="text-gray-900 mb-1">96.8%</div>
          <div className="text-green-600">Excellent</div>
        </Card>

        <Card className="p-5 bg-orange-50 border-orange-200">
          <div className="text-gray-700 mb-2">Pending Surveys</div>
          <div className="text-gray-900 mb-1">8 scheduled</div>
          <div className="text-orange-600">This week</div>
        </Card>
      </div>

      {/* Dashboard Charts */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Revenue Trend */}
        <Card className="p-6 col-span-2">
          <h3 className="text-gray-900 mb-4">6-Month Revenue Trend (QAR)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
              <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4 text-center">
            <div>
              <div className="text-gray-600">6-Month Total</div>
              <div className="text-gray-900">QAR 2.11M</div>
            </div>
            <div>
              <div className="text-gray-600">Monthly Avg</div>
              <div className="text-gray-900">QAR 352K</div>
            </div>
            <div>
              <div className="text-gray-600">Growth</div>
              <div className="text-green-600 flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +56.1%
              </div>
            </div>
          </div>
        </Card>

        {/* Service Distribution */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Services by Type</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={serviceBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="service" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8b5cf6" name="Jobs" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">HHG Export</span>
              <span className="text-gray-900">45 (40.9%)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">HHG Import</span>
              <span className="text-gray-900">38 (34.5%)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Personal Effects</span>
              <span className="text-gray-900">27 (24.5%)</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Operation Cards */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Export Personal Effects */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-purple-600"
          onClick={() => onNavigate("workspace", "freight-export")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Plane className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Export Personal Effects</h3>
              <p className="text-sm text-gray-500">Outbound HHG & Personal Effects</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Complete export relocation services - Survey, Packing, Documentation, Shipment & Insurance for household goods
          </p>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
              <span>Inquiry → Survey Scheduling → Quotation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
              <span>Packing & Inventory (Mandatory)</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
              <span>Documentation, Customs & Shipment</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
              <span>Insurance & Delivery Coordination</span>
            </div>
          </div>
          <div className="flex gap-2 mb-3">
            <Button 
              size="sm"
              className="flex-1 bg-purple-600 hover:bg-purple-700"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate("form", "mobility", "Mobility-Inquiry", "new");
              }}
            >
              <Package className="w-4 h-4 mr-2" />
              New Export Inquiry
            </Button>
          </div>
          <div className="flex items-center text-purple-600 text-sm font-medium">
            View Export Operations
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>

        {/* Import Personal Effects */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-indigo-600"
          onClick={() => onNavigate("workspace", "freight-import")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Home className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Import Personal Effects</h3>
              <p className="text-sm text-gray-500">Inbound HHG & Personal Effects</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Complete import relocation services - Customs clearance, Final delivery, Unpacking & Installation services
          </p>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
              <span>Pre-Alert → Rate Request → Quotation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
              <span>Customs Clearance & Documentation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
              <span>Transport to Destination</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
              <span>Unpacking & Installation (Optional)</span>
            </div>
          </div>
          <div className="flex gap-2 mb-3">
            <Button 
              size="sm"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate("form", "mobility", "Mobility-Inquiry", "new");
              }}
            >
              <Home className="w-4 h-4 mr-2" />
              New Import Inquiry
            </Button>
          </div>
          <div className="flex items-center text-indigo-600 text-sm font-medium">
            View Import Operations
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>
      </div>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card 
          className="p-4 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onNavigate("list", "mobility", "Mobility-Inquiry")}
        >
          <div className="flex items-center gap-3 mb-2">
            <ClipboardList className="w-5 h-5 text-purple-600" />
            <h4 className="text-gray-900">Inquiries</h4>
          </div>
          <div className="text-gray-900 mb-1">23 open</div>
          <div className="text-xs text-gray-600">Awaiting response</div>
        </Card>

        <Card 
          className="p-4 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onNavigate("list", "mobility", "Mobility-Survey")}
        >
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h4 className="text-gray-900">Surveys</h4>
          </div>
          <div className="text-gray-900 mb-1">8 scheduled</div>
          <div className="text-xs text-gray-600">This week</div>
        </Card>

        <Card 
          className="p-4 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onNavigate("list", "mobility", "Mobility-Job")}
        >
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h4 className="text-gray-900">Active Jobs</h4>
          </div>
          <div className="text-gray-900 mb-1">110 total</div>
          <div className="text-xs text-gray-600">67 in progress</div>
        </Card>

        <Card 
          className="p-4 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onNavigate("report", "mobility", "Mobility-Performance-Report")}
        >
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <h4 className="text-gray-900">Performance</h4>
          </div>
          <div className="text-gray-900 mb-1">96.8%</div>
          <div className="text-xs text-gray-600">Customer satisfaction</div>
        </Card>
      </div>

      {/* Service Features */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Aero Mobility Service Features</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <ClipboardList className="w-5 h-5 text-purple-600" />
              <h4 className="text-sm font-medium text-gray-900">Survey Services</h4>
            </div>
            <p className="text-xs text-gray-600">
              Pre-move surveys to assess volume, packing requirements, and special handling needs
            </p>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-indigo-600" />
              <h4 className="text-sm font-medium text-gray-900">Packing Services</h4>
            </div>
            <p className="text-xs text-gray-600">
              Professional packing with inventory list, special crates for fragile items
            </p>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Ship className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-medium text-gray-900">Air/Sea Shipment</h4>
            </div>
            <p className="text-xs text-gray-600">
              Door-to-door service via air or sea freight with full tracking
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h4 className="text-sm font-medium text-gray-900">Insurance Coverage</h4>
            </div>
            <p className="text-xs text-gray-600">
              Comprehensive insurance options for household goods during transit
            </p>
          </div>
        </div>
      </Card>

      {/* Top Destinations */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Popular Destinations (Last 6 Months)</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={destinationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {destinationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-blue-500 rounded" />
              <div className="flex-1">
                <div className="text-sm text-gray-900">Australia & New Zealand</div>
                <div className="text-xs text-gray-600">Melbourne, Sydney, Auckland</div>
              </div>
              <div className="text-sm text-gray-900">35%</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded" />
              <div className="flex-1">
                <div className="text-sm text-gray-900">Europe</div>
                <div className="text-xs text-gray-600">London, Paris, Berlin</div>
              </div>
              <div className="text-sm text-gray-900">28%</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-amber-500 rounded" />
              <div className="flex-1">
                <div className="text-sm text-gray-900">Americas</div>
                <div className="text-xs text-gray-600">New York, Toronto, Houston</div>
              </div>
              <div className="text-sm text-gray-900">22%</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-purple-500 rounded" />
              <div className="flex-1">
                <div className="text-sm text-gray-900">Asia</div>
                <div className="text-xs text-gray-600">Singapore, Hong Kong, Manila</div>
              </div>
              <div className="text-sm text-gray-900">15%</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
