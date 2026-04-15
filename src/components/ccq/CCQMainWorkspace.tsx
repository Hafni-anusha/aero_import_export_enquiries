import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { 
  Package, 
  Store, 
  Car, 
  Users, 
  FileText, 
  DollarSign, 
  BarChart3,
  Thermometer,
  Grid3x3,
  ShoppingBag,
  Building2,
  ClipboardList,
  TrendingUp,
  Calendar,
  Shield,
  TrendingDown,
  AlertTriangle
} from "lucide-react";
import { Badge } from "../ui/badge";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface CCQMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CCQMainWorkspace({ onNavigate }: CCQMainWorkspaceProps) {
  // Dashboard data
  const monthlyRevenue = [
    { month: "Jun", revenue: 280000 },
    { month: "Jul", revenue: 302000 },
    { month: "Aug", revenue: 321000 },
    { month: "Sep", revenue: 345000 },
    { month: "Oct", revenue: 372000 },
    { month: "Nov", revenue: 394000 },
  ];

  const occupancyByType = [
    { name: "Self Storage", value: 82, color: "#3b82f6" },
    { name: "Commercial", value: 92, color: "#10b981" },
    { name: "Vehicle", value: 80, color: "#f59e0b" },
  ];

  const customerSegments = [
    { segment: "Residential", count: 156 },
    { segment: "Commercial", count: 89 },
    { segment: "Corporate", count: 67 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">CCQ - Container City Qatar</h1>
        <p className="text-gray-600">Complete real estate management for self-storage and commercial container units</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-600">Total Containers</span>
          </div>
          <div className="text-gray-900">245</div>
          <div className="text-green-600 mt-1">198 Active</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-gray-600">Occupancy Rate</span>
          </div>
          <div className="text-gray-900">80.8%</div>
          <div className="text-green-600 mt-1">+5.2% this month</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 rounded">
              <Users className="w-5 h-5 text-yellow-600" />
            </div>
            <span className="text-gray-600">Active Customers</span>
          </div>
          <div className="text-gray-900">312</div>
          <div className="text-blue-600 mt-1">156 Residential</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded">
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-gray-600">Monthly Revenue</span>
          </div>
          <div className="text-gray-900">QAR 456K</div>
          <div className="text-green-600 mt-1">+12.3% growth</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 rounded">
              <Car className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-gray-600">Vehicle Storage</span>
          </div>
          <div className="text-gray-900">89 vehicles</div>
          <div className="text-green-600 mt-1">45 Long-term</div>
        </Card>
      </div>

      {/* Dashboard Analytics */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Monthly Revenue Trend */}
        <Card className="p-6 col-span-2">
          <h3 className="text-gray-900 mb-4">Monthly Revenue Trend (QAR)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-gray-600">6-Month Total</div>
              <div className="text-gray-900">QAR 2.01M</div>
            </div>
            <div>
              <div className="text-gray-600">Avg. Monthly</div>
              <div className="text-gray-900">QAR 335K</div>
            </div>
            <div>
              <div className="text-gray-600">Growth Rate</div>
              <div className="text-green-600 flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +12.3%
              </div>
            </div>
          </div>
        </Card>

        {/* Occupancy by Type */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Occupancy by Type</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={occupancyByType} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis type="category" dataKey="name" width={100} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {occupancyByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {occupancyByType.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Metrics & Alerts */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Collection Rate</span>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-gray-900">94.0%</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-green-600 h-2 rounded-full" style={{ width: "94%" }} />
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Renewal Rate</span>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-gray-900">87.5%</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-green-600 h-2 rounded-full" style={{ width: "87.5%" }} />
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Avg Lease Duration</span>
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-gray-900">14.2 months</div>
          <div className="text-gray-600 mt-1">Long-term focus</div>
        </Card>

        <Card className="p-5 bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">Pending Renewals</span>
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-gray-900">3 contracts</div>
          <div className="text-yellow-600 mt-1">Action required</div>
        </Card>
      </div>

      {/* Main Section Tabs */}
      <div className="grid grid-cols-3 gap-6">
        {/* Self-Storage Management */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Self-Storage Management</h2>
              <p className="text-gray-600">20ft & 40ft containers with AC/Non-AC options</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Standard Storage (Non-AC)</span>
              <Badge variant="outline">124 units</Badge>
            </div>
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Climate-Controlled (AC)</span>
              <Badge variant="outline">67 units</Badge>
            </div>
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Vehicle Storage</span>
              <Badge variant="outline">54 units</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Container-Unit")}
            >
              <Grid3x3 className="w-4 h-4 mr-2" />
              View All Units
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Storage-Lease")}
            >
              <FileText className="w-4 h-4 mr-2" />
              Active Leases
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Vehicle-Storage")}
            >
              <Car className="w-4 h-4 mr-2" />
              Vehicle Storage
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Climate-Monitor")}
            >
              <Thermometer className="w-4 h-4 mr-2" />
              Climate Control
            </Button>
          </div>
        </Card>

        {/* Commercial Units */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Store className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Commercial Units</h2>
              <p className="text-gray-600">Shops, offices, pharmacies & service centers</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Retail Shops</span>
              <Badge variant="outline">28 units</Badge>
            </div>
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Offices</span>
              <Badge variant="outline">15 units</Badge>
            </div>
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Pharmacies & Services</span>
              <Badge variant="outline">12 units</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Commercial-Unit")}
            >
              <Store className="w-4 h-4 mr-2" />
              View All Units
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Commercial-Lease")}
            >
              <FileText className="w-4 h-4 mr-2" />
              Active Leases
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Tenant-Business")}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Tenant Businesses
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Business-License")}
            >
              <Shield className="w-4 h-4 mr-2" />
              Licenses
            </Button>
          </div>
        </Card>

        {/* Customer Management */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Users className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Customer Management</h2>
              <p className="text-gray-600">Residential, commercial & corporate clients</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Residential Customers</span>
              <Badge variant="outline">156 active</Badge>
            </div>
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Commercial Customers</span>
              <Badge variant="outline">89 active</Badge>
            </div>
            <div className="flex justify-between text-gray-600 p-2 bg-gray-50 rounded">
              <span>Corporate Clients</span>
              <Badge variant="outline">67 active</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Customer-CCQ")}
            >
              <Users className="w-4 h-4 mr-2" />
              All Customers
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Lead-CCQ")}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Leads
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Customer-Inquiry")}
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              Inquiries
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Site-Visit")}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Site Visits
            </Button>
          </div>
        </Card>
      </div>

      {/* Financial & Contract Management */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        {/* Contract & Lease Management */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Contract & Lease Management</h2>
              <p className="text-gray-600">Flexible rental agreements & contract tracking</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Contract-CCQ")}
            >
              <FileText className="w-4 h-4 mr-2" />
              All Contracts
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Renewal-Notice")}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Renewals
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Termination-Request")}
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              Terminations
            </Button>
          </div>
        </Card>

        {/* Financial Management */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Financial Management</h2>
              <p className="text-gray-600">Revenue tracking, invoicing & payments</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Invoice-CCQ")}
            >
              <FileText className="w-4 h-4 mr-2" />
              Invoices
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Payment-CCQ")}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Payments
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Pricing-Tier")}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Pricing
            </Button>
          </div>
        </Card>
      </div>

      {/* Operations & Maintenance */}
      <div className="grid grid-cols-3 gap-6 mt-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <Building2 className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Operations</h2>
              <p className="text-gray-600">Maintenance & facility management</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Maintenance-Request")}
            >
              Maintenance
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Security-Log")}
            >
              Security
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-indigo-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Reports & Analytics</h2>
              <p className="text-gray-600">Business insights & performance</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "ccq", "Occupancy-Report")}
            >
              Occupancy
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "ccq", "Revenue-Report")}
            >
              Revenue
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Marketing & Sales</h2>
              <p className="text-gray-600">Promotions & customer acquisition</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Promotion-Campaign")}
            >
              Campaigns
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "ccq", "Referral-Program")}
            >
              Referrals
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}