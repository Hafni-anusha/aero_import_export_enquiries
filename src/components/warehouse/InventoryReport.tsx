import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Download,
  Filter,
  Search,
  TrendingUp,
  TrendingDown,
  Package,
  Warehouse,
  DollarSign,
  AlertCircle,
  Snowflake,
  Boxes,
  Shield,
  ChevronDown,
  ChevronUp,
  FileText,
  BarChart3
} from "lucide-react";

interface InventoryReportProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function InventoryReport({ onNavigate }: InventoryReportProps) {
  const [showFilters, setShowFilters] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedASRS, setSelectedASRS] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"item" | "quantity" | "value" | "location">("item");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Mock inventory data
  const inventoryData = [
    {
      id: "INV-001",
      item: "Plastic Buckets (50L)",
      sku: "PLB-50L-001",
      category: "In-House (CW)",
      quantity: 450,
      unit: "pieces",
      location: "Location 45 - Zone A",
      asrs: "Central Warehouse",
      value: 45000,
      lastMovement: "2025-11-25",
      owner: "CTC Project",
      status: "Available",
      temperature: "Ambient"
    },
    {
      id: "INV-002",
      item: "Frozen Seafood (Boxes)",
      sku: "FSH-BOX-002",
      category: "Trading Stock",
      quantity: 68,
      unit: "containers",
      location: "Sieger ASRS - Cold Zone",
      asrs: "Sieger",
      value: 340000,
      lastMovement: "2025-11-24",
      owner: "Qatar Marine Ltd",
      status: "Available",
      temperature: "-15°C"
    },
    {
      id: "INV-003",
      item: "Pharmaceutical Supplies",
      sku: "PHA-SUP-003",
      category: "Trading Stock",
      quantity: 2345,
      unit: "totes",
      location: "Nova ASRS - Chiller",
      asrs: "Nova",
      value: 1250000,
      lastMovement: "2025-11-26",
      owner: "HealthCare Qatar",
      status: "Available",
      temperature: "+5°C"
    },
    {
      id: "INV-004",
      item: "Industrial Tools",
      sku: "IND-TLS-004",
      category: "In-House (CW)",
      quantity: 89,
      unit: "boxes",
      location: "HO Warehouse",
      asrs: "Central Warehouse",
      value: 78000,
      lastMovement: "2025-11-23",
      owner: "AFL Operations",
      status: "Available",
      temperature: "Ambient"
    },
    {
      id: "INV-005",
      item: "Construction Materials",
      sku: "CNS-MAT-005",
      category: "Trading Stock",
      quantity: 1567,
      unit: "pallets",
      location: "Toyota VNA - Zone B",
      asrs: "Toyota VNA BT",
      value: 890000,
      lastMovement: "2025-11-25",
      owner: "Build Co.",
      status: "Available",
      temperature: "Ambient"
    },
    {
      id: "INV-006",
      item: "Office Equipment (Used)",
      sku: "OFF-EQP-006",
      category: "In-House (CW)",
      quantity: 34,
      unit: "items",
      location: "CCQ Storage",
      asrs: "Central Warehouse",
      value: 15000,
      lastMovement: "2025-11-20",
      owner: "AFL Admin",
      status: "Available",
      temperature: "Ambient"
    },
    {
      id: "INV-007",
      item: "Dairy Products (Fresh)",
      sku: "DRY-PRD-007",
      category: "Trading Stock",
      quantity: 124,
      unit: "containers",
      location: "Sieger ASRS - Chiller",
      asrs: "Sieger",
      value: 186000,
      lastMovement: "2025-11-26",
      owner: "Qatar Dairy",
      status: "Available",
      temperature: "+5°C"
    },
    {
      id: "INV-008",
      item: "Electronics Components",
      sku: "ELC-CMP-008",
      category: "Trading Stock",
      quantity: 3456,
      unit: "totes",
      location: "Nova ASRS - Ambient",
      asrs: "Nova",
      value: 2340000,
      lastMovement: "2025-11-25",
      owner: "Tech Imports",
      status: "Available",
      temperature: "Ambient"
    },
    {
      id: "INV-009",
      item: "Recycled Paper Stock",
      sku: "RCY-PPR-009",
      category: "In-House (CW)",
      quantity: 156,
      unit: "pallets",
      location: "Man-Tech Facility",
      asrs: "Central Warehouse",
      value: 23400,
      lastMovement: "2025-11-22",
      owner: "CTC Green Initiative",
      status: "Available",
      temperature: "Ambient"
    },
    {
      id: "INV-010",
      item: "Medical Equipment",
      sku: "MED-EQP-010",
      category: "Trading Stock",
      quantity: 234,
      unit: "boxes",
      location: "Toyota VNA - Zone A",
      asrs: "Toyota VNA BT",
      value: 450000,
      lastMovement: "2025-11-24",
      owner: "MedSupply Co.",
      status: "Reserved",
      temperature: "Ambient"
    },
    {
      id: "INV-011",
      item: "Frozen Vegetables",
      sku: "FRZ-VEG-011",
      category: "Trading Stock",
      quantity: 45,
      unit: "containers",
      location: "Sieger ASRS - Freezer",
      asrs: "Sieger",
      value: 67500,
      lastMovement: "2025-11-23",
      owner: "Fresh Foods Qatar",
      status: "Quarantine",
      temperature: "-18°C"
    },
    {
      id: "INV-012",
      item: "Abandoned Furniture",
      sku: "ABN-FUR-012",
      category: "In-House (CW)",
      quantity: 12,
      unit: "items",
      location: "Location 45 - Zone C",
      asrs: "Central Warehouse",
      value: 3600,
      lastMovement: "2025-11-15",
      owner: "Unknown",
      status: "Awaiting Disposal",
      temperature: "Ambient"
    }
  ];

  // Filter data
  const filteredData = inventoryData.filter(item => {
    const matchesLocation = selectedLocation === "all" || item.location.includes(selectedLocation);
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesASRS = selectedASRS === "all" || item.asrs === selectedASRS;
    const matchesSearch = searchQuery === "" || 
      item.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.owner.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesLocation && matchesCategory && matchesASRS && matchesSearch;
  });

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    let comparison = 0;
    if (sortBy === "item") {
      comparison = a.item.localeCompare(b.item);
    } else if (sortBy === "quantity") {
      comparison = a.quantity - b.quantity;
    } else if (sortBy === "value") {
      comparison = a.value - b.value;
    } else if (sortBy === "location") {
      comparison = a.location.localeCompare(b.location);
    }
    return sortOrder === "asc" ? comparison : -comparison;
  });

  // Calculate summary statistics
  const totalItems = filteredData.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = filteredData.reduce((sum, item) => sum + item.value, 0);
  const cwItems = filteredData.filter(item => item.category === "In-House (CW)").length;
  const tradingItems = filteredData.filter(item => item.category === "Trading Stock").length;
  const reservedItems = filteredData.filter(item => item.status === "Reserved").length;
  const quarantineItems = filteredData.filter(item => item.status === "Quarantine").length;

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Inventory Report</h1>
          <p className="text-gray-600">
            Comprehensive inventory view across all warehouse locations and ASRS systems
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="w-4 h-4 mr-2" />
            {showFilters ? "Hide" : "Show"} Filters
          </Button>
          <Button variant="default">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4 border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total SKUs</div>
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-2xl text-gray-900 mb-1">{filteredData.length}</div>
          <div className="text-xs text-gray-500">
            {cwItems} CW | {tradingItems} Trading
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-green-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Quantity</div>
            <Warehouse className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-2xl text-gray-900 mb-1">{totalItems.toLocaleString()}</div>
          <div className="text-xs text-gray-500">
            Across all units
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-purple-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Value</div>
            <DollarSign className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-2xl text-gray-900 mb-1">QAR {(totalValue / 1000).toFixed(1)}K</div>
          <div className="text-xs text-gray-500">
            Current market value
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-orange-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Alerts</div>
            <AlertCircle className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-2xl text-gray-900 mb-1">{reservedItems + quarantineItems}</div>
          <div className="text-xs text-gray-500">
            {reservedItems} Reserved | {quarantineItems} Quarantine
          </div>
        </Card>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card className="p-4 mb-6">
          <div className="grid grid-cols-5 gap-4">
            {/* Search */}
            <div className="col-span-2">
              <label className="text-sm text-gray-600 mb-1 block">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Item name, SKU, or owner..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
            </div>

            {/* Location Filter */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              >
                <option value="all">All Locations</option>
                <option value="Location 45">Location 45</option>
                <option value="CCQ">CCQ Storage</option>
                <option value="HO">HO Warehouse</option>
                <option value="Man-Tech">Man-Tech Facility</option>
                <option value="Sieger">Sieger ASRS</option>
                <option value="Nova">Nova ASRS</option>
                <option value="Toyota VNA">Toyota VNA</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              >
                <option value="all">All Categories</option>
                <option value="In-House (CW)">In-House (CW)</option>
                <option value="Trading Stock">Trading Stock</option>
              </select>
            </div>

            {/* ASRS Filter */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">ASRS System</label>
              <select
                value={selectedASRS}
                onChange={(e) => setSelectedASRS(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              >
                <option value="all">All Systems</option>
                <option value="Sieger">Sieger (Cold)</option>
                <option value="Nova">Nova (Tote)</option>
                <option value="Toyota VNA BT">Toyota VNA BT</option>
                <option value="Central Warehouse">Central Warehouse</option>
              </select>
            </div>
          </div>
        </Card>
      )}

      {/* Inventory by ASRS System */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Snowflake className="w-5 h-5 text-blue-600" />
            <div className="text-sm text-gray-600">Sieger ASRS</div>
          </div>
          <div className="text-xl text-gray-900">
            {filteredData.filter(i => i.asrs === "Sieger").reduce((sum, i) => sum + i.quantity, 0)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {filteredData.filter(i => i.asrs === "Sieger").length} SKUs
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-green-600" />
            <div className="text-sm text-gray-600">Nova ASRS</div>
          </div>
          <div className="text-xl text-gray-900">
            {filteredData.filter(i => i.asrs === "Nova").reduce((sum, i) => sum + i.quantity, 0)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {filteredData.filter(i => i.asrs === "Nova").length} SKUs
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Boxes className="w-5 h-5 text-orange-600" />
            <div className="text-sm text-gray-600">Toyota VNA</div>
          </div>
          <div className="text-xl text-gray-900">
            {filteredData.filter(i => i.asrs === "Toyota VNA BT").reduce((sum, i) => sum + i.quantity, 0)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {filteredData.filter(i => i.asrs === "Toyota VNA BT").length} SKUs
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-purple-600" />
            <div className="text-sm text-gray-600">Central Warehouse</div>
          </div>
          <div className="text-xl text-gray-900">
            {filteredData.filter(i => i.asrs === "Central Warehouse").reduce((sum, i) => sum + i.quantity, 0)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {filteredData.filter(i => i.asrs === "Central Warehouse").length} SKUs
          </div>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("item")}
                >
                  <div className="flex items-center gap-1">
                    Item / SKU
                    {sortBy === "item" && (
                      sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Category
                </th>
                <th 
                  className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("quantity")}
                >
                  <div className="flex items-center justify-end gap-1">
                    Quantity
                    {sortBy === "quantity" && (
                      sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("location")}
                >
                  <div className="flex items-center gap-1">
                    Location / ASRS
                    {sortBy === "location" && (
                      sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("value")}
                >
                  <div className="flex items-center justify-end gap-1">
                    Value (QAR)
                    {sortBy === "value" && (
                      sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Owner
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Temp
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{item.item}</div>
                    <div className="text-xs text-gray-500">{item.sku}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={item.category === "In-House (CW)" ? "secondary" : "default"}>
                      {item.category}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="text-sm text-gray-900">{item.quantity.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">{item.unit}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{item.location}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      {item.asrs === "Sieger" && <Snowflake className="w-3 h-3" />}
                      {item.asrs === "Nova" && <Package className="w-3 h-3" />}
                      {item.asrs === "Toyota VNA BT" && <Boxes className="w-3 h-3" />}
                      {item.asrs === "Central Warehouse" && <Shield className="w-3 h-3" />}
                      {item.asrs}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="text-sm text-gray-900">{item.value.toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-700">{item.owner}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge 
                      variant={
                        item.status === "Available" ? "default" : 
                        item.status === "Reserved" ? "secondary" : 
                        "destructive"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-gray-600">{item.temperature}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onNavigate("form", "warehouse", "Inventory-Detail", item.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {sortedData.length} of {inventoryData.length} items
            </div>
            <div className="text-sm text-gray-600">
              Total Value: <span className="font-medium text-gray-900">QAR {totalValue.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Additional Reports */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <Card 
          className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onNavigate("report", "warehouse", "Inventory-Aging")}
        >
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h4 className="text-sm font-medium text-gray-900">Inventory Aging Report</h4>
          </div>
          <p className="text-xs text-gray-600">View stock by age and movement frequency</p>
        </Card>

        <Card 
          className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onNavigate("report", "warehouse", "Stock-Valuation")}
        >
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <h4 className="text-sm font-medium text-gray-900">Stock Valuation Report</h4>
          </div>
          <p className="text-xs text-gray-600">Detailed valuation by location and category</p>
        </Card>

        <Card 
          className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onNavigate("report", "warehouse", "Movement-Analysis")}
        >
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h4 className="text-sm font-medium text-gray-900">Movement Analysis</h4>
          </div>
          <p className="text-xs text-gray-600">Track inventory movements and turnover rates</p>
        </Card>
      </div>
    </div>
  );
}
