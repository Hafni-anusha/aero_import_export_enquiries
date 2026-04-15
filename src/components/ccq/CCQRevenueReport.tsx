import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Download, Filter, Calendar, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Badge } from "../ui/badge";
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface CCQRevenueReportProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CCQRevenueReport({ onNavigate }: CCQRevenueReportProps) {
  // Monthly revenue trend
  const monthlyRevenue = [
    { month: "Jun", selfStorage: 85000, commercial: 120000, vehicle: 75000, total: 280000 },
    { month: "Jul", selfStorage: 92000, commercial: 128000, vehicle: 82000, total: 302000 },
    { month: "Aug", selfStorage: 98000, commercial: 135000, vehicle: 88000, total: 321000 },
    { month: "Sep", selfStorage: 105000, commercial: 145000, vehicle: 95000, total: 345000 },
    { month: "Oct", selfStorage: 112000, commercial: 158000, vehicle: 102000, total: 372000 },
    { month: "Nov", selfStorage: 118000, commercial: 168000, vehicle: 108000, total: 394000 },
    { month: "Dec (Projected)", selfStorage: 125000, commercial: 178000, vehicle: 115000, total: 418000 },
  ];

  // Revenue by customer segment
  const customerSegmentRevenue = [
    { segment: "Residential", contracts: 156, monthlyRevenue: 187200, avgPerContract: 1200, growth: 8.5 },
    { segment: "Commercial SME", contracts: 89, monthlyRevenue: 142400, avgPerContract: 1600, growth: 15.2 },
    { segment: "Corporate", contracts: 67, monthlyRevment: 126400, avgPerContract: 1887, growth: 12.8 },
  ];

  // Top revenue generators
  const topCustomers = [
    { name: "Fresh Mart LLC", type: "Commercial", monthlyValue: 4500, annualValue: 54000, contracts: 1 },
    { name: "Health Plus Co", type: "Commercial", monthlyValue: 5500, annualValue: 66000, contracts: 1 },
    { name: "Tech Solutions WLL", type: "Commercial", monthlyValue: 3200, annualValue: 38400, contracts: 1 },
    { name: "Qatar Tech Hub", type: "Corporate", monthlyValue: 12800, annualValue: 153600, contracts: 4 },
    { name: "Gulf Trading Co", type: "Commercial", monthlyValue: 4200, annualValue: 50400, contracts: 1 },
  ];

  // Payment collection analysis
  const paymentAnalysis = [
    { status: "Paid on Time", count: 285, amount: 428400, percentage: 94.0 },
    { status: "Overdue (1-7 days)", count: 12, amount: 18600, percentage: 4.1 },
    { status: "Overdue (8-30 days)", count: 5, amount: 6800, percentage: 1.5 },
    { status: "Overdue (30+ days)", count: 2, amount: 2200, percentage: 0.5 },
  ];

  // Pricing tier performance
  const pricingPerformance = [
    { tier: "20ft Non-AC Storage", units: 62, rate: 800, revenue: 49600, occupancy: 83 },
    { tier: "20ft AC Storage", units: 34, rate: 1200, revenue: 40800, occupancy: 89 },
    { tier: "40ft Non-AC Storage", units: 45, rate: 1400, revenue: 63000, occupancy: 78 },
    { tier: "40ft AC Storage", units: 33, rate: 1800, revenue: 59400, occupancy: 85 },
    { tier: "Vehicle 20ft", units: 28, rate: 1200, revenue: 33600, occupancy: 82 },
    { tier: "Vehicle 40ft", units: 26, rate: 1500, revenue: 39000, occupancy: 87 },
    { tier: "Commercial 20ft", units: 15, rate: 3200, revenue: 48000, occupancy: 93 },
    { tier: "Commercial 40ft", units: 40, rate: 4500, revenue: 180000, occupancy: 92 },
  ];

  // Yearly projection
  const yearlyProjection = [
    { quarter: "Q1 2025 (Actual)", revenue: 903000, growth: 0 },
    { quarter: "Q2 2025 (Actual)", revenue: 968000, growth: 7.2 },
    { quarter: "Q3 2025 (Actual)", revenue: 1038000, growth: 7.2 },
    { quarter: "Q4 2025 (Projected)", revenue: 1184000, growth: 14.1 },
    { quarter: "Q1 2026 (Projected)", revenue: 1285000, growth: 8.5 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">CCQ Revenue Analysis Report</h1>
          <p className="text-gray-600">Financial performance and revenue insights across all business lines</p>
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

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Monthly Revenue</div>
          <div className="text-gray-900 mb-1">QAR 456,000</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+12.3%</span>
          </div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Annual Run Rate</div>
          <div className="text-gray-900 mb-1">QAR 5.47M</div>
          <div className="text-gray-600">Projected 2025</div>
        </Card>
        
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Avg Revenue/Unit</div>
          <div className="text-gray-900 mb-1">QAR 2,303</div>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+8.1%</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Collection Rate</div>
          <div className="text-gray-900 mb-1">94.0%</div>
          <div className="text-green-600">Excellent</div>
        </Card>

        <Card className="p-5">
          <div className="text-gray-600 mb-2">Outstanding AR</div>
          <div className="text-gray-900 mb-1">QAR 27,600</div>
          <div className="text-gray-600">6.0% of revenue</div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Monthly Revenue Trend */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Monthly Revenue Trend & Projection</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
              <Legend />
              <Area type="monotone" dataKey="commercial" stackId="1" stroke="#10b981" fill="#10b981" name="Commercial" />
              <Area type="monotone" dataKey="selfStorage" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="Self Storage" />
              <Area type="monotone" dataKey="vehicle" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="Vehicle" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-gray-900">QAR 168K</div>
              <div className="text-gray-600">Commercial</div>
            </div>
            <div className="text-center">
              <div className="text-gray-900">QAR 180K</div>
              <div className="text-gray-600">Self Storage</div>
            </div>
            <div className="text-center">
              <div className="text-gray-900">QAR 108K</div>
              <div className="text-gray-600">Vehicle</div>
            </div>
          </div>
        </Card>

        {/* Quarterly Growth */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Quarterly Revenue & Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={yearlyProjection}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${Number(value).toLocaleString()}`} />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue (QAR)" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <div className="text-gray-600">2025 Actual + Projected</div>
              <div className="text-gray-900">QAR 4.09M</div>
            </div>
            <div>
              <div className="text-gray-600">YoY Growth</div>
              <div className="text-green-600 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                18.5%
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Customer Segment Analysis */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Revenue by Customer Segment</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-700">Segment</th>
              <th className="text-right py-3 text-gray-700">Active Contracts</th>
              <th className="text-right py-3 text-gray-700">Monthly Revenue</th>
              <th className="text-right py-3 text-gray-700">Avg/Contract</th>
              <th className="text-right py-3 text-gray-700">Growth Rate</th>
              <th className="text-right py-3 text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {customerSegmentRevenue.map((segment, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="py-3 text-gray-900">{segment.segment}</td>
                <td className="text-right py-3 text-gray-900">{segment.contracts}</td>
                <td className="text-right py-3 text-gray-900">QAR {segment.monthlyRevenue.toLocaleString()}</td>
                <td className="text-right py-3 text-gray-900">QAR {segment.avgPerContract}</td>
                <td className="text-right py-3">
                  <div className="flex items-center justify-end gap-1 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    {segment.growth}%
                  </div>
                </td>
                <td className="text-right py-3">
                  <Badge variant="default">Growing</Badge>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2">
              <td className="py-3 text-gray-900">Total</td>
              <td className="text-right py-3 text-gray-900">312</td>
              <td className="text-right py-3 text-gray-900">QAR 456,000</td>
              <td className="text-right py-3 text-gray-900">QAR 1,462</td>
              <td className="text-right py-3 text-green-600">+12.3%</td>
              <td className="text-right py-3"></td>
            </tr>
          </tfoot>
        </table>
      </Card>

      {/* Top Revenue Customers */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Top 5 Revenue Generators</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-700">Customer Name</th>
              <th className="text-left py-3 text-gray-700">Type</th>
              <th className="text-right py-3 text-gray-700">Contracts</th>
              <th className="text-right py-3 text-gray-700">Monthly Value</th>
              <th className="text-right py-3 text-gray-700">Annual Value</th>
              <th className="text-right py-3 text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {topCustomers.map((customer, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="py-3 text-gray-900">{customer.name}</td>
                <td className="py-3">
                  <Badge variant={customer.type === "Corporate" ? "default" : "secondary"}>
                    {customer.type}
                  </Badge>
                </td>
                <td className="text-right py-3 text-gray-900">{customer.contracts}</td>
                <td className="text-right py-3 text-gray-900">QAR {customer.monthlyValue.toLocaleString()}</td>
                <td className="text-right py-3 text-gray-900">QAR {customer.annualValue.toLocaleString()}</td>
                <td className="text-right py-3">
                  <Button variant="outline" size="sm">View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Payment Collection Analysis */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Payment Collection Status</h3>
          <div className="space-y-4">
            {paymentAnalysis.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-700">{item.status}</span>
                    <Badge variant={idx === 0 ? "default" : "destructive"}>
                      {item.count}
                    </Badge>
                  </div>
                  <span className="text-gray-900">QAR {item.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${idx === 0 ? 'bg-green-600' : 'bg-red-600'}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="text-gray-600 text-right mt-1">{item.percentage}%</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Pricing Tier Performance</h3>
          <div className="space-y-3">
            {pricingPerformance.slice(0, 5).map((tier, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="text-gray-900">{tier.tier}</div>
                  <div className="text-gray-600">{tier.units} units @ QAR {tier.rate}/mo</div>
                </div>
                <div className="text-right">
                  <div className="text-gray-900">QAR {tier.revenue.toLocaleString()}</div>
                  <div className="text-gray-600">{tier.occupancy}% occupied</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Revenue Projections */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">2026 Revenue Projections</h3>
        <div className="grid grid-cols-4 gap-6">
          <div className="p-4 border rounded-lg">
            <div className="text-gray-600 mb-2">Conservative (8% growth)</div>
            <div className="text-gray-900 mb-1">QAR 5.91M</div>
            <div className="text-gray-600">QAR 492K/month</div>
          </div>
          <div className="p-4 border rounded-lg bg-blue-50">
            <div className="text-gray-600 mb-2">Base Case (12% growth)</div>
            <div className="text-gray-900 mb-1">QAR 6.13M</div>
            <div className="text-gray-600">QAR 511K/month</div>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="text-gray-600 mb-2">Optimistic (15% growth)</div>
            <div className="text-gray-900 mb-1">QAR 6.29M</div>
            <div className="text-gray-600">QAR 524K/month</div>
          </div>
          <div className="p-4 border rounded-lg bg-green-50">
            <div className="text-gray-600 mb-2">Target (20% growth)</div>
            <div className="text-gray-900 mb-1">QAR 6.56M</div>
            <div className="text-gray-600">QAR 547K/month</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
