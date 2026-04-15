import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Truck, 
  Plus,
  Search,
  Filter,
  FileText,
  Wrench,
  AlertCircle,
  CheckCircle,
  DollarSign,
  Gauge,
  Calendar
} from "lucide-react";

interface FleetManagementWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function FleetManagementWorkspace({ onNavigate }: FleetManagementWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Fleet Management</h1>
          <p className="text-gray-600">
            Truck & Trailer Configuration | Asset Management | Compliance Tracking
          </p>
        </div>
        <Button onClick={() => onNavigate("form", "transport-fleet", "Truck-Trailer-Master", "new")}>
          <Plus className="w-4 h-4 mr-2" />
          Register New Asset
        </Button>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Total Fleet</span>
            <Truck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-gray-900">45 Units</div>
          <p className="text-xs text-gray-500 mt-1">42 Live, 3 Under Repair</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Live Assets</span>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-green-600">42</div>
          <p className="text-xs text-gray-500 mt-1">Available for operations</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Under Repair</span>
            <Wrench className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-orange-600">3</div>
          <p className="text-xs text-gray-500 mt-1">In workshop</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Due for Service</span>
            <Calendar className="w-4 h-4 text-yellow-600" />
          </div>
          <div className="text-yellow-600">8</div>
          <p className="text-xs text-gray-500 mt-1">Scheduled this month</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Compliance Alerts</span>
            <AlertCircle className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-red-600">6</div>
          <p className="text-xs text-gray-500 mt-1">Renewals due</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* DocType Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Truck/Trailer Master */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Truck/Trailer Master</h3>
                <p className="text-gray-500 text-sm">Asset registry and configuration</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Tractors</p>
                <p className="text-gray-900">28</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Trailers</p>
                <p className="text-gray-900">17</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-fleet", "Truck-Trailer-Master")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-fleet", "Truck-Trailer-Master", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Tire Management */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Gauge className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Tire Management</h3>
                <p className="text-gray-500 text-sm">Tire tracking and relocation</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Active Tires</p>
                <p className="text-gray-900">180</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Due for Rotation</p>
                <p className="text-yellow-600">12</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-fleet", "Tire-Management")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-fleet", "Tire-Management", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Fuel & Fleet Cards */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-green-100 p-2 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Fuel & Fleet Cards</h3>
                <p className="text-gray-500 text-sm">Fuel expenses and tracking</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">This Month</p>
                <p className="text-gray-900">QAR 45,230</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Avg KM/L</p>
                <p className="text-gray-900">3.2</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-fleet", "Fuel-Fleet-Card")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-fleet", "Fuel-Fleet-Card", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Gate Pass Requests */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Gate Pass Requests</h3>
                <p className="text-gray-500 text-sm">Access authorization management</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Active</p>
                <p className="text-green-600">12</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Expiring Soon</p>
                <p className="text-orange-600">4</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-fleet", "Gate-Pass-Request")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-fleet", "Gate-Pass-Request", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Alerts and Quick Actions Sidebar */}
        <div className="space-y-4">
          {/* Compliance Alerts */}
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h3 className="text-gray-900">Compliance Alerts</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm text-gray-900">Registration Renewals</p>
                  <Badge variant="destructive">6</Badge>
                </div>
                <p className="text-xs text-gray-500 mb-2">Due within 30 days</p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => onNavigate("list", "transport-compliance", "Registration-Renewal")}>
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm text-gray-900">Insurance Expiry</p>
                  <Badge className="bg-orange-600">3</Badge>
                </div>
                <p className="text-xs text-gray-500 mb-2">Within grace period</p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => onNavigate("list", "transport-compliance", "Insurance-Tracking")}>
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm text-gray-900">Road Permits</p>
                  <Badge className="bg-yellow-600">4</Badge>
                </div>
                <p className="text-xs text-gray-500 mb-2">Renewal required</p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => onNavigate("list", "transport-compliance", "Road-Permit")}>
                  View Details
                </Button>
              </div>
            </div>
          </Card>

          {/* Asset Status Summary */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Asset Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">LIVE</span>
                </div>
                <span className="text-sm text-gray-900">42</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">REPAIR</span>
                </div>
                <span className="text-sm text-gray-900">3</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <span className="text-sm text-gray-700">IDLE</span>
                </div>
                <span className="text-sm text-gray-900">0</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">RENTAL</span>
                </div>
                <span className="text-sm text-gray-900">0</span>
              </div>
            </div>
          </Card>

          {/* Pool Management */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Vehicle Pools</h3>
            <div className="space-y-2">
              <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pool A - HDV</span>
                  <span className="text-sm text-gray-900">18 units</span>
                </div>
              </button>
              <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pool B - Trucks</span>
                  <span className="text-sm text-gray-900">15 units</span>
                </div>
              </button>
              <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pool C - LMV</span>
                  <span className="text-sm text-gray-900">12 units</span>
                </div>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
