import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Package, 
  Truck, 
  Warehouse as WarehouseIcon, 
  RefreshCw, 
  BarChart3,
  ArrowRight,
  Shield,
  Boxes,
  Archive,
  ChevronRight
} from "lucide-react";

interface WarehouseMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function WarehouseMainWorkspace({ onNavigate }: WarehouseMainWorkspaceProps) {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Warehouse Operations</h1>
        <p className="text-gray-600">
          Complete warehouse management with ASRS integration (Sieger, Nova, Toyota VNA) and Central Warehouse operations
        </p>
      </div>

      {/* Main Operation Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Inbound Operations */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-600"
          onClick={() => onNavigate("workspace", "warehouse-inbound")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Inbound Operations</h3>
              <p className="text-sm text-gray-500">Receiving & Put-Away</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-3">
            Complete inbound process with ASN, receiving tally, LPN generation, and ASRS integration
          </p>
          <div className="flex items-center text-blue-600 text-sm font-medium">
            View Inbound Process
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>

        {/* Outbound Operations */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-600"
          onClick={() => onNavigate("workspace", "warehouse-outbound")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Outbound Operations</h3>
              <p className="text-sm text-gray-500">Picking & Dispatch</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-3">
            Customer orders, stock allocation (FIFO/FEFO/LIFO), load consolidation, and delivery management
          </p>
          <div className="flex items-center text-green-600 text-sm font-medium">
            View Outbound Process
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>

        {/* Central Warehouse (CW) */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-purple-600"
          onClick={() => onNavigate("workspace", "warehouse-central")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Central Warehouse (CW)</h3>
              <p className="text-sm text-gray-500">In-House Inventory</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-3">
            4-point custodianship, landed cost calculation, storage billing, and virtual warehouse management
          </p>
          <div className="flex items-center text-purple-600 text-sm font-medium">
            View Central Warehouse
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>
      </div>

      {/* Secondary Operations */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Internal Operations */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-600"
          onClick={() => onNavigate("workspace", "warehouse-internal")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Internal Operations</h3>
              <p className="text-sm text-gray-500">Transfers & Adjustments</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-3">
            Internal transfers with barcode control, cycle counts, stock adjustments, and custodian accountability
          </p>
          <div className="flex items-center text-orange-600 text-sm font-medium">
            View Internal Operations
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>

        {/* ASRS Systems */}
        <Card 
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-teal-600"
          onClick={() => onNavigate("workspace", "warehouse-asrs")}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <Boxes className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <h3 className="text-gray-900">ASRS Systems</h3>
              <p className="text-sm text-gray-500">Automated Storage & Retrieval</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-3">
            Sieger (QFZ Cold Storage), Nova (Tote-Based), and Toyota VNA BT systems integration
          </p>
          <div className="flex items-center text-teal-600 text-sm font-medium">
            View ASRS Systems
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Active ASNs</div>
          <div className="text-2xl text-gray-900">23</div>
          <div className="text-xs text-green-600 mt-1">+5 today</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Pending Pick Lists</div>
          <div className="text-2xl text-gray-900">12</div>
          <div className="text-xs text-blue-600 mt-1">2 urgent</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">CW Receipts (In-House)</div>
          <div className="text-2xl text-gray-900">8</div>
          <div className="text-xs text-purple-600 mt-1">Category A stock</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Internal Transfers</div>
          <div className="text-2xl text-gray-900">6</div>
          <div className="text-xs text-orange-600 mt-1">3 in progress</div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-3">
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("form", "warehouse", "ASN", "new")}
          >
            <Package className="w-4 h-4 mr-2" />
            New ASN (Inbound)
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("form", "warehouse", "Customer-Order", "new")}
          >
            <Truck className="w-4 h-4 mr-2" />
            New Customer Order
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("form", "warehouse", "Central-Warehouse", "new")}
          >
            <Shield className="w-4 h-4 mr-2" />
            New CW Receipt
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("form", "warehouse", "Internal-Transfer", "new")}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            New Internal Transfer
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("list", "warehouse", "GRN")}
          >
            <Archive className="w-4 h-4 mr-2" />
            View All GRNs
          </Button>
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={() => onNavigate("report", "warehouse", "Inventory-Report")}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Inventory Report
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6 mt-6">
        <h3 className="text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">ASN-2025-0234 received</div>
                <div className="text-xs text-gray-500">Sieger ASRS - 50 containers</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">2 hours ago</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("list", "warehouse", "ASN")}>
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <Shield className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">CWR-2025-0089 - In-house stock received</div>
                <div className="text-xs text-gray-500">CTC Project - Custodianship assigned</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">4 hours ago</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("list", "warehouse", "Central-Warehouse")}>
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <Truck className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Load LID-2025-0456 dispatched</div>
                <div className="text-xs text-gray-500">3 delivery orders - Truck TRK-045</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">5 hours ago</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("list", "warehouse", "Goods-Dispatch")}>
                View
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
