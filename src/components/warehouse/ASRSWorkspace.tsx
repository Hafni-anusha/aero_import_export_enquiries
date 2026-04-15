import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  Boxes,
  Snowflake,
  Package,
  Truck,
  Activity,
  List
} from "lucide-react";

interface ASRSWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ASRSWorkspace({ onNavigate }: ASRSWorkspaceProps) {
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
        <h1 className="text-gray-900 mb-2">ASRS Systems</h1>
        <p className="text-gray-600">
          Automated Storage and Retrieval Systems - Sieger, Nova, and Toyota VNA BT
        </p>
      </div>

      {/* ASRS Systems */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Sieger System */}
        <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Snowflake className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Sieger ASRS</h3>
              <p className="text-sm text-gray-500">QFZ Cold Storage</p>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600">
              <strong>Temperature:</strong> +5°C to -15°C
            </div>
            <div className="text-xs text-gray-600">
              <strong>Capacity:</strong> 68×20ft + 68×40ft containers
            </div>
            <div className="text-xs text-gray-600">
              <strong>Type:</strong> Cold storage facility
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Sieger-Operations")}
            >
              <Activity className="w-4 h-4 mr-1" />
              Operations
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "Sieger-Report")}
            >
              <List className="w-4 h-4 mr-1" />
              Reports
            </Button>
          </div>
        </Card>

        {/* Nova System */}
        <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-green-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Nova ASRS</h3>
              <p className="text-sm text-gray-500">Tote-Based System</p>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600">
              <strong>Type:</strong> 2-Lift Tote System
            </div>
            <div className="text-xs text-gray-600">
              <strong>Use:</strong> Chiller range fulfillment
            </div>
            <div className="text-xs text-gray-600">
              <strong>Capacity:</strong> High-density storage
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Nova-Operations")}
            >
              <Activity className="w-4 h-4 mr-1" />
              Operations
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "Nova-Report")}
            >
              <List className="w-4 h-4 mr-1" />
              Reports
            </Button>
          </div>
        </Card>

        {/* Toyota VNA BT System */}
        <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-orange-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Toyota VNA BT</h3>
              <p className="text-sm text-gray-500">Manual Barcode System</p>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="text-xs text-gray-600">
              <strong>Type:</strong> Very Narrow Aisle (VNA)
            </div>
            <div className="text-xs text-gray-600">
              <strong>Method:</strong> Manual barcode scanning
            </div>
            <div className="text-xs text-gray-600">
              <strong>Use:</strong> General warehouse operations
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onNavigate("list", "warehouse", "Toyota-VNA")}
            >
              <Activity className="w-4 h-4 mr-1" />
              Operations
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate("report", "warehouse", "VNA-Report")}
            >
              <List className="w-4 h-4 mr-1" />
              Reports
            </Button>
          </div>
        </Card>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-4 border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Sieger System</div>
            <Badge variant="default">Operational</Badge>
          </div>
          <div className="text-2xl text-gray-900 mb-1">124/136</div>
          <div className="text-xs text-gray-500">Containers occupied (91% utilization)</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-green-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Nova System</div>
            <Badge variant="default">Operational</Badge>
          </div>
          <div className="text-2xl text-gray-900 mb-1">2,345</div>
          <div className="text-xs text-gray-500">Totes in system (87% capacity)</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-orange-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Toyota VNA</div>
            <Badge variant="default">Operational</Badge>
          </div>
          <div className="text-2xl text-gray-900 mb-1">1,567</div>
          <div className="text-xs text-gray-500">Pallet positions (78% full)</div>
        </Card>
      </div>

      {/* Integration Overview */}
      <Card className="p-6 mb-6">
        <h3 className="text-gray-900 mb-4">ASRS Integration with Warehouse Operations</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Inbound Integration</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                <span>ASN automatically triggers ASRS put-away instructions</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                <span>LPN generation integrated with system-assigned locations</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
                <span>Real-time capacity monitoring and space optimization</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Outbound Integration</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                <span>Pick lists generate ASRS retrieval tasks automatically</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                <span>FIFO/FEFO/LIFO logic integrated with system selection</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5" />
                <span>Load consolidation optimized by ASRS zone picking</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent ASRS Activity */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Recent ASRS Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <Snowflake className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Sieger: Put-away completed - ASN-2025-0234</div>
                <div className="text-xs text-gray-500">68 containers stored in cold zone (-15°C) | 2 hours processing time</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Completed</Badge>
              <span className="text-xs text-gray-500">1 hour ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <Package className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Nova: Batch retrieval for pick list PL-2025-0567</div>
                <div className="text-xs text-gray-500">245 totes retrieved | FEFO allocation | 15 min cycle time</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">In Progress</Badge>
              <span className="text-xs text-gray-500">30 min ago</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-orange-50 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                <Truck className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <div className="text-sm text-gray-900">Toyota VNA: Manual pick completed</div>
                <div className="text-xs text-gray-500">Order CO-2025-0789 | 34 pallets | Barcode verified</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>Completed</Badge>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
