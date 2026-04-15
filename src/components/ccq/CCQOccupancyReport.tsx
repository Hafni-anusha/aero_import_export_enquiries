import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Download, Filter, Calendar, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "../ui/badge";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface CCQOccupancyReportProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CCQOccupancyReport({ onNavigate }: CCQOccupancyReportProps) {
  // Monthly occupancy trend data
  const monthlyTrend = [
    { month: "Jun", selfStorage: 72, commercial: 85, vehicle: 68, overall: 75 },
    { month: "Jul", selfStorage: 75, commercial: 87, vehicle: 71, overall: 77 },
    { month: "Aug", selfStorage: 78, commercial: 89, vehicle: 74, overall: 80 },
    { month: "Sep", selfStorage: 79, commercial: 91, vehicle: 76, overall: 82 },
    { month: "Oct", selfStorage: 81, commercial: 93, vehicle: 78, overall: 84 },
    { month: "Nov", selfStorage: 82, commercial: 94, vehicle: 80, overall: 85 },
  ];

  // Container type distribution
  const containerDistribution = [
    { name: "20ft Non-AC Storage", value: 62, color: "#3b82f6" },
    { name: "20ft AC Storage", value: 34, color: "#06b6d4" },
    { name: "40ft Non-AC Storage", value: 45, color: "#8b5cf6" },
    { name: "40ft AC Storage", value: 33, color: "#ec4899" },
    { name: "Vehicle Storage 20ft", value: 28, color: "#f59e0b" },
    { name: "Vehicle Storage 40ft", value: 26, color: "#10b981" },
    { name: "Commercial 20ft", value: 15, color: "#ef4444" },
    { name: "Commercial 40ft", value: 40, color: "#6366f1" },
  ];

  // Zone-wise occupancy
  const zoneOccupancy = [
    { zone: "Zone A", total: 78, occupied: 65, available: 13, occupancyRate: 83.3 },
    { zone: "Zone B", total: 54, occupied: 42, available: 12, occupancyRate: 77.8 },
    { zone: "Zone C", total: 58, occupied: 48, available: 10, occupancyRate: 82.8 },
    { zone: "Commercial Zone 1", total: 25, occupied: 23, available: 2, occupancyRate: 92.0 },
    { zone: "Commercial Zone 2", total: 18, occupied: 16, available: 2, occupancyRate: 88.9 },
    { zone: "Commercial Zone 3", total: 12, occupied: 10, available: 2, occupancyRate: 83.3 },
  ];

  // Customer type breakdown
  const customerTypeData = [
    { name: "Residential", value: 156, percentage: 50, color: "#3b82f6" },
    { name: "Commercial", value: 89, percentage: 28.5, color: "#10b981" },
    { name: "Corporate", value: 67, percentage: 21.5, color: "#f59e0b" },
  ];

  // Revenue by type
  const revenueByType = [
    { type: "Self-Storage (Non-AC)", revenue: 99200, percentage: 21.7 },
    { type: "Self-Storage (AC)", revenue: 81600, percentage: 17.9 },
    { type: "Vehicle Storage", revenue: 106800, percentage: 23.4 },
    { type: "Commercial Units", revenue: 168400, percentage: 36.9 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">CCQ Occupancy & Performance Report</h1>
          <p className="text-gray-600">Comprehensive analysis of container occupancy and revenue performance</p>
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
          <div className="text-gray-600 mb-2">Overall Occupancy</div>
          <div className="text-gray-900 mb-1">85.2%</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+2.8% vs last month</span>
          </div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Total Containers</div>
          <div className="text-gray-900 mb-1">245 units</div>
          <div className="text-gray-600">198 occupied</div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Monthly Revenue</div>
          <div className="text-gray-900 mb-1">QAR 456,000</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+12.3%</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Avg. Lease Duration</div>
          <div className="text-gray-900 mb-1">14.2 months</div>
          <div className="text-gray-600">Long-term preferred</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Renewal Rate</div>
          <div className="text-gray-900 mb-1">87.5%</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>High retention</span>
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Monthly Occupancy Trend */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">6-Month Occupancy Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="overall" stroke="#3b82f6" strokeWidth={3} name="Overall" />
              <Line type="monotone" dataKey="selfStorage" stroke="#10b981" strokeWidth={2} name="Self Storage" />
              <Line type="monotone" dataKey="commercial" stroke="#f59e0b" strokeWidth={2} name="Commercial" />
              <Line type="monotone" dataKey="vehicle" stroke="#8b5cf6" strokeWidth={2} name="Vehicle" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Customer Type Distribution */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Customer Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={customerTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {customerTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {customerTypeData.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-gray-900">{item.value}</div>
                <div className="text-gray-600">{item.name}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Zone-wise Occupancy */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Zone-wise Occupancy Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneOccupancy}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zone" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="occupied" fill="#10b981" name="Occupied" />
              <Bar dataKey="available" fill="#ef4444" name="Available" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Revenue by Type */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Monthly Revenue by Type</h3>
          <div className="space-y-4">
            {revenueByType.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">{item.type}</span>
                  <span className="text-gray-900">QAR {item.revenue.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="text-gray-600 text-right mt-1">{item.percentage}%</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between">
              <span className="text-gray-900">Total Monthly Revenue</span>
              <span className="text-gray-900">QAR 456,000</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Zone Occupancy Table */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Detailed Zone Analysis</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-700">Zone</th>
              <th className="text-right py-3 text-gray-700">Total Units</th>
              <th className="text-right py-3 text-gray-700">Occupied</th>
              <th className="text-right py-3 text-gray-700">Available</th>
              <th className="text-right py-3 text-gray-700">Occupancy Rate</th>
              <th className="text-right py-3 text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {zoneOccupancy.map((zone, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="py-3 text-gray-900">{zone.zone}</td>
                <td className="text-right py-3 text-gray-900">{zone.total}</td>
                <td className="text-right py-3 text-gray-900">{zone.occupied}</td>
                <td className="text-right py-3 text-gray-900">{zone.available}</td>
                <td className="text-right py-3 text-gray-900">{zone.occupancyRate.toFixed(1)}%</td>
                <td className="text-right py-3">
                  <Badge variant={zone.occupancyRate >= 85 ? "default" : zone.occupancyRate >= 75 ? "secondary" : "outline"}>
                    {zone.occupancyRate >= 85 ? "High" : zone.occupancyRate >= 75 ? "Good" : "Available"}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Container Type Analysis */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Container Type Distribution & Utilization</h3>
        <div className="grid grid-cols-4 gap-4">
          {containerDistribution.map((item, idx) => (
            <div key={idx} className="p-4 border rounded-lg">
              <div 
                className="w-full h-2 rounded-full mb-3"
                style={{ backgroundColor: item.color }}
              />
              <div className="text-gray-900 mb-1">{item.value} units</div>
              <div className="text-gray-600">{item.name}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
