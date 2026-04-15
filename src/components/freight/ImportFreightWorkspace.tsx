import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  FileText,
  DollarSign,
  Briefcase,
  Anchor,
  Plane,
  Ship,
  Truck,
  Package,
  Warehouse,
  Receipt,
  FileCheck,
  Plus,
  List,
  AlertCircle
} from "lucide-react";

interface ImportFreightWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ImportFreightWorkspace({ onNavigate }: ImportFreightWorkspaceProps) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate("workspace", "freight")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Freight
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Import Freight Forwarding</h1>
        <p className="text-gray-600">
          Complete inbound cargo management lifecycle - from pre-alert receipt to final delivery and financial closure
        </p>
      </div>

      {/* Import Process Flow */}
      <Card className="p-6 mb-6 border-l-4 border-l-green-600">
        <h3 className="text-gray-900 mb-4">Import Process Workflow</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Badge variant="default">1. Inquiry</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">2. Rate Request</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">3. Quotation</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">4. Routing Order</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">5. Job Creation</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">6. Customs</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">7. Transport</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">8. Warehouse</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">9. Delivery</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">10. Closure</Badge>
          </div>
        </div>
      </Card>

      {/* Main Process Stages */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Stage 1: Inquiry & Quotation */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Inquiry & Quotation</h3>
              <p className="text-sm text-gray-500">Stage 1-4</p>
            </div>
          </div>
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Inquiry registration with customer details</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Rate request to overseas agents</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Quotation preparation & approval</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Routing order to overseas agent</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "freight", "Import-Inquiry", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Inquiry
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Import-Inquiries")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Stage 2: Job & Clearance */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Job & Clearance</h3>
              <p className="text-sm text-gray-500">Stage 5-7</p>
            </div>
          </div>
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Job/JIP creation based on arrival timeline</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Pre-alert receipt from overseas agent</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Customs clearance at port/airport/border</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>DO generation or collection from shipping line</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "freight", "Import-Job", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Job
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Import-Jobs")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Stage 3: Delivery & Closure */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Delivery & Closure</h3>
              <p className="text-sm text-gray-500">Stage 8-10</p>
            </div>
          </div>
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Transport arrangement (FCL/LCL)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Warehouse storage (if requested)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Direct delivery to customer location</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Invoicing & Final Accounts closure</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Import-Delivery")}
            >
              <Truck className="w-4 h-4 mr-1" />
              Deliveries
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Import-Closed")}
            >
              <FileCheck className="w-4 h-4 mr-1" />
              Closed Jobs
            </Button>
          </div>
        </Card>
      </div>

      {/* Job Types */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Import Job Types & Special Handling</h3>
        <div className="grid grid-cols-5 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Direct Clearance</h4>
            <p className="text-xs text-gray-600">Non-routed jobs directly assigned to clearance team</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Routed Jobs</h4>
            <p className="text-xs text-gray-600">Full cycle with inquiry, rate request & quotation</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Direct Delivery</h4>
            <p className="text-xs text-gray-600">Dangerous goods - direct delivery without port storage</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Delivery Against Payment</h4>
            <p className="text-xs text-gray-600">Cash on delivery - payment before cargo release</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Cross-Trading</h4>
            <p className="text-xs text-gray-600">Coordination-only jobs between origin & destination</p>
          </div>
        </div>
      </Card>

      {/* Transport Modes Details */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Plane className="w-6 h-6 text-blue-600" />
            <h3 className="text-gray-900">Air Freight Import</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div>• AWB tracking & pre-alert receipt</div>
            <div>• Hamad Airport cargo terminal clearance</div>
            <div>• LCL inspection at warehouse</div>
            <div>• Fast clearance for urgent shipments</div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onNavigate("list", "freight", "Air-Import")}
          >
            View Air Import Jobs
          </Button>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Ship className="w-6 h-6 text-green-600" />
            <h3 className="text-gray-900">Sea Freight Import</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div>• FCL/LCL container tracking</div>
            <div>• Hamad Port operations</div>
            <div>• DO collection & inspection</div>
            <div>• Container transport coordination</div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onNavigate("list", "freight", "Sea-Import")}
          >
            View Sea Import Jobs
          </Button>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Truck className="w-6 h-6 text-orange-600" />
            <h3 className="text-gray-900">Land Freight Import</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div>• GCC cross-border movements</div>
            <div>• Abu Samra border clearance</div>
            <div>• TCN tracking & documentation</div>
            <div>• Regional coordination</div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onNavigate("list", "freight", "Land-Import")}
          >
            View Land Import Jobs
          </Button>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Active Inquiries</div>
          <div className="text-2xl text-gray-900">18</div>
          <div className="text-xs text-green-600 mt-1">9 pending quotation</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Jobs in Progress</div>
          <div className="text-2xl text-gray-900">28</div>
          <div className="text-xs text-blue-600 mt-1">15 awaiting clearance</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">At Warehouse</div>
          <div className="text-2xl text-gray-900">7</div>
          <div className="text-xs text-purple-600 mt-1">4 pending delivery</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Delivered (MTD)</div>
          <div className="text-2xl text-gray-900">76</div>
          <div className="text-xs text-orange-600 mt-1">+12 this week</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Import Revenue</div>
          <div className="text-2xl text-gray-900">QAR 189K</div>
          <div className="text-xs text-green-600 mt-1">+12% vs last month</div>
        </Card>
      </div>

      {/* Payment Types & Special Features */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Payment Types & Controls</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-3 border-l-4 border-l-blue-600 bg-blue-50 rounded">
            <h4 className="text-sm font-medium text-gray-900 mb-1">Credit Agreement</h4>
            <p className="text-xs text-gray-600">Credit limit validation & spending limit checks</p>
          </div>
          <div className="p-3 border-l-4 border-l-green-600 bg-green-50 rounded">
            <h4 className="text-sm font-medium text-gray-900 mb-1">Cash Payment</h4>
            <p className="text-xs text-gray-600">Provisional invoice → Payment → Final invoice</p>
          </div>
          <div className="p-3 border-l-4 border-l-orange-600 bg-orange-50 rounded">
            <h4 className="text-sm font-medium text-gray-900 mb-1">LPO</h4>
            <p className="text-xs text-gray-600">Local Purchase Order with company validation</p>
          </div>
          <div className="p-3 border-l-4 border-l-purple-600 bg-purple-50 rounded">
            <h4 className="text-sm font-medium text-gray-900 mb-1">Letter of Credit</h4>
            <p className="text-xs text-gray-600">Bank-guaranteed payment with document verification</p>
          </div>
        </div>
      </Card>

      {/* Recent Import Activity */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent Import Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <Ship className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Sea Import IMP-SEA-2025-0456 - Customs cleared</div>
                <div className="text-xs text-gray-500">MSC Line | Container MSCU9876543 | Dubai → Hamad Port | Ready for delivery</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Cleared</Badge>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Plane className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Air Import IMP-AIR-2025-0789 - Delivered to customer</div>
                <div className="text-xs text-gray-500">Emirates | AWB 176-87654321 | Mumbai → Doha | POD received</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Delivered</Badge>
              <span className="text-xs text-gray-500">4 hours ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-orange-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                <AlertCircle className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">IMP-SEA-2025-0234 - DO blocked (Delivery Against Payment)</div>
                <div className="text-xs text-gray-500">Payment pending QAR 12,500 | Customer: Al-Noor Trading</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="destructive">Payment Required</Badge>
              <span className="text-xs text-gray-500">1 day ago</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("form", "freight", "Import-Jobs", "IMP-SEA-2025-0234")}
              >
                View
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <Warehouse className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">IMP-LCL-2025-0567 - Stored at warehouse</div>
                <div className="text-xs text-gray-500">5 packages | Customer requested storage | Awaiting delivery instruction</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">At Warehouse</Badge>
              <span className="text-xs text-gray-500">2 days ago</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
