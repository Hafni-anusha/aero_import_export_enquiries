import { InventoryReport } from "../warehouse/InventoryReport";
import { BRMReport } from "../customs/BRMReport";
import { CCQOccupancyReport } from "../ccq/CCQOccupancyReport";
import { CCQRevenueReport } from "../ccq/CCQRevenueReport";
import { FreightPerformanceReport } from "../freight/FreightPerformanceReport";
import { FreightOperationsDashboard } from "../freight/FreightOperationsDashboard";
import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Download, Filter, Package, TrendingUp } from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface ReportViewProps {
  reportType: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ReportView({ reportType, onNavigate }: ReportViewProps) {
  const [dateFrom, setDateFrom] = useState("2025-11-01");
  const [dateTo, setDateTo] = useState("2025-11-25");

  // Mock data for warehouse reports
  const stockValueData = [
    { location: "Main Warehouse - A1", value: 456789, items: 234 },
    { location: "Main Warehouse - A2", value: 234567, items: 145 },
    { location: "Main Warehouse - B1", value: 389456, items: 189 },
    { location: "Cold Storage - C1", value: 567890, items: 98 },
    { location: "Yard Storage - Y1", value: 198765, items: 67 },
  ];

  const monthlyMovementData = [
    { month: "Jul", receipts: 145, issues: 123, transfers: 34 },
    { month: "Aug", receipts: 178, issues: 156, transfers: 45 },
    { month: "Sep", receipts: 156, issues: 134, transfers: 38 },
    { month: "Oct", receipts: 189, issues: 167, transfers: 52 },
    { month: "Nov", receipts: 198, issues: 178, transfers: 48 },
  ];

  const categoryDistribution = [
    { name: "Packing Materials", value: 678900, percentage: 35 },
    { name: "Equipment", value: 456780, percentage: 24 },
    { name: "Consumables", value: 389450, percentage: 20 },
    { name: "Tools", value: 289670, percentage: 15 },
    { name: "Others", value: 123450, percentage: 6 },
  ];

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

  const renderStockReport = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-600">Total Stock Value</span>
          </div>
          <div className="text-gray-900">QAR 1,847,467</div>
          <div className="text-green-600 mt-1">+5.3% from last month</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-gray-600">Active Items</span>
          </div>
          <div className="text-gray-900">733</div>
          <div className="text-green-600 mt-1">+23 new items</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 rounded">
              <Package className="w-5 h-5 text-yellow-600" />
            </div>
            <span className="text-gray-600">Low Stock Items</span>
          </div>
          <div className="text-gray-900">12</div>
          <div className="text-yellow-600 mt-1">Requires attention</div>
        </Card>
        
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 rounded">
              <Package className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-gray-600">Out of Stock</span>
          </div>
          <div className="text-gray-900">4</div>
          <div className="text-red-600 mt-1">Urgent reorder</div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Stock Value by Location</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stockValueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="location" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip formatter={(value) => `QAR ${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="value" fill="#3B82F6" name="Stock Value (QAR)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Stock Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `QAR ${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card>
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Stock Details by Location</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Location</TableHead>
              <TableHead>Total Items</TableHead>
              <TableHead>Stock Value (QAR)</TableHead>
              <TableHead>Utilization</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stockValueData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="text-gray-900">{row.location}</TableCell>
                <TableCell>{row.items}</TableCell>
                <TableCell>QAR {row.value.toLocaleString()}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600"
                        style={{ width: `${Math.min(100, (row.items / 300) * 100)}%` }}
                      />
                    </div>
                    <span className="text-gray-600">{Math.round((row.items / 300) * 100)}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-green-600">Active</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );

  const renderMovementReport = () => (
    <div className="space-y-6">
      {/* Movement Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Total Receipts</div>
          <div className="text-gray-900">866 transactions</div>
          <div className="text-green-600 mt-1">+12% from last period</div>
        </Card>
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Total Issues</div>
          <div className="text-gray-900">758 transactions</div>
          <div className="text-blue-600 mt-1">+8% from last period</div>
        </Card>
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Total Transfers</div>
          <div className="text-gray-900">217 transactions</div>
          <div className="text-yellow-600 mt-1">+15% from last period</div>
        </Card>
      </div>

      {/* Movement Trend Chart */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Stock Movement Trend (Last 5 Months)</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyMovementData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="receipts" stroke="#10B981" name="Receipts" strokeWidth={2} />
            <Line type="monotone" dataKey="issues" stroke="#3B82F6" name="Issues" strokeWidth={2} />
            <Line type="monotone" dataKey="transfers" stroke="#F59E0B" name="Transfers" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Movements Table */}
      <Card>
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Recent Stock Movements</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Transaction</TableHead>
              <TableHead>Item</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Value (QAR)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>2025-11-25</TableCell>
              <TableCell>Receipt (WHR-2025-0089)</TableCell>
              <TableCell>Carton Boxes (Large)</TableCell>
              <TableCell>Main Warehouse - A1</TableCell>
              <TableCell className="text-green-600">+500</TableCell>
              <TableCell>QAR 2,500</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>2025-11-24</TableCell>
              <TableCell>Issue (WHD-2025-0445)</TableCell>
              <TableCell>Pallet Wrap Rolls</TableCell>
              <TableCell>Main Warehouse - B3</TableCell>
              <TableCell className="text-red-600">-100</TableCell>
              <TableCell>QAR 5,000</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>2025-11-24</TableCell>
              <TableCell>Transfer (WHT-2025-0234)</TableCell>
              <TableCell>Wooden Pallets</TableCell>
              <TableCell>Yard Storage - Y1 → Main - A3</TableCell>
              <TableCell className="text-blue-600">200</TableCell>
              <TableCell>QAR 10,000</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
    </div>
  );

  const renderFinancialReport = () => (
    <div className="space-y-6">
      {/* Financial Summary */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Total Revenue</div>
          <div className="text-gray-900">QAR 1,245,890</div>
          <div className="text-green-600 mt-1">+12.5%</div>
        </Card>
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Operating Costs</div>
          <div className="text-gray-900">QAR 456,780</div>
          <div className="text-yellow-600 mt-1">+3.2%</div>
        </Card>
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Gross Profit</div>
          <div className="text-gray-900">QAR 789,110</div>
          <div className="text-green-600 mt-1">+18.7%</div>
        </Card>
        <Card className="p-5">
          <div className="text-gray-600 mb-2">Profit Margin</div>
          <div className="text-gray-900">63.3%</div>
          <div className="text-green-600 mt-1">+4.2%</div>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b">
          <h3 className="text-gray-900">Warehouse Financial Performance</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead>Receipts Value</TableHead>
              <TableHead>Issues Value</TableHead>
              <TableHead>Storage Charges</TableHead>
              <TableHead>Operating Cost</TableHead>
              <TableHead>Net Impact</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Nov 2025</TableCell>
              <TableCell className="text-green-600">QAR 234,560</TableCell>
              <TableCell className="text-blue-600">QAR 189,340</TableCell>
              <TableCell className="text-green-600">QAR 45,670</TableCell>
              <TableCell className="text-red-600">QAR 67,890</TableCell>
              <TableCell className="text-green-600">QAR 23,000</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Oct 2025</TableCell>
              <TableCell className="text-green-600">QAR 198,450</TableCell>
              <TableCell className="text-blue-600">QAR 167,230</TableCell>
              <TableCell className="text-green-600">QAR 42,890</TableCell>
              <TableCell className="text-red-600">QAR 65,430</TableCell>
              <TableCell className="text-green-600">QAR 8,680</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
    </div>
  );

  const renderReport = () => {
    switch (reportType) {
      case "Inventory-Report":
        return <InventoryReport onNavigate={onNavigate} />;
      case "BRM-Report":
        return <BRMReport onNavigate={onNavigate} />;
      case "CCQ-Occupancy-Report":
        return <CCQOccupancyReport onNavigate={onNavigate} />;
      case "CCQ-Revenue-Report":
        return <CCQRevenueReport onNavigate={onNavigate} />;
      case "Stock-Report":
        return renderStockReport();
      case "Movement-Report":
        return renderMovementReport();
      case "Financial-Report":
        return renderFinancialReport();
      default:
        return (
          <div className="text-center py-12 text-gray-500">
            Report for {reportType} is not yet implemented
          </div>
        );
    }
  };

  // If showing inventory report or BRM report, render it directly without filters/header
  if (reportType === "Inventory-Report") {
    return <InventoryReport onNavigate={onNavigate} />;
  }

  if (reportType === "BRM-Report") {
    return <BRMReport onNavigate={onNavigate} />;
  }

  if (reportType === "Occupancy-Report") {
    return <CCQOccupancyReport onNavigate={onNavigate} />;
  }

  if (reportType === "Revenue-Report") {
    return <CCQRevenueReport onNavigate={onNavigate} />;
  }

  if (reportType === "Freight-Performance") {
    return <FreightPerformanceReport onNavigate={onNavigate} />;
  }

  if (reportType === "Freight-Operations") {
    return <FreightOperationsDashboard onNavigate={onNavigate} />;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">{reportType.replace("-", " ")}</h1>
          <p className="text-gray-600">Comprehensive warehouse analytics and insights</p>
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
        <div className="grid grid-cols-4 gap-4">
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
            <Label>Warehouse</Label>
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Warehouses</SelectItem>
                <SelectItem value="main">Main Warehouse</SelectItem>
                <SelectItem value="cold">Cold Storage</SelectItem>
                <SelectItem value="yard">Yard Storage</SelectItem>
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

      {/* Report Content */}
      {renderReport()}
    </div>
  );
}