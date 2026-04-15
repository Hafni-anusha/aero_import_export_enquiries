import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Ship, 
  Plane, 
  Truck, 
  Plus,
  FileText,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface ImportClearanceWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ImportClearanceWorkspace({ onNavigate }: ImportClearanceWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Import Clearance Operations</h1>
          <p className="text-gray-600">
            Sea, Air & Land Import Clearance | JIP Management | Bayan Filing
          </p>
        </div>
        <Button onClick={() => onNavigate("form", "customs-import", "JIP", "new")}>
          <Plus className="w-4 h-4 mr-2" />
          New JIP
        </Button>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Active JIPs</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-blue-600">45</div>
          <p className="text-xs text-gray-500 mt-1">Pending conversion</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Sea Clearance</span>
            <Ship className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-purple-600">28</div>
          <p className="text-xs text-gray-500 mt-1">Active jobs</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Air Clearance</span>
            <Plane className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-green-600">34</div>
          <p className="text-xs text-gray-500 mt-1">Active jobs</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Land Clearance</span>
            <Truck className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-orange-600">12</div>
          <p className="text-xs text-gray-500 mt-1">Active jobs</p>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Completed Today</span>
            <CheckCircle className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-teal-600">18</div>
          <p className="text-xs text-gray-500 mt-1">Delivered</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* JIP Management */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">JIP (Job in Progress)</h3>
                <p className="text-gray-500 text-sm">Pre-alert management</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Active</p>
                <p className="text-gray-900">45</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Approaching ETA</p>
                <p className="text-orange-600">8</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "customs-import", "JIP")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "customs-import", "JIP", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Sea Import */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Ship className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Sea Import Jobs</h3>
                <p className="text-gray-500 text-sm">Hamad Port clearance</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">In Clearance</p>
                <p className="text-gray-900">18</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Ready for Delivery</p>
                <p className="text-green-600">10</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "customs-import", "Import-Job-Sea")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "customs-import", "Import-Job-Sea", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Air Import */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-green-100 p-2 rounded-lg">
                <Plane className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Air Import Jobs</h3>
                <p className="text-gray-500 text-sm">HIA clearance</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">In Clearance</p>
                <p className="text-gray-900">24</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Ready for Delivery</p>
                <p className="text-green-600">10</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "customs-import", "Import-Job-Air")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "customs-import", "Import-Job-Air", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Land Import */}
          <Card className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Truck className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Land Import Jobs</h3>
                <p className="text-gray-500 text-sm">Abu Samra border</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">In Clearance</p>
                <p className="text-gray-900">8</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-xs text-gray-500">Ready for Delivery</p>
                <p className="text-green-600">4</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => onNavigate("list", "customs-import", "Import-Job-Land")}
              >
                View All
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onNavigate("form", "customs-import", "Import-Job-Land", "new")}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Clearance Alerts */}
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Clearance Alerts</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-gray-900 mb-1">JIPs Near ETA</p>
                <p className="text-xs text-gray-500 mb-2">8 jobs require conversion</p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => onNavigate("list", "customs-import", "JIP")}>
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-900 mb-1">Pending Documents</p>
                <p className="text-xs text-gray-500 mb-2">12 jobs awaiting originals</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-900 mb-1">Credit Approval</p>
                <p className="text-xs text-gray-500 mb-2">5 jobs pending approval</p>
                <Button size="sm" variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          </Card>

          {/* Clearance Status */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Clearance Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">JIP (Pre-Alert)</span>
                </div>
                <span className="text-sm text-gray-900">45</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">In Clearance</span>
                </div>
                <span className="text-sm text-gray-900">50</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Cleared</span>
                </div>
                <span className="text-sm text-gray-900">24</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">Delivered</span>
                </div>
                <span className="text-sm text-gray-900">18</span>
              </div>
            </div>
          </Card>

          {/* Gateway Distribution */}
          <Card className="p-5">
            <h3 className="text-gray-900 mb-4">Gateway Master</h3>
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Hamad Port</span>
                  <span className="text-sm text-gray-900">28 jobs</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">HIA (Airport)</span>
                  <span className="text-sm text-gray-900">34 jobs</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Abu Samra</span>
                  <span className="text-sm text-gray-900">12 jobs</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Free Zone</span>
                  <span className="text-sm text-gray-900">8 jobs</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
