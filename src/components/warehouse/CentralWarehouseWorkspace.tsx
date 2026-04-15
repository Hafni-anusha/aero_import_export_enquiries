import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  Shield,
  FileText,
  Users,
  DollarSign,
  Warehouse,
  Package,
  TrendingUp,
  Plus,
  List
} from "lucide-react";

interface CentralWarehouseWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CentralWarehouseWorkspace({ onNavigate }: CentralWarehouseWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate("workspace", "warehouse")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Warehouse
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Central Warehouse (CW) Operations</h1>
        <p className="text-gray-600">
          In-house inventory management with 4-point custodianship and virtual warehouse system
        </p>
      </div>

      {/* Key Concepts */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-4 border-l-4 border-l-purple-600">
          <h4 className="text-sm font-medium text-gray-900 mb-2">CW Role</h4>
          <p className="text-xs text-gray-600">
            Manages <strong>in-house inventory only</strong> (Category A), not trading stock
          </p>
        </Card>
        <Card className="p-4 border-l-4 border-l-blue-600">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Custodianship Model</h4>
          <p className="text-xs text-gray-600">
            CW holds <strong>custody only</strong>, NOT ownership. 4-party accountability structure
          </p>
        </Card>
        <Card className="p-4 border-l-4 border-l-green-600">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Revenue Model</h4>
          <p className="text-xs text-gray-600">
            CW <strong>cannot sell</strong>. Charges only for storage/handling services
          </p>
        </Card>
      </div>

      {/* Main Operations */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* CW Receipts */}
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">CW Receipts</h3>
              <p className="text-sm text-gray-500">In-House Stock Management</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Receive and manage in-house inventory through purchase orders, asset retirement, and scrap transfers
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "warehouse", "Central-Warehouse", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Receipt
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Central-Warehouse")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* 4-Point Custodianship */}
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Custodianship Records</h3>
              <p className="text-sm text-gray-500">4-Point Accountability</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Track the 4-party custodianship: Holder, HOD, Owner, and Accounts ratification
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "CW-Custodianship")}
            >
              <Shield className="w-4 h-4 mr-1" />
              View Records
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "CW-Custodianship-Report")}
            >
              <FileText className="w-4 h-4 mr-1" />
              Report
            </Button>
          </div>
        </Card>

        {/* Storage Billing */}
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Storage Billing</h3>
              <p className="text-sm text-gray-500">Landed Cost & Charges</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Calculate landed costs and manage storage billing with free period and consolidated invoicing
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "CW-Storage-Billing")}
            >
              <DollarSign className="w-4 h-4 mr-1" />
              View Billing
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "CW-Financial-Report")}
            >
              <TrendingUp className="w-4 h-4 mr-1" />
              Financial Report
            </Button>
          </div>
        </Card>

        {/* Virtual Warehouse */}
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Warehouse className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Virtual Warehouse</h3>
              <p className="text-sm text-gray-500">Multi-Location Inventory</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            View inventory across multiple physical locations (45, CCQ, HO, Man-Tech) organized by owner company
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "CW-Virtual-Inventory")}
            >
              <Warehouse className="w-4 h-4 mr-1" />
              View Inventory
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "CW-Location-Report")}
            >
              <FileText className="w-4 h-4 mr-1" />
              Location Report
            </Button>
          </div>
        </Card>
      </div>

      {/* Stock Categories */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Stock Categories & Sources</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Four Stock Categories</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                <Badge variant="default">1</Badge>
                <span className="text-sm text-gray-700">New Purchase</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                <Badge variant="default">2</Badge>
                <span className="text-sm text-gray-700">Used Item</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                <Badge variant="default">3</Badge>
                <span className="text-sm text-gray-700">Recycled Goods</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                <Badge variant="default">4</Badge>
                <span className="text-sm text-gray-700">Abandoned Item</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Three Stock Sources</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                <Badge variant="secondary">1</Badge>
                <span className="text-sm text-gray-700">Purchase Order (Domestic/International)</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                <Badge variant="secondary">2</Badge>
                <span className="text-sm text-gray-700">Asset Retirement</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                <Badge variant="secondary">3</Badge>
                <span className="text-sm text-gray-700">Scrap Transfer</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Active CW Receipts</div>
          <div className="text-2xl text-gray-900">8</div>
          <div className="text-xs text-purple-600 mt-1">Category A stock</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Items in Custody</div>
          <div className="text-2xl text-gray-900">469</div>
          <div className="text-xs text-blue-600 mt-1">Across 4 locations</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Storage Revenue (MTD)</div>
          <div className="text-2xl text-gray-900">QAR 12.5K</div>
          <div className="text-xs text-green-600 mt-1">+8% vs last month</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Pending Distributions</div>
          <div className="text-2xl text-gray-900">3</div>
          <div className="text-xs text-orange-600 mt-1">Awaiting delivery</div>
        </Card>
      </div>

      {/* Recent CW Activity */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent CW Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-purple-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <Package className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">CWR-2025-0089 - Plastic buckets received</div>
                <div className="text-xs text-gray-500">Owner: CTC Project | End User: AFL | Location: 45</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">In Custody</Badge>
              <span className="text-xs text-gray-500">2 hours ago</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("form", "warehouse", "Central-Warehouse", "CWR-2025-0089")}
              >
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Landed cost calculated: QAR 1,135.00</div>
                <div className="text-xs text-gray-500">Base QAR 750 + IOR QAR 250 + CW QAR 100 + Storage QAR 35</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Billable</Badge>
              <span className="text-xs text-gray-500">3 hours ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Custodianship assigned - 4-point structure</div>
                <div className="text-xs text-gray-500">Holder: Ahmed | HOD: Fatima | Owner: CTC | Accounts: Youssef</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Active</Badge>
              <span className="text-xs text-gray-500">5 hours ago</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
