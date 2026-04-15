import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  MapPin, 
  Plus,
  TrendingUp,
  Clock,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Package,
  Truck
} from "lucide-react";

interface TripManagementWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function TripManagementWorkspace({ onNavigate }: TripManagementWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Trip Management</h1>
          <p className="text-gray-600">
            Trip Creation | Execution | Monitoring | Financial Closure
          </p>
        </div>
        <Button onClick={() => onNavigate("form", "transport-trips", "Trip-Inquiry", "new")}>
          <Plus className="w-4 h-4 mr-2" />
          Create New Trip
        </Button>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Active Trips</span>
            <MapPin className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-blue-600">28</div>
          <p className="text-xs text-gray-500 mt-1">In progress</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Trip Inquiries</span>
            <Clock className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-purple-600">15</div>
          <p className="text-xs text-gray-500 mt-1">Pending assessment</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Console Jobs</span>
            <Package className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-green-600">7</div>
          <p className="text-xs text-gray-500 mt-1">Multi-container</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Third Party</span>
            <Truck className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-orange-600">9</div>
          <p className="text-xs text-gray-500 mt-1">Vendor trips</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Completed Today</span>
            <CheckCircle className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-teal-600">12</div>
          <p className="text-xs text-gray-500 mt-1">Awaiting closure</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Revenue Today</span>
            <DollarSign className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-indigo-600">QAR 18.5K</div>
          <p className="text-xs text-gray-500 mt-1">From 12 trips</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* DocType Cards */}
        <div className="lg:col-span-2 space-y-4">
          {/* Active Trips */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">Active Trips</h3>
                  <p className="text-gray-500 text-sm">Real-time trip monitoring</p>
                </div>
              </div>
              <Button 
                size="sm"
                onClick={() => onNavigate("list", "transport-trips", "Trip")}
              >
                View All
              </Button>
            </div>
            
            <div className="space-y-3">
              {/* Sample Active Trip */}
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => onNavigate("form", "transport-trips", "Trip", "TRP-2025-0089")}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">TRP-2025-0089</p>
                    <p className="text-sm text-gray-500">Doha → Al Wakrah</p>
                  </div>
                  <Badge className="bg-green-600">In Transit</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-gray-500">Driver</p>
                    <p className="text-gray-900">Ahmed Al-Thani</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Vehicle</p>
                    <p className="text-gray-900">TRK-045</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Progress</p>
                    <p className="text-gray-900">65%</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => onNavigate("form", "transport-trips", "Trip", "TRP-2025-0088")}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">TRP-2025-0088</p>
                    <p className="text-sm text-gray-500">Hamad Port → Industrial Area</p>
                  </div>
                  <Badge className="bg-blue-600">Loading</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-gray-500">Driver</p>
                    <p className="text-gray-900">Mohammed Hassan</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Vehicle</p>
                    <p className="text-gray-900">TRK-032</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Progress</p>
                    <p className="text-gray-900">15%</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => onNavigate("form", "transport-trips", "Trip", "TRP-2025-0087")}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">TRP-2025-0087</p>
                    <p className="text-sm text-gray-500">CY → Customer Site</p>
                  </div>
                  <Badge className="bg-orange-600">Delayed</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-gray-500">Driver</p>
                    <p className="text-gray-900">Ali Rashid</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Vehicle</p>
                    <p className="text-gray-900">TRK-019</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Delay</p>
                    <p className="text-orange-600">+2.5 hrs</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Trip Type Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Trip Inquiries */}
            <Card className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">Trip Inquiries</h3>
                  <p className="text-gray-500 text-sm">Pending assessment</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">Direct Customer</p>
                  <p className="text-gray-900">8</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">Intercompany</p>
                  <p className="text-gray-900">7</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => onNavigate("list", "transport-trips", "Trip-Inquiry")}
                >
                  View All
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onNavigate("form", "transport-trips", "Trip-Inquiry", "new")}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Console Jobs */}
            <Card className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Package className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">Console Jobs</h3>
                  <p className="text-gray-500 text-sm">Multi-container trips</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">Active</p>
                  <p className="text-gray-900">7</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">Sub-Jobs</p>
                  <p className="text-gray-900">45</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => onNavigate("list", "transport-trips", "Console-Job")}
                >
                  View All
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onNavigate("form", "transport-trips", "Console-Job", "new")}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Third Party Trips */}
            <Card className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Truck className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">Third Party Trips</h3>
                  <p className="text-gray-500 text-sm">Vendor vehicle trips</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">Active</p>
                  <p className="text-gray-900">9</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">This Month</p>
                  <p className="text-gray-900">67</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => onNavigate("list", "transport-trips", "Third-Party-Trip")}
                >
                  View All
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onNavigate("form", "transport-trips", "Third-Party-Trip", "new")}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* International Trips */}
            <Card className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">International Trips</h3>
                  <p className="text-gray-500 text-sm">Cross-border movements</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">Active</p>
                  <p className="text-gray-900">5</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-500">This Week</p>
                  <p className="text-gray-900">18</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => onNavigate("list", "transport-trips", "Trip", "?type=international")}
                >
                  View All
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Sidebar - Alerts and Quick Stats */}
        <div className="space-y-4">
          {/* Trip Alerts */}
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Trip Alerts</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-gray-900 mb-1">Delayed Trips</p>
                <p className="text-xs text-gray-500 mb-2">3 trips exceeded time limits</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-900 mb-1">Zone Violations</p>
                <p className="text-xs text-gray-500 mb-2">2 vehicles in restricted zones</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-900 mb-1">Detention Charges</p>
                <p className="text-xs text-gray-500 mb-2">5 trips with waiting time</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          </Card>

          {/* Trip Status Distribution */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Trip Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">In Transit</span>
                </div>
                <span className="text-sm text-gray-900">18</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Loading</span>
                </div>
                <span className="text-sm text-gray-900">6</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Unloading</span>
                </div>
                <span className="text-sm text-gray-900">4</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Delayed</span>
                </div>
                <span className="text-sm text-gray-900">3</span>
              </div>
            </div>
          </Card>

          {/* Today's Performance */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Today's Performance</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Completed</span>
                  <span className="text-sm text-gray-900">12 trips</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Revenue</span>
                  <span className="text-sm text-gray-900">QAR 18,500</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">On-Time Rate</span>
                  <span className="text-sm text-gray-900">89%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
