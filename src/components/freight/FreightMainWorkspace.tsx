import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Ship,
  Anchor,
  ArrowRight,
  TrendingUp,
  Package,
  Plane,
  FileText,
  DollarSign,
  Truck,
  TrendingDown,
  AlertTriangle
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface FreightMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function FreightMainWorkspace({ onNavigate }: FreightMainWorkspaceProps) {
  // Dashboard data
  const monthlyRevenue = [
    { month: "Jun", revenue: 4340000 },
    { month: "Jul", revenue: 4800000 },
    { month: "Aug", revenue: 5230000 },
    { month: "Sep", revenue: 5700000 },
    { month: "Oct", revenue: 6340000 },
    { month: "Nov", revenue: 6900000 },
  ];

  const modeBreakdown = [
    { mode: "Sea", count: 145 },
    { mode: "Air", count: 89 },
    { mode: "Land", count: 56 },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Freight Forwarding Operations</h1>
        <p className="text-gray-600">
          Complete freight management for Air, Sea, and Land transportation - Export & Import services with "anybody can sell anything" philosophy
        </p>
      </div>

      {/* Quick Stats Dashboard */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Monthly Revenue</div>
          <div className="text-gray-900 mb-1">QAR 6.90M</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+8.8%</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Active Shipments</div>
          <div className="text-gray-900 mb-1">290 jobs</div>
          <div className="text-gray-600">171 in progress</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Open Inquiries</div>
          <div className="text-gray-900 mb-1">48</div>
          <div className="text-yellow-600">Awaiting quotes</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">On-Time Delivery</div>
          <div className="text-gray-900 mb-1">92.5%</div>
          <div className="text-green-600">Excellent</div>
        </Card>

        <Card className="p-5 bg-red-50 border-red-200">
          <div className="text-gray-700 mb-2">Urgent Actions</div>
          <div className="text-gray-900 mb-1">4 alerts</div>
          <div className="text-red-600">Needs attention</div>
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
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4 text-center">
            <div>
              <div className="text-gray-600">6-Month Total</div>
              <div className="text-gray-900">QAR 33.4M</div>
            </div>
            <div>
              <div className="text-gray-600">Monthly Avg</div>
              <div className="text-gray-900">QAR 5.57M</div>
            </div>
            <div>
              <div className="text-gray-600">Growth</div>
              <div className="text-green-600 flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +58.9%
              </div>
            </div>
          </div>
        </Card>

        {/* Mode Distribution */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Shipments by Mode</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={modeBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mode" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" name="Shipments" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Sea Freight</span>
              <span className="text-gray-900">145 (50.0%)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Air Freight</span>
              <span className="text-gray-900">89 (30.7%)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Land Transport</span>
              <span className="text-gray-900">56 (19.3%)</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Operation Cards */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Export Freight Forwarding */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-600"
          onClick={() => onNavigate("workspace", "freight-export")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Ship className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Export Freight Forwarding</h3>
              <p className="text-sm text-gray-500">Outbound Cargo Management</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Complete export process from inquiry to delivery - Air, Sea, Land freight and Aero Mobility (Personal Effects)
          </p>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
              <span>Inquiry → Quotation → Job Creation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
              <span>Documentation, Booking & Customs Clearance</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
              <span>Transport, Insurance & Shipment Dispatch</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
              <span>Pre-Alert & Financial Closure</span>
            </div>
          </div>
          <div className="flex items-center text-blue-600 text-sm font-medium">
            View Export Process
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>

        {/* Import Freight Forwarding */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-600"
          onClick={() => onNavigate("workspace", "freight-import")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Anchor className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Import Freight Forwarding</h3>
              <p className="text-sm text-gray-500">Inbound Cargo Management</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Complete import process from pre-alert to final delivery - Air, Sea, and Land freight operations
          </p>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
              <span>Inquiry → Rate Request → Quotation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
              <span>Routing Order & Job Creation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
              <span>Customs Clearance & Transportation</span>
            </div>
            <div className="text-xs text-gray-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
              <span>Warehouse & Delivery to Customer</span>
            </div>
          </div>
          <div className="flex items-center text-green-600 text-sm font-medium">
            View Import Process
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>
      </div>

      {/* Transport Modes */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Freight Forwarding Services</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Plane className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-medium text-gray-900">Air Freight</h4>
            </div>
            <p className="text-xs text-gray-600">
              Time-sensitive and high-value cargo through international airline networks
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Ship className="w-5 h-5 text-green-600" />
              <h4 className="text-sm font-medium text-gray-900">Sea Freight</h4>
            </div>
            <p className="text-xs text-gray-600">
              Containerized, consolidated, and bulk shipments through global shipping lines
            </p>
          </div>

          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-orange-600" />
              <h4 className="text-sm font-medium text-gray-900">Land Freight</h4>
            </div>
            <p className="text-xs text-gray-600">
              GCC and regional cross-border movements (FTL & LTL) through Abu Samra border
            </p>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Plane className="w-5 h-5 text-purple-600" />
              <h4 className="text-sm font-medium text-gray-900">Aero Mobility</h4>
            </div>
            <p className="text-xs text-gray-600">
              Personal effects and household goods relocation (Export only)
            </p>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-3">
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("form", "freight", "Export-Inquiry", "new")}
          >
            <FileText className="w-4 h-4 mr-2" />
            New Export Inquiry
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("form", "freight", "Import-Inquiry", "new")}
          >
            <FileText className="w-4 h-4 mr-2" />
            New Import Inquiry
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("list", "freight", "Export-Jobs")}
          >
            <Ship className="w-4 h-4 mr-2" />
            View Export Jobs
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("list", "freight", "Import-Jobs")}
          >
            <Anchor className="w-4 h-4 mr-2" />
            View Import Jobs
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("list", "freight", "Quotations")}
          >
            <DollarSign className="w-4 h-4 mr-2" />
            All Quotations
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("report", "freight", "Freight-Performance")}
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Performance Report
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent Freight Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Ship className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Export Job EXP-2025-0234 dispatched</div>
                <div className="text-xs text-gray-500">Sea Freight | Hamad Port → Singapore | Container TCLU1234567</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Dispatched</Badge>
              <span className="text-xs text-gray-500">2 hours ago</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("form", "freight", "Export-Jobs", "EXP-2025-0234")}>
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <Anchor className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Import Job IMP-2025-0456 cleared customs</div>
                <div className="text-xs text-gray-500">Air Freight | Dubai → Doha | AWB 176-12345678</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Cleared</Badge>
              <span className="text-xs text-gray-500">4 hours ago</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("form", "freight", "Import-Jobs", "IMP-2025-0456")}>
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <FileText className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Quotation QTN-2025-0789 approved by customer</div>
                <div className="text-xs text-gray-500">Export Inquiry ENQ-2025-0234 → Ready for job creation</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Approved</Badge>
              <span className="text-xs text-gray-500">6 hours ago</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("form", "freight", "Quotations", "QTN-2025-0789")}>
                View
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}