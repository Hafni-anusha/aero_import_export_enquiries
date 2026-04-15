import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  FileText,
  Search,
  DollarSign,
  Briefcase,
  Package,
  Ship,
  FileCheck,
  Shield,
  Truck,
  Plane,
  Send,
  Globe,
  Receipt,
  Plus,
  List
} from "lucide-react";

interface ExportFreightWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ExportFreightWorkspace({ onNavigate }: ExportFreightWorkspaceProps) {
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
        <h1 className="text-gray-900 mb-2">Export Freight Forwarding</h1>
        <p className="text-gray-600">
          Complete outbound cargo management lifecycle - from inquiry to shipment dispatch and financial closure
        </p>
      </div>

      {/* Export Process Flow */}
      <Card className="p-6 mb-6 border-l-4 border-l-blue-600">
        <h3 className="text-gray-900 mb-4">Export Process Workflow</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Badge variant="default">1. Inquiry</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">2. Survey</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">3. Rate Request</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">4. Quotation</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">5. Job Creation</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">6. Packing</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">7. Documentation</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">8. Transport</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">9. Customs</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">10. Dispatch</Badge>
            <div className="w-6 h-0.5 bg-gray-300" />
            <Badge variant="default">11. Closure</Badge>
          </div>
        </div>
      </Card>

      {/* Main Process Stages */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Stage 1: Inquiry & Quotation */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Inquiry & Quotation</h3>
              <p className="text-sm text-gray-500">Stage 1-4</p>
            </div>
          </div>
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Inquiry Registration with customer & shipment details</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Survey for Aero Mobility (Personal Effects)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Rate request to agents & carriers</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <span>Quotation preparation with markup & approval</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "freight", "Export-Inquiry", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Inquiry
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Export-Inquiries")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Stage 2: Job & Operations */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Job & Operations</h3>
              <p className="text-sm text-gray-500">Stage 5-8</p>
            </div>
          </div>
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Job/JIP creation with credit & spending limit checks</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Packing & collection (Aero Mobility mandatory)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Documentation (CI, PL, COO, attestations)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
              <span>Freight booking (Air/Sea/Land) & insurance</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("form", "freight", "Export-Job", "new")}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Job
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Export-Jobs")}
            >
              <List className="w-4 h-4 mr-1" />
              View All
            </Button>
          </div>
        </Card>

        {/* Stage 3: Dispatch & Closure */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Send className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Dispatch & Closure</h3>
              <p className="text-sm text-gray-500">Stage 9-11</p>
            </div>
          </div>
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Transport to port (Hamad Port/Airport/Border)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Customs clearance & inspection</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Pre-alert, VGM, SI & BL confirmation</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5" />
              <span>Destination coordination & invoicing</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Export-Dispatch")}
            >
              <Ship className="w-4 h-4 mr-1" />
              Dispatched
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("list", "freight", "Export-Closed")}
            >
              <FileCheck className="w-4 h-4 mr-1" />
              Closed Jobs
            </Button>
          </div>
        </Card>
      </div>

      {/* Job Types */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">Export Job Types & Categories</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Direct Clearance</h4>
            <p className="text-xs text-gray-600">Non-routed jobs directly for clearance team without inquiry process</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Routed Jobs</h4>
            <p className="text-xs text-gray-600">Full cycle: Inquiry → Rate Request → Quotation → Job</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Aero Mobility</h4>
            <p className="text-xs text-gray-600">Personal effects with mandatory packing, survey & inventory</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Cross-Trading</h4>
            <p className="text-xs text-gray-600">Origin-destination coordination only, no local operations</p>
          </div>
        </div>
      </Card>

      {/* Transport Modes Details */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Plane className="w-6 h-6 text-blue-600" />
            <h3 className="text-gray-900">Air Freight Export</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div>• Master AWB & House AWB generation</div>
            <div>• Time-sensitive & high-value cargo</div>
            <div>• Hamad International Airport clearance</div>
            <div>• Pre-alert to destination agent</div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onNavigate("list", "freight", "Air-Export")}
          >
            View Air Export Jobs
          </Button>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Ship className="w-6 h-6 text-green-600" />
            <h3 className="text-gray-900">Sea Freight Export</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div>• FCL/LCL containerized shipments</div>
            <div>• MBL & HBL (Draft/Non-negotiable/Original)</div>
            <div>• VGM & SI mandatory submission</div>
            <div>• Hamad Port operations</div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onNavigate("list", "freight", "Sea-Export")}
          >
            View Sea Export Jobs
          </Button>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Truck className="w-6 h-6 text-orange-600" />
            <h3 className="text-gray-900">Land Freight Export</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div>• FTL/LTL GCC cross-border movements</div>
            <div>• Truck Consignment Note (TCN)</div>
            <div>• Abu Samra border clearance</div>
            <div>• Regional destination tracking</div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onNavigate("list", "freight", "Land-Export")}
          >
            View Land Export Jobs
          </Button>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Active Inquiries</div>
          <div className="text-2xl text-gray-900">23</div>
          <div className="text-xs text-blue-600 mt-1">12 pending quotation</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Jobs in Progress</div>
          <div className="text-2xl text-gray-900">34</div>
          <div className="text-xs text-green-600 mt-1">8 ready for dispatch</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Awaiting Customs</div>
          <div className="text-2xl text-gray-900">12</div>
          <div className="text-xs text-orange-600 mt-1">6 at port</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Dispatched (MTD)</div>
          <div className="text-2xl text-gray-900">89</div>
          <div className="text-xs text-purple-600 mt-1">+15 this week</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Export Revenue</div>
          <div className="text-2xl text-gray-900">QAR 267K</div>
          <div className="text-xs text-green-600 mt-1">+18% vs last month</div>
        </Card>
      </div>

      {/* Recent Export Activity */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent Export Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Plane className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Air Export EXP-AIR-2025-0234 - Pre-alert sent</div>
                <div className="text-xs text-gray-500">Qatar Airways | AWB 176-12345678 | Doha → London | ETA: Dec 10</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Pre-Alert Sent</Badge>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <Ship className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Sea Export EXP-SEA-2025-0456 - VGM & SI submitted</div>
                <div className="text-xs text-gray-500">Maersk Line | Container TCLU1234567 | Hamad Port → Singapore</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Documentation Complete</Badge>
              <span className="text-xs text-gray-500">4 hours ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <FileText className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Quotation QTN-EXP-2025-0789 approved</div>
                <div className="text-xs text-gray-500">Customer: Al-Khaleej Trading | Sea FCL to Jebel Ali | Ready for job creation</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Approved</Badge>
              <span className="text-xs text-gray-500">6 hours ago</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("form", "freight", "Export-Job", "new")}
              >
                Create Job
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
