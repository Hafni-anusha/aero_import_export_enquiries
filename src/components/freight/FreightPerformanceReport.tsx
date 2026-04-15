import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Download, Filter, Calendar, TrendingUp, TrendingDown, Ship, Plane, Truck } from "lucide-react";
import { Badge } from "../ui/badge";
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface FreightPerformanceReportProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function FreightPerformanceReport({ onNavigate }: FreightPerformanceReportProps) {
  // Monthly performance data
  const monthlyPerformance = [
    { month: "Jun", export: 2450000, import: 1890000, total: 4340000 },
    { month: "Jul", export: 2680000, import: 2120000, total: 4800000 },
    { month: "Aug", export: 2890000, import: 2340000, total: 5230000 },
    { month: "Sep", export: 3120000, import: 2580000, total: 5700000 },
    { month: "Oct", export: 3450000, import: 2890000, total: 6340000 },
    { month: "Nov", export: 3780000, import: 3120000, total: 6900000 },
  ];

  // Mode distribution
  const modeDistribution = [
    { mode: "Sea Freight", shipments: 145, revenue: 4230000, percentage: 61.3, color: "#3b82f6" },
    { mode: "Air Freight", shipments: 89, revenue: 1890000, percentage: 27.4, color: "#10b981" },
    { mode: "Land Transport", shipments: 56, revenue: 780000, percentage: 11.3, color: "#f59e0b" },
  ];

  // Export vs Import breakdown
  const exportImportData = [
    { name: "Export", value: 3780000, count: 168, percentage: 54.8, color: "#3b82f6" },
    { name: "Import", value: 3120000, count: 122, percentage: 45.2, color: "#10b981" },
  ];

  // Top customers
  const topCustomers = [
    { name: "Tech Solutions Qatar", shipments: 24, revenue: 892000, avgValue: 37167, trend: "+15.2%" },
    { name: "Global Pharma Qatar", shipments: 18, revenue: 756000, avgValue: 42000, trend: "+12.8%" },
    { name: "Qatar Manufacturing Co.", shipments: 15, revenue: 678000, avgValue: 45200, trend: "+18.5%" },
    { name: "Al-Khaleej Trading LLC", shipments: 22, revenue: 634000, avgValue: 28818, trend: "+8.3%" },
    { name: "Qatar Foods International", shipments: 16, revenue: 589000, avgValue: 36813, trend: "+22.1%" },
  ];

  // Service type performance
  const servicePerformance = [
    { service: "FCL (20ft)", count: 78, revenue: 1560000, margin: 18.5 },
    { service: "FCL (40ft)", count: 67, revenue: 2680000, margin: 22.3 },
    { service: "LCL", count: 45, revenue: 567000, margin: 15.2 },
    { service: "Air General", count: 56, revenue: 1120000, margin: 25.8 },
    { service: "Air Express", count: 33, revenue: 770000, margin: 28.4 },
    { service: "FTL Road", count: 41, revenue: 615000, margin: 16.7 },
    { service: "LTL Road", count: 15, revenue: 165000, margin: 12.3 },
  ];

  // Origin/Destination analysis
  const topLanes = [
    { lane: "Qatar → UAE", shipments: 78, revenue: 1450000, mode: "Sea/Land" },
    { lane: "Qatar → Saudi Arabia", shipments: 56, revenue: 890000, mode: "Land" },
    { lane: "Qatar → Europe", shipments: 34, revenue: 1240000, mode: "Air/Sea" },
    { lane: "Qatar → Asia", shipments: 45, revenue: 1680000, mode: "Sea/Air" },
    { lane: "Europe → Qatar", shipments: 42, revenue: 1120000, mode: "Air/Sea" },
    { lane: "Asia → Qatar", shipments: 38, revenue: 980000, mode: "Sea" },
    { lane: "USA → Qatar", shipments: 18, revenue: 540000, mode: "Air" },
  ];

  // Status breakdown
  const statusData = [
    { status: "Active Jobs", count: 87, percentage: 30.0 },
    { status: "Pending Documentation", count: 34, percentage: 11.7 },
    { status: "In Transit", count: 56, percentage: 19.3 },
    { status: "Customs Clearance", count: 28, percentage: 9.7 },
    { status: "Delivered", count: 85, percentage: 29.3 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">Freight Forwarding Performance Report</h1>
          <p className="text-gray-600">Comprehensive analysis of freight operations, revenue, and customer performance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Nov 2025
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Monthly Revenue</div>
          <div className="text-gray-900 mb-1">QAR 6.90M</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+8.8% vs Oct</span>
          </div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Total Shipments</div>
          <div className="text-gray-900 mb-1">290 jobs</div>
          <div className="text-gray-600">168 Export / 122 Import</div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Avg Revenue/Shipment</div>
          <div className="text-gray-900 mb-1">QAR 23,793</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+4.2%</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">On-Time Delivery</div>
          <div className="text-gray-900 mb-1">92.5%</div>
          <div className="text-green-600">Excellent performance</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Active Customers</div>
          <div className="text-gray-900 mb-1">142 clients</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+12 new</span>
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Monthly Revenue Trend */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">6-Month Revenue Trend (QAR)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
              <Legend />
              <Area type="monotone" dataKey="export" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="Export" />
              <Area type="monotone" dataKey="import" stackId="1" stroke="#10b981" fill="#10b981" name="Import" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4 text-center">
            <div>
              <div className="text-gray-900">QAR 33.4M</div>
              <div className="text-gray-600">6-Month Total</div>
            </div>
            <div>
              <div className="text-gray-900">QAR 5.57M</div>
              <div className="text-gray-600">Monthly Avg</div>
            </div>
            <div>
              <div className="text-green-600 flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +58.9%
              </div>
              <div className="text-gray-600">Growth Rate</div>
            </div>
          </div>
        </Card>

        {/* Mode Distribution */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Revenue by Transport Mode</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={modeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ mode, percentage }) => `${mode.split(' ')[0]}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="revenue"
              >
                {modeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {modeDistribution.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-gray-900">{item.shipments}</div>
                <div className="text-gray-600">{item.mode}</div>
                <div className="text-gray-500">QAR {(item.revenue / 1000).toFixed(0)}K</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Export vs Import Analysis */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Export vs Import Breakdown</h3>
          <div className="space-y-4">
            {exportImportData.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-900">QAR {(item.value / 1000).toFixed(0)}K</span>
                    <span className="text-gray-600 ml-2">({item.count} jobs)</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="h-3 rounded-full" 
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
                <div className="text-gray-600 text-right mt-1">{item.percentage}%</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between">
              <span className="text-gray-900">Total Revenue</span>
              <span className="text-gray-900">QAR 6.90M</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-gray-900">Total Shipments</span>
              <span className="text-gray-900">290 jobs</span>
            </div>
          </div>
        </Card>

        {/* Service Type Performance */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Service Type Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={servicePerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="service" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top Customers */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Top 5 Customers by Revenue</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-700">Customer Name</th>
              <th className="text-right py-3 text-gray-700">Shipments</th>
              <th className="text-right py-3 text-gray-700">Total Revenue</th>
              <th className="text-right py-3 text-gray-700">Avg Value/Shipment</th>
              <th className="text-right py-3 text-gray-700">Growth Trend</th>
              <th className="text-right py-3 text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {topCustomers.map((customer, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="py-3 text-gray-900">{customer.name}</td>
                <td className="text-right py-3 text-gray-900">{customer.shipments}</td>
                <td className="text-right py-3 text-gray-900">QAR {customer.revenue.toLocaleString()}</td>
                <td className="text-right py-3 text-gray-900">QAR {customer.avgValue.toLocaleString()}</td>
                <td className="text-right py-3">
                  <div className="flex items-center justify-end gap-1 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    {customer.trend}
                  </div>
                </td>
                <td className="text-right py-3">
                  <Button variant="outline" size="sm">View Details</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Top Trade Lanes */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Top Trade Lanes Analysis</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-700">Trade Lane</th>
              <th className="text-center py-3 text-gray-700">Primary Mode</th>
              <th className="text-right py-3 text-gray-700">Shipments</th>
              <th className="text-right py-3 text-gray-700">Revenue</th>
              <th className="text-right py-3 text-gray-700">Avg Value</th>
              <th className="text-right py-3 text-gray-700">Market Share</th>
            </tr>
          </thead>
          <tbody>
            {topLanes.map((lane, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="py-3 text-gray-900">{lane.lane}</td>
                <td className="text-center py-3">
                  <Badge variant="outline">{lane.mode}</Badge>
                </td>
                <td className="text-right py-3 text-gray-900">{lane.shipments}</td>
                <td className="text-right py-3 text-gray-900">QAR {lane.revenue.toLocaleString()}</td>
                <td className="text-right py-3 text-gray-900">QAR {Math.round(lane.revenue / lane.shipments).toLocaleString()}</td>
                <td className="text-right py-3 text-gray-900">{((lane.revenue / 6900000) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Operational Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Avg Transit Time</div>
          <div className="text-gray-900 mb-1">12.3 days</div>
          <div className="text-green-600">-1.2 days vs target</div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Documentation Accuracy</div>
          <div className="text-gray-900 mb-1">96.8%</div>
          <div className="text-green-600">High quality</div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Customer Satisfaction</div>
          <div className="text-gray-900 mb-1">4.7/5.0</div>
          <div className="text-green-600">237 responses</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Avg Gross Margin</div>
          <div className="text-gray-900 mb-1">19.8%</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+1.5%</span>
          </div>
        </Card>
      </div>

      {/* Status Distribution */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Current Job Status Distribution</h3>
        <div className="space-y-3">
          {statusData.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="w-48 text-gray-700">{item.status}</div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full" 
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
              <div className="w-20 text-right">
                <span className="text-gray-900">{item.count}</span>
                <span className="text-gray-600 ml-1">({item.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
