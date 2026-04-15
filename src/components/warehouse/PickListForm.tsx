import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft, Save, Printer, Scan, CheckCircle, AlertCircle,
  User, MapPin, Package, FileText, Clock
} from "lucide-react";

interface PickListFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function PickListForm({ docId, onNavigate }: PickListFormProps) {
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Pick-List")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Pick List" : `Pick List: PICK-2025-0456`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">In Progress</Badge>
                <Badge variant="outline">12 items</Badge>
                <span className="text-gray-500">From Order: ORD-2025-0234</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-2" />
            Print Pick List
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Progress
          </Button>
          <Button size="sm">
            <CheckCircle className="w-4 h-4 mr-2" />
            Complete Picking
          </Button>
        </div>
      </div>

      <Tabs defaultValue="picking" className="w-full">
        <TabsList>
          <TabsTrigger value="picking">Picking Process</TabsTrigger>
          <TabsTrigger value="ids">Multi-Level IDs</TabsTrigger>
          <TabsTrigger value="checklist">Outbound Checklist</TabsTrigger>
          <TabsTrigger value="accountability">Accountability</TabsTrigger>
        </TabsList>

        {/* Picking Process Tab */}
        <TabsContent value="picking" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Pick List Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label>Pick List ID</Label>
                <Input value={isNew ? "Auto-generated" : "PICK-2025-0456"} disabled />
              </div>
              <div>
                <Label>Order Reference</Label>
                <Input value="ORD-2025-0234" disabled />
              </div>
              <div>
                <Label>Customer</Label>
                <Input value="Al Jazeera Trading" disabled />
              </div>
              <div>
                <Label>Allocation Method</Label>
                <Badge variant="outline" className="mt-2">FIFO</Badge>
              </div>
              <div>
                <Label>Priority</Label>
                <Badge variant="destructive" className="mt-2">10-Hour Commitment</Badge>
              </div>
              <div>
                <Label>Picking Started</Label>
                <Input type="datetime-local" defaultValue="2025-11-25T15:30" />
              </div>
              <div>
                <Label>Assigned Picker *</Label>
                <Select defaultValue="emp1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emp1">Ahmed Al-Thani</SelectItem>
                    <SelectItem value="emp2">Mohammed Hassan</SelectItem>
                    <SelectItem value="emp3">Fatima Al-Kuwari</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Supervisor</Label>
                <Select defaultValue="sup1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sup1">Khalid Al-Mansouri</SelectItem>
                    <SelectItem value="sup2">Sara Al-Thani</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Expected Completion</Label>
                <Input type="datetime-local" defaultValue="2025-11-25T16:15" />
              </div>
            </div>
          </Card>

          <Card className="p-6 mb-6">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded mb-4">
              <div className="flex items-start gap-3">
                <Scan className="w-5 h-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Manual Barcode Scanning Process</h4>
                  <p className="text-gray-600 mb-3">
                    Warehouse personnel will scan location barcode → scan item barcode → confirm quantity → system generates Drop ID
                  </p>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 1</div>
                      <div className="text-gray-900">Scan Location</div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 2</div>
                      <div className="text-gray-900">Scan Item</div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 3</div>
                      <div className="text-gray-900">Confirm Qty</div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 4</div>
                      <div className="text-gray-900">Drop ID Generated</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-gray-900 mb-4">Items to Pick</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Qty to Pick</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Picked Qty</TableHead>
                  <TableHead>Drop ID</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>CONT-20-A-034</span>
                    </div>
                  </TableCell>
                  <TableCell>200 kg</TableCell>
                  <TableCell>kg</TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" placeholder="Scanned qty" defaultValue="200" />
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">DROP-2025-0456-001</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Picked
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>ITEM-0046</TableCell>
                  <TableCell>Dairy Products</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>CONT-20-A-035</span>
                    </div>
                  </TableCell>
                  <TableCell>100 boxes</TableCell>
                  <TableCell>boxes</TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" placeholder="Scanned qty" />
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">Pending</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      <Clock className="w-3 h-3 mr-1" />
                      In Progress
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>

          <div className="grid grid-cols-2 gap-6">
            <Card className="p-5">
              <h4 className="text-gray-900 mb-3">Picking Progress</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items Picked:</span>
                  <span className="text-gray-900">1 / 2</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: "50%" }} />
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time Elapsed:</span>
                  <span className="text-gray-900">12 mins</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Pick Time:</span>
                  <span className="text-gray-900">6 mins/item</span>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h4 className="text-gray-900 mb-3">Quality Checks</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Barcode Scan Accuracy:</span>
                  <Badge variant="default">100%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Item Condition Verified:</span>
                  <Badge variant="default">Yes</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Quantity Variances:</span>
                  <Badge variant="default">0</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Mispicks:</span>
                  <Badge variant="default">0</Badge>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Multi-Level IDs Tab */}
        <TabsContent value="ids" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Three-Level ID Generation System</h3>
            <p className="text-gray-600 mb-6">
              For complete audit trail and accountability, the system generates three different ID types for each picked item
            </p>

            <div className="grid grid-cols-3 gap-6">
              <Card className="p-5 bg-blue-50 border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <Package className="w-6 h-6 text-blue-600" />
                  <h4 className="text-gray-900">Drop ID</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Generated immediately after item is picked and scanned
                </p>
                <div className="space-y-2">
                  <div className="p-2 bg-white rounded border">
                    <div className="text-gray-600 text-xs">Example</div>
                    <div className="text-gray-900">DROP-2025-0456-001</div>
                  </div>
                  <div className="text-gray-500">
                    Format: DROP-YYYY-PICKLIST-SEQ
                  </div>
                </div>
              </Card>

              <Card className="p-5 bg-green-50 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-6 h-6 text-green-600" />
                  <h4 className="text-gray-900">Location ID</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Records exact warehouse location where item was picked from
                </p>
                <div className="space-y-2">
                  <div className="p-2 bg-white rounded border">
                    <div className="text-gray-600 text-xs">Example</div>
                    <div className="text-gray-900">LOC-CONT-20-A-034</div>
                  </div>
                  <div className="text-gray-500">
                    Links to physical storage location
                  </div>
                </div>
              </Card>

              <Card className="p-5 bg-purple-50 border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="w-6 h-6 text-purple-600" />
                  <h4 className="text-gray-900">Delivery Note ID</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Consolidates multiple drop IDs for final delivery documentation
                </p>
                <div className="space-y-2">
                  <div className="p-2 bg-white rounded border">
                    <div className="text-gray-600 text-xs">Example</div>
                    <div className="text-gray-900">DN-2025-0234</div>
                  </div>
                  <div className="text-gray-500">
                    Links to customer order
                  </div>
                </div>
              </Card>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">ID Traceability Map</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Drop ID</TableHead>
                  <TableHead>Location ID</TableHead>
                  <TableHead>Picked By</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Delivery Note ID</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>
                    <Badge>DROP-2025-0456-001</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">LOC-CONT-20-A-034</Badge>
                  </TableCell>
                  <TableCell>Ahmed Al-Thani</TableCell>
                  <TableCell>2025-11-25 15:35:22</TableCell>
                  <TableCell>
                    <Badge variant="secondary">DN-2025-0234</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>ITEM-0046</TableCell>
                  <TableCell>
                    <Badge variant="outline">Pending</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">LOC-CONT-20-A-035</Badge>
                  </TableCell>
                  <TableCell>Ahmed Al-Thani</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>
                    <Badge variant="secondary">DN-2025-0234</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Outbound Checklist Tab */}
        <TabsContent value="checklist" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Outbound Inventory Checklist (Second-Level Check)</h3>
            <p className="text-gray-600 mb-6">
              Supervisor must verify and confirm stock counts before finalizing the pick list
            </p>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center gap-3 mb-3">
                  <input type="checkbox" className="w-5 h-5" defaultChecked />
                  <h4 className="text-gray-900">All items picked and scanned with Drop IDs</h4>
                </div>
                <p className="text-gray-600 ml-8">
                  Verified: 1 / 2 items completed
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center gap-3 mb-3">
                  <input type="checkbox" className="w-5 h-5" />
                  <h4 className="text-gray-900">Quantity verification matches pick list</h4>
                </div>
                <p className="text-gray-600 ml-8">
                  Stock count update pending supervisor confirmation
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center gap-3 mb-3">
                  <input type="checkbox" className="w-5 h-5" />
                  <h4 className="text-gray-900">Item condition verified (no damage)</h4>
                </div>
                <p className="text-gray-600 ml-8">
                  Visual inspection required by supervisor
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center gap-3 mb-3">
                  <input type="checkbox" className="w-5 h-5" />
                  <h4 className="text-gray-900">Packing instructions followed</h4>
                </div>
                <p className="text-gray-600 ml-8">
                  Temperature control and special handling verified
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center gap-3 mb-3">
                  <input type="checkbox" className="w-5 h-5" />
                  <h4 className="text-gray-900">Delivery note documentation prepared</h4>
                </div>
                <p className="text-gray-600 ml-8">
                  DN-2025-0234 linked to all drop IDs
                </p>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Supervisor Confirmation Required</h4>
                  <p className="text-gray-600 mb-3">
                    Before the pick list can be completed, a supervisor must review and confirm all checklist items
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Supervisor Name</Label>
                      <Input defaultValue="Khalid Al-Mansouri" disabled />
                    </div>
                    <div>
                      <Label>Confirmation Time</Label>
                      <Input type="datetime-local" placeholder="Pending confirmation" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Button className="w-full">
              <CheckCircle className="w-4 h-4 mr-2" />
              Supervisor: Confirm Checklist & Update Stock Count
            </Button>
          </Card>
        </TabsContent>

        {/* Accountability Tab */}
        <TabsContent value="accountability" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Accountability Framework</h3>
            <p className="text-gray-600 mb-6">
              Clear assignment of responsibility at each stage to reduce errors and finger-pointing
            </p>

            <div className="space-y-4">
              <Card className="p-5 bg-blue-50 border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-blue-600" />
                    <h4 className="text-gray-900">Picker Accountability</h4>
                  </div>
                  <Badge>Ahmed Al-Thani</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for correct item selection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for accurate quantity picking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for item condition verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Accepts responsibility for mispicks or errors</span>
                  </div>
                </div>
              </Card>

              <Card className="p-5 bg-green-50 border-green-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-green-600" />
                    <h4 className="text-gray-900">Supervisor Accountability</h4>
                  </div>
                  <Badge>Khalid Al-Mansouri</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for checklist verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for stock count accuracy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Authorizes inventory updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Final approval before dispatch</span>
                  </div>
                </div>
              </Card>

              <div className="p-4 bg-gray-50 rounded border">
                <h4 className="text-gray-900 mb-3">Accountability Acceptance</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5" />
                    <span className="text-gray-700">
                      I, Ahmed Al-Thani (Picker), accept full responsibility for the accuracy of items picked
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5" />
                    <span className="text-gray-700">
                      I, Khalid Al-Mansouri (Supervisor), accept responsibility for verification and stock count updates
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
