import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Download, Filter, AlertTriangle, TrendingUp, Shield, FileText, DollarSign, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

interface BRMReportProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function BRMReport({ onNavigate }: BRMReportProps) {
  const [dateFrom, setDateFrom] = useState("2025-11-01");
  const [dateTo, setDateTo] = useState("2025-11-25");
  const [gatewayFilter, setGatewayFilter] = useState("all");
  const [riskLevelFilter, setRiskLevelFilter] = useState("all");

  // Mock data for BRM (Bayan Risk Management) Report
  const riskSummaryData = [
    { category: "Card Expiry", high: 3, medium: 8, low: 2, total: 13 },
    { category: "Payment Discrepancy", high: 5, medium: 3, low: 1, total: 9 },
    { category: "Document Missing", high: 2, medium: 6, low: 4, total: 12 },
    { category: "Duty Calculation Error", high: 1, medium: 4, low: 3, total: 8 },
    { category: "Compliance Violation", high: 4, medium: 2, low: 1, total: 7 },
  ];

  const gatewayRiskData = [
    { gateway: "Hamad Port", bayans: 145, risks: 12, riskRate: "8.3%", avgDuty: "QAR 3,200" },
    { gateway: "HIA", bayans: 89, risks: 8, riskRate: "9.0%", avgDuty: "QAR 4,500" },
    { gateway: "Mesaieed Port", bayans: 34, risks: 3, riskRate: "8.8%", avgDuty: "QAR 2,800" },
    { gateway: "Abu Samra", bayans: 67, risks: 5, riskRate: "7.5%", avgDuty: "QAR 1,500" },
  ];

  const monthlyTrendData = [
    { month: "Jul", bayans: 312, risks: 28, riskRate: 9.0 },
    { month: "Aug", bayans: 345, risks: 31, riskRate: 9.0 },
    { month: "Sep", bayans: 298, risks: 24, riskRate: 8.1 },
    { month: "Oct", bayans: 367, risks: 27, riskRate: 7.4 },
    { month: "Nov", bayans: 335, risks: 28, riskRate: 8.4 },
  ];

  const cardHolderRiskData = [
    { name: "Ahmed Hassan", totalJobs: 156, risks: 2, avgProcessingTime: "2.3 days", violations: 0, status: "Low Risk" },
    { name: "Mohammed Ali", totalJobs: 89, risks: 1, avgProcessingTime: "2.1 days", violations: 0, status: "Low Risk" },
    { name: "Khalid Ahmad", totalJobs: 67, risks: 5, avgProcessingTime: "3.8 days", violations: 2, status: "Medium Risk" },
    { name: "Fatima Al-Kuwari", totalJobs: 45, risks: 1, avgProcessingTime: "2.5 days", violations: 0, status: "Low Risk" },
  ];

  const paymentRiskData = [
    { type: "Card Payment", total: 245, successful: 238, failed: 5, pending: 2, successRate: "97.1%" },
    { type: "Cash Payment", total: 67, successful: 65, failed: 1, pending: 1, successRate: "97.0%" },
    { type: "Bank Transfer", total: 23, successful: 22, failed: 0, pending: 1, successRate: "95.7%" },
  ];

  const dutyDiscrepancyData = [
    { hsCode: "8517.62.00", description: "Smartphones", jobs: 34, avgEstimated: 3200, avgActual: 3150, variance: -50, variancePercent: "-1.6%" },
    { hsCode: "8471.30.00", description: "Computers", jobs: 28, avgEstimated: 4500, avgActual: 4650, variance: 150, variancePercent: "+3.3%" },
    { hsCode: "2710.19.00", description: "Petroleum Products", jobs: 56, avgEstimated: 1200, avgActual: 1180, variance: -20, variancePercent: "-1.7%" },
    { hsCode: "8703.23.00", description: "Vehicles", jobs: 12, avgEstimated: 15000, avgActual: 15500, variance: 500, variancePercent: "+3.3%" },
  ];

  const riskDistributionData = [
    { name: "Low Risk", value: 45, color: "#10B981" },
    { name: "Medium Risk", value: 32, color: "#F59E0B" },
    { name: "High Risk", value: 18, color: "#EF4444" },
    { name: "Critical", value: 5, color: "#991B1B" },
  ];

  const COLORS = ["#10B981", "#F59E0B", "#EF4444", "#991B1B"];

  const getSeverityBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "low risk":
        return <Badge className="bg-green-100 text-green-800 border-green-300">Low Risk</Badge>;
      case "medium risk":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">Medium Risk</Badge>;
      case "high risk":
        return <Badge className="bg-red-100 text-red-800 border-red-300">High Risk</Badge>;
      case "critical":
        return <Badge className="bg-red-900 text-white border-red-900">Critical</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">BRM Reports - Bayan Risk Management</h1>
          <p className="text-gray-600">Comprehensive risk analysis and compliance monitoring for customs clearance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-5 gap-4">
          <div>
            <Label>From Date</Label>
            <Input 
              type="date" 
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>
          <div>
            <Label>To Date</Label>
            <Input 
              type="date" 
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
          <div>
            <Label>Gateway</Label>
            <Select value={gatewayFilter} onValueChange={setGatewayFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Gateways</SelectItem>
                <SelectItem value="hamad-port">Hamad Port</SelectItem>
                <SelectItem value="hia">Hamad International Airport</SelectItem>
                <SelectItem value="mesaieed">Mesaieed Port</SelectItem>
                <SelectItem value="abu-samra">Abu Samra Border</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Risk Level</Label>
            <Select value={riskLevelFilter} onValueChange={setRiskLevelFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button className="w-full">
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-600">Total Bayans</span>
          </div>
          <div className="text-gray-900">335</div>
          <div className="text-green-600 mt-1">+8.7% from last month</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 rounded">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-gray-600">Total Risks</span>
          </div>
          <div className="text-gray-900">28</div>
          <div className="text-yellow-600 mt-1">8.4% risk rate</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-gray-600">Compliance Rate</span>
          </div>
          <div className="text-gray-900">91.6%</div>
          <div className="text-green-600 mt-1">+2.3% improvement</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 rounded">
              <DollarSign className="w-5 h-5 text-yellow-600" />
            </div>
            <span className="text-gray-600">Total Duty</span>
          </div>
          <div className="text-gray-900">QAR 1.2M</div>
          <div className="text-green-600 mt-1">+15.2% revenue</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-gray-600">Avg Processing</span>
          </div>
          <div className="text-gray-900">2.5 days</div>
          <div className="text-green-600 mt-1">-0.3 days faster</div>
        </Card>
      </div>

      {/* Risk Category Summary */}
      <Card className="mb-6">
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Risk Category Summary</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead className="text-center">High Risk</TableHead>
              <TableHead className="text-center">Medium Risk</TableHead>
              <TableHead className="text-center">Low Risk</TableHead>
              <TableHead className="text-center">Total</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {riskSummaryData.map((row, index) => (
              <TableRow key={index} className="hover:bg-gray-50">
                <TableCell className="text-gray-900">{row.category}</TableCell>
                <TableCell className="text-center">
                  <Badge className="bg-red-100 text-red-800">{row.high}</Badge>
                </TableCell>
                <TableCell className="text-center">
                  <Badge className="bg-yellow-100 text-yellow-800">{row.medium}</Badge>
                </TableCell>
                <TableCell className="text-center">
                  <Badge className="bg-green-100 text-green-800">{row.low}</Badge>
                </TableCell>
                <TableCell className="text-center text-gray-900">{row.total}</TableCell>
                <TableCell>
                  <Button 
                    variant="link" 
                    size="sm"
                    onClick={() => onNavigate("list", "customs", "Risk-Flag")}
                  >
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Monthly Trend */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Monthly Bayan & Risk Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="bayans" stroke="#3B82F6" name="Total Bayans" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="risks" stroke="#EF4444" name="Risk Cases" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Risk Distribution */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Risk Level Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {riskDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Gateway Risk Analysis */}
      <Card className="mb-6">
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Gateway Risk Analysis</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Gateway</TableHead>
              <TableHead>Total Bayans</TableHead>
              <TableHead>Risk Cases</TableHead>
              <TableHead>Risk Rate</TableHead>
              <TableHead>Avg Duty</TableHead>
              <TableHead>Performance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {gatewayRiskData.map((row, index) => (
              <TableRow key={index} className="hover:bg-gray-50">
                <TableCell className="text-gray-900">{row.gateway}</TableCell>
                <TableCell>{row.bayans}</TableCell>
                <TableCell>
                  <Badge variant="outline">{row.risks}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={
                    parseFloat(row.riskRate) > 9 ? "bg-red-100 text-red-800" :
                    parseFloat(row.riskRate) > 8 ? "bg-yellow-100 text-yellow-800" :
                    "bg-green-100 text-green-800"
                  }>
                    {row.riskRate}
                  </Badge>
                </TableCell>
                <TableCell>{row.avgDuty}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          parseFloat(row.riskRate) > 9 ? "bg-red-600" :
                          parseFloat(row.riskRate) > 8 ? "bg-yellow-600" :
                          "bg-green-600"
                        }`}
                        style={{ width: `${100 - parseFloat(row.riskRate) * 10}%` }}
                      />
                    </div>
                    <span className="text-gray-600">{(100 - parseFloat(row.riskRate) * 10).toFixed(0)}%</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Card Holder Risk Profile */}
      <Card className="mb-6">
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Card Holder Risk Profile</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Card Holder</TableHead>
              <TableHead>Total Jobs</TableHead>
              <TableHead>Risk Cases</TableHead>
              <TableHead>Avg Processing Time</TableHead>
              <TableHead>Violations</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cardHolderRiskData.map((row, index) => (
              <TableRow key={index} className="hover:bg-gray-50 cursor-pointer" onClick={() => onNavigate("list", "customs", "Card-Holder")}>
                <TableCell className="text-gray-900">{row.name}</TableCell>
                <TableCell>{row.totalJobs}</TableCell>
                <TableCell>
                  <Badge variant="outline">{row.risks}</Badge>
                </TableCell>
                <TableCell>{row.avgProcessingTime}</TableCell>
                <TableCell>
                  {row.violations > 0 ? (
                    <Badge className="bg-red-100 text-red-800">{row.violations}</Badge>
                  ) : (
                    <Badge className="bg-green-100 text-green-800">0</Badge>
                  )}
                </TableCell>
                <TableCell>{getSeverityBadge(row.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Payment Risk Analysis */}
      <Card className="mb-6">
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Payment Method Risk Analysis</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Payment Method</TableHead>
              <TableHead>Total Transactions</TableHead>
              <TableHead>Successful</TableHead>
              <TableHead>Failed</TableHead>
              <TableHead>Pending</TableHead>
              <TableHead>Success Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paymentRiskData.map((row, index) => (
              <TableRow key={index} className="hover:bg-gray-50">
                <TableCell className="text-gray-900">{row.type}</TableCell>
                <TableCell>{row.total}</TableCell>
                <TableCell>
                  <Badge className="bg-green-100 text-green-800">{row.successful}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className="bg-red-100 text-red-800">{row.failed}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className="bg-yellow-100 text-yellow-800">{row.pending}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={
                    parseFloat(row.successRate) > 96 ? "bg-green-100 text-green-800" :
                    parseFloat(row.successRate) > 90 ? "bg-yellow-100 text-yellow-800" :
                    "bg-red-100 text-red-800"
                  }>
                    {row.successRate}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Duty Discrepancy Analysis */}
      <Card>
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Duty Discrepancy Analysis (Estimated vs Actual)</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>HS Code</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Jobs</TableHead>
              <TableHead>Avg Estimated (QAR)</TableHead>
              <TableHead>Avg Actual (QAR)</TableHead>
              <TableHead>Variance (QAR)</TableHead>
              <TableHead>Variance %</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dutyDiscrepancyData.map((row, index) => (
              <TableRow key={index} className="hover:bg-gray-50">
                <TableCell className="text-gray-900">{row.hsCode}</TableCell>
                <TableCell>{row.description}</TableCell>
                <TableCell>{row.jobs}</TableCell>
                <TableCell>QAR {row.avgEstimated.toLocaleString()}</TableCell>
                <TableCell>QAR {row.avgActual.toLocaleString()}</TableCell>
                <TableCell className={row.variance > 0 ? "text-red-600" : "text-green-600"}>
                  {row.variance > 0 ? "+" : ""}{row.variance}
                </TableCell>
                <TableCell>
                  <Badge className={
                    Math.abs(parseFloat(row.variancePercent)) > 5 ? "bg-red-100 text-red-800" :
                    Math.abs(parseFloat(row.variancePercent)) > 2 ? "bg-yellow-100 text-yellow-800" :
                    "bg-green-100 text-green-800"
                  }>
                    {row.variancePercent}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
