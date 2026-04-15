import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  RefreshCw,
  List,
  Plus,
  BarChart3,
  Package,
  AlertCircle,
  CheckCircle
} from "lucide-react";

interface InternalOperationsWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function InternalOperationsWorkspace({ onNavigate }: InternalOperationsWorkspaceProps) {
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
        <h1 className="text-gray-900 mb-2">Internal Operations</h1>
        <p className="text-gray-600">
          Barcode-controlled warehouse movements with custodian accountability and variance management
        </p>
      </div>

      {/* Main Operations */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Internal Transfers */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Internal Transfers</h3>
              <p className="text-sm text-gray-500">Warehouse-to-Warehouse Movements</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Manage internal stock transfers with barcode control, custodian handover, and full accountability framework
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "warehouse", "Internal-Transfer", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Transfer
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Internal-Transfer")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Cycle Count */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Cycle Count</h3>
              <p className="text-sm text-gray-500">Physical Inventory Verification</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Regular cycle counts with barcode scanning to ensure inventory accuracy and reconciliation
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "warehouse", "Cycle-Count", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Count
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Cycle-Count")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Stock Adjustments */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Stock Adjustments</h3>
              <p className="text-sm text-gray-500">Variance Resolution</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Process inventory adjustments with supervisor approval and proper documentation
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "warehouse", "Stock-Adjustment", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Adjustment
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Stock-Adjustment")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Reports */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Reports & Analytics</h3>
              <p className="text-sm text-gray-500">Transfer & Accuracy Analysis</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Comprehensive reports on transfer activity, inventory accuracy, and variance trends
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "Transfer-Report")}
            >
              <BarChart3 className="w-4 h-4 mr-1" />
              Transfer Report
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "Accuracy-Report")}
            >
              <BarChart3 className="w-4 h-4 mr-1" />
              Accuracy Report
            </Button>
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Active Transfers</div>
          <div className="text-2xl text-gray-900">6</div>
          <div className="text-xs text-orange-600 mt-1">3 in progress</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Pending Cycle Counts</div>
          <div className="text-2xl text-gray-900">4</div>
          <div className="text-xs text-blue-600 mt-1">2 due this week</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Adjustments (MTD)</div>
          <div className="text-2xl text-gray-900">12</div>
          <div className="text-xs text-yellow-600 mt-1">-3 vs last month</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Inventory Accuracy</div>
          <div className="text-2xl text-gray-900">98.5%</div>
          <div className="text-xs text-green-600 mt-1">+0.3% improvement</div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent Internal Operations</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-orange-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                <RefreshCw className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">IT-2025-0456 - Temperature zone transfer</div>
                <div className="text-xs text-gray-500">From: Location 45 → To: CCQ Cold Storage | 20 units</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">In Progress</Badge>
              <span className="text-xs text-gray-500">1 hour ago</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("form", "warehouse", "Internal-Transfer", "IT-2025-0456")}
              >
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Cycle Count CC-2025-0089 completed</div>
                <div className="text-xs text-gray-500">Zone A | 245 items counted | 100% accuracy</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Completed</Badge>
              <span className="text-xs text-gray-500">3 hours ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Stock adjustment SA-2025-0123 approved</div>
                <div className="text-xs text-gray-500">Damaged goods write-off | 3 units | Supervisor: Fatima Al-Kuwari</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Approved</Badge>
              <span className="text-xs text-gray-500">5 hours ago</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
