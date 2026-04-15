import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Users, 
  Plus,
  AlertTriangle,
  CheckCircle,
  FileText,
  Calendar,
  ShieldAlert
} from "lucide-react";

interface DriverManagementWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function DriverManagementWorkspace({ onNavigate }: DriverManagementWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Driver Management</h1>
          <p className="text-gray-600">
            Driver Configuration | Compliance Tracking | Handover Management
          </p>
        </div>
        <Button onClick={() => onNavigate("form", "transport-drivers", "Driver-Master", "new")}>
          <Plus className="w-4 h-4 mr-2" />
          Register New Driver
        </Button>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Total Drivers</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-blue-600">38</div>
          <p className="text-xs text-gray-500 mt-1">Active roster</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">On Duty</span>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-green-600">28</div>
          <p className="text-xs text-gray-500 mt-1">Active trips</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">License Renewals</span>
            <Calendar className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-orange-600">3</div>
          <p className="text-xs text-gray-500 mt-1">Due in 30 days</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Traffic Violations</span>
            <ShieldAlert className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-red-600">8</div>
          <p className="text-xs text-gray-500 mt-1">This month</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Compliance Rate</span>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-green-600">95%</div>
          <p className="text-xs text-gray-500 mt-1">All documents valid</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Driver Master */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Driver Master</h3>
                <p className="text-gray-500 text-sm">Driver profiles & records</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Pool A</p>
                <p className="text-gray-900">18</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Pool B</p>
                <p className="text-gray-900">20</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-drivers", "Driver-Master")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-drivers", "Driver-Master", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Driver Handover */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Driver Handover</h3>
                <p className="text-gray-500 text-sm">Vehicle handover records</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Pending</p>
                <p className="text-gray-900">5</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">This Week</p>
                <p className="text-gray-900">12</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-drivers", "Driver-Handover")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-drivers", "Driver-Handover", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Traffic Violations */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-red-100 p-2 rounded-lg">
                <ShieldAlert className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Traffic Violations</h3>
                <p className="text-gray-500 text-sm">Violation tracking & fines</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">This Month</p>
                <p className="text-red-600">8</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Total Fines</p>
                <p className="text-gray-900">QAR 3,500</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-drivers", "Traffic-Violation")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-drivers", "Traffic-Violation", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* License Renewals */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">License Renewals</h3>
                <p className="text-gray-500 text-sm">License compliance tracking</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Due Soon</p>
                <p className="text-orange-600">3</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Valid</p>
                <p className="text-green-600">35</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "transport-drivers", "License-Renewal")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "transport-drivers", "License-Renewal", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Compliance Alerts */}
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Compliance Alerts</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-gray-900 mb-1">License Expiring</p>
                <p className="text-xs text-gray-500 mb-2">3 drivers in 15 days</p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => onNavigate("list", "transport-drivers", "License-Renewal")}>
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-900 mb-1">Unpaid Violations</p>
                <p className="text-xs text-gray-500 mb-2">5 fines pending payment</p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => onNavigate("list", "transport-drivers", "Traffic-Violation")}>
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-900 mb-1">Gate Pass Expiry</p>
                <p className="text-xs text-gray-500 mb-2">4 passes expiring soon</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          </Card>

          {/* Driver Availability */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Driver Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">On Duty</span>
                </div>
                <span className="text-sm text-gray-900">28</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Available</span>
                </div>
                <span className="text-sm text-gray-900">8</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <span className="text-sm text-gray-700">Off Duty</span>
                </div>
                <span className="text-sm text-gray-900">2</span>
              </div>
            </div>
          </Card>

          {/* Pool Distribution */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Pool Distribution</h3>
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pool A - HDV</span>
                  <span className="text-sm text-gray-900">18 drivers</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pool B - Trucks</span>
                  <span className="text-sm text-gray-900">12 drivers</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pool C - LMV</span>
                  <span className="text-sm text-gray-900">8 drivers</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Recent Violations */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Recent Violations</h3>
            <div className="space-y-3">
              <div className="p-2 bg-red-50 rounded border border-red-200">
                <p className="text-sm text-gray-900">Ahmed Al-Thani</p>
                <p className="text-xs text-gray-500">Speeding - QAR 500</p>
                <p className="text-xs text-red-600 mt-1">2 days ago</p>
              </div>
              <div className="p-2 bg-red-50 rounded border border-red-200">
                <p className="text-sm text-gray-900">Mohammed Hassan</p>
                <p className="text-xs text-gray-500">Parking - QAR 200</p>
                <p className="text-xs text-red-600 mt-1">5 days ago</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
