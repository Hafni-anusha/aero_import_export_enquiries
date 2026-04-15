import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Wrench, 
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Package,
  DollarSign
} from "lucide-react";

interface MaintenanceRepairWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function MaintenanceRepairWorkspace({ onNavigate }: MaintenanceRepairWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Maintenance & Repair (MNR)</h1>
          <p className="text-gray-600">
            Workshop Operations | Scheduled Maintenance | Asset Repair Management
          </p>
        </div>
        <Button onClick={() => onNavigate("form", "transport-maintenance", "MNR-Inquiry", "new")}>
          <Plus className="w-4 h-4 mr-2" />
          Create MNR Request
        </Button>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Active MNR Jobs</span>
            <Wrench className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-orange-600">12</div>
          <p className="text-xs text-gray-500 mt-1">In workshop</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Scheduled This Week</span>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-blue-600">8</div>
          <p className="text-xs text-gray-500 mt-1">Planned maintenance</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Pending Inquiries</span>
            <Clock className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-purple-600">4</div>
          <p className="text-xs text-gray-500 mt-1">Awaiting assessment</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Completed Today</span>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-green-600">5</div>
          <p className="text-xs text-gray-500 mt-1">Ready for handover</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Parts Cost (MTD)</span>
            <DollarSign className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-teal-600">QAR 34.5K</div>
          <p className="text-xs text-gray-500 mt-1">Inventory consumed</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* MNR Jobs */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Wrench className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">MNR Jobs</h3>
                <p className="text-gray-500 text-sm">Active repair work orders</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">In Progress</p>
                <p className="text-gray-900">8</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Quality Check</p>
                <p className="text-gray-900">4</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-maintenance", "MNR-Job")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-maintenance", "MNR-Job", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Scheduled Maintenance */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Scheduled Maintenance</h3>
                <p className="text-gray-500 text-sm">Preventive maintenance</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">This Week</p>
                <p className="text-gray-900">8</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Overdue</p>
                <p className="text-red-600">2</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-maintenance", "Scheduled-Maintenance")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-maintenance", "Scheduled-Maintenance", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* MNR Inquiries */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">MNR Inquiries</h3>
                <p className="text-gray-500 text-sm">Pending assessment</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Intercompany</p>
                <p className="text-gray-900">2</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Third Party</p>
                <p className="text-gray-900">2</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-maintenance", "MNR-Inquiry")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-maintenance", "MNR-Inquiry", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Workshop Inventory */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-green-100 p-2 rounded-lg">
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Workshop Inventory</h3>
                <p className="text-gray-500 text-sm">Spare parts & consumables</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Total Items</p>
                <p className="text-gray-900">156</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Low Stock</p>
                <p className="text-orange-600">12</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-maintenance", "Workshop-Inventory")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-maintenance", "Workshop-Inventory", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Maintenance Alerts */}
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Maintenance Alerts</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-gray-900 mb-1">Overdue Service</p>
                <p className="text-xs text-gray-500 mb-2">2 vehicles past service date</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-900 mb-1">Low Stock Items</p>
                <p className="text-xs text-gray-500 mb-2">12 parts below reorder level</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-900 mb-1">Pending Approvals</p>
                <p className="text-xs text-gray-500 mb-2">3 estimates awaiting approval</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          </Card>

          {/* Workshop Status */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Workshop Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">In Progress</span>
                </div>
                <span className="text-sm text-gray-900">8</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Quality Check</span>
                </div>
                <span className="text-sm text-gray-900">4</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Ready</span>
                </div>
                <span className="text-sm text-gray-900">5</span>
              </div>
            </div>
          </Card>

          {/* Recent Completions */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Recent Completions</h3>
            <div className="space-y-3">
              <div className="p-2 bg-gray-50 rounded">
                <p className="text-sm text-gray-900">MNR-2025-0089</p>
                <p className="text-xs text-gray-500">TRK-045 • Brake Service</p>
                <p className="text-xs text-green-600 mt-1">Completed 2h ago</p>
              </div>
              <div className="p-2 bg-gray-50 rounded">
                <p className="text-sm text-gray-900">MNR-2025-0088</p>
                <p className="text-xs text-gray-500">TRK-032 • Engine Repair</p>
                <p className="text-xs text-green-600 mt-1">Completed 5h ago</p>
              </div>
              <div className="p-2 bg-gray-50 rounded">
                <p className="text-sm text-gray-900">MNR-2025-0087</p>
                <p className="text-xs text-gray-500">TRL-019 • Tire Replacement</p>
                <p className="text-xs text-green-600 mt-1">Completed Today</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
