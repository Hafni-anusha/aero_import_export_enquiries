import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft, Save, Send, MapPin, Scan, AlertTriangle,
  CheckCircle, User, Package, DollarSign, Building2, Truck
} from "lucide-react";

interface InternalTransferFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function InternalTransferFormEnhanced({ docId, onNavigate }: InternalTransferFormProps) {
  const isNew = docId === "new";
  const [transferType, setTransferType] = useState("intra-warehouse");
  const [fromLocationType, setFromLocationType] = useState("normal");
  const [toLocationType, setToLocationType] = useState("normal");
  const [rateRecalcRequired, setRateRecalcRequired] = useState(false);

  // Handle transfer type change
  const handleTransferTypeChange = (value: string) => {
    setTransferType(value);
    // Inter-warehouse transfers require rate recalculation
    if (value === "inter-warehouse") {
      setRateRecalcRequired(true);
    } else {
      setRateRecalcRequired(false);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Internal-Transfer")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Internal Transfer Request" : `Transfer: ITR-2025-0123`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">In Progress</Badge>
                <Badge variant="outline">Inter-Warehouse Transfer</Badge>
                <span className="text-gray-500">Created on 2025-11-25 at 10:30 AM</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button size="sm">
            <Send className="w-4 h-4 mr-2" />
            Submit Transfer Request
          </Button>
        </div>
      </div>

      <Tabs defaultValue="request" className="w-full">
        <TabsList>
          <TabsTrigger value="request">Transfer Request</TabsTrigger>
          <TabsTrigger value="outbound">Outbound Process</TabsTrigger>
          <TabsTrigger value="inbound">Inbound Process</TabsTrigger>
          <TabsTrigger value="rates">Rate Recalculation</TabsTrigger>
          <TabsTrigger value="accountability">Transfer Slip & Accountability</TabsTrigger>
        </TabsList>

        {/* Transfer Request Tab */}
        <TabsContent value="request" className="mt-6">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded mb-6">
            <h4 className="text-gray-900 mb-2">Internal Transfer Process Overview</h4>
            <p className="text-gray-600 mb-3">
              All internal transfers must begin with a system-generated request. The process involves:
              <strong> Request → Outbound (FROM location) → Inbound (TO location) → Rate Recalculation (if applicable)</strong>
            </p>
            <div className="grid grid-cols-3 gap-4 mt-3">
              <div className="p-3 bg-white rounded border">
                <div className="text-gray-600 mb-1">Type 1: Intra-Warehouse</div>
                <div className="text-gray-700">Within same warehouse site</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="text-gray-600 mb-1">Type 2: Inter-Warehouse</div>
                <div className="text-gray-700">Between different warehouse sites</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="text-gray-600 mb-1">Type 3: Third-Party Inbound</div>
                <div className="text-gray-700">Direct job from external TP</div>
              </div>
            </div>
          </div>

          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Transfer Request Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label>Transfer Request ID</Label>
                <Input value={isNew ? "Auto-generated" : "ITR-2025-0123"} disabled />
              </div>
              <div>
                <Label>Request Date *</Label>
                <Input type="date" defaultValue="2025-11-25" />
              </div>
              <div>
                <Label>Scheduled Time (10:30 AM Meeting)</Label>
                <Input type="time" defaultValue="10:30" />
              </div>

              <div className="col-span-3">
                <Label>Transfer Type * (Critical - Determines Workflow)</Label>
                <Select 
                  value={transferType} 
                  onValueChange={handleTransferTypeChange}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="intra-warehouse">
                      Intra-Warehouse (Within Same Site - No Rate Recalc)
                    </SelectItem>
                    <SelectItem value="inter-warehouse">
                      Inter-Warehouse (Between Sites - Rate Recalc Required)
                    </SelectItem>
                    <SelectItem value="third-party">
                      Third-Party Inbound (Direct Job - Special Handling)
                    </SelectItem>
                  </SelectContent>
                </Select>
                {rateRecalcRequired && (
                  <div className="flex items-center gap-2 mt-2 text-orange-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Rate recalculation will be triggered automatically</span>
                  </div>
                )}
              </div>

              <div>
                <Label>Transfer Priority</Label>
                <Select defaultValue="normal">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (Same Day)</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Requested By *</Label>
                <Select defaultValue="emp1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emp1">Ahmed Al-Thani</SelectItem>
                    <SelectItem value="emp2">Mohammed Hassan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Nature of Request</Label>
                <Select defaultValue="relocation">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relocation">Relocation (Space Optimization)</SelectItem>
                    <SelectItem value="replenishment">Replenishment (Restocking)</SelectItem>
                    <SelectItem value="consolidation">Consolidation</SelectItem>
                    <SelectItem value="quality">Quality Segregation</SelectItem>
                    <SelectItem value="full-yard-shift">Full Yard Shift (Third-Party)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-3">
                <Label>Transfer Reason * (Must clearly define nature)</Label>
                <Textarea 
                  placeholder="Clearly explain the reason and scope of this internal transfer"
                  rows={2}
                  defaultValue={!isNew ? "Relocating cold storage inventory to optimize temperature-controlled space utilization" : ""}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Location Details (Site-Wise Rate Definition)</h3>
            
            <div className="grid grid-cols-2 gap-6">
              {/* FROM Location */}
              <Card className="p-5 bg-red-50 border-red-200">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-red-600" />
                  <h4 className="text-gray-900">FROM Location (Source)</h4>
                </div>

                <div className="space-y-4">
                  {transferType !== "third-party" && (
                    <>
                      <div>
                        <Label>Warehouse Site *</Label>
                        <Select defaultValue="wh-main">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="wh-main">Main Warehouse (Doha)</SelectItem>
                            <SelectItem value="wh-qfz">QFZ Cold Storage (Sieger ASRS)</SelectItem>
                            <SelectItem value="wh-4f">4F Location</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Storage Type * (Affects Billing)</Label>
                        <Select 
                          value={fromLocationType}
                          onValueChange={setFromLocationType}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="temperature">Temperature Controlled (+5 to -15°C)</SelectItem>
                            <SelectItem value="normal">Normal Storage (Standard Building)</SelectItem>
                            <SelectItem value="container">Container Storage</SelectItem>
                            <SelectItem value="yard-paved">Open Yard - PAVED</SelectItem>
                            <SelectItem value="yard-unpaved">Open Yard - UNPAVED (Critical for Billing)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Specific Location Code</Label>
                        <Input placeholder="e.g., A1-R01-S03" defaultValue="A1-R01-S03" />
                      </div>

                      <div>
                        <Label>Current Rate (QAR/Day)</Label>
                        <Input value="QAR 45.00" disabled />
                        <span className="text-xs text-gray-500">Based on: Temperature Controlled site</span>
                      </div>
                    </>
                  )}

                  {transferType === "third-party" && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                      <p className="text-gray-700">
                        <strong>Third-Party Source:</strong> This is handled as a Direct Job Inbound Transfer. 
                        No outbound process required from our system.
                      </p>
                      <div className="mt-3">
                        <Label>Third-Party Location Name</Label>
                        <Input placeholder="e.g., Client XYZ Yard" />
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* TO Location */}
              <Card className="p-5 bg-green-50 border-green-200">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-green-600" />
                  <h4 className="text-gray-900">TO Location (Destination)</h4>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Warehouse Site *</Label>
                    <Select defaultValue="wh-4f">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wh-main">Main Warehouse (Doha)</SelectItem>
                        <SelectItem value="wh-qfz">QFZ Cold Storage (Sieger ASRS)</SelectItem>
                        <SelectItem value="wh-4f">4F Location</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Storage Type * (Affects Billing)</Label>
                    <Select 
                      value={toLocationType}
                      onValueChange={setToLocationType}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temperature">Temperature Controlled (+5 to -15°C)</SelectItem>
                        <SelectItem value="normal">Normal Storage (Standard Building)</SelectItem>
                        <SelectItem value="container">Container Storage</SelectItem>
                        <SelectItem value="yard-paved">Open Yard - PAVED</SelectItem>
                        <SelectItem value="yard-unpaved">Open Yard - UNPAVED (Critical for Billing)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Specific Location Code</Label>
                    <Input placeholder="e.g., B2-R03-S05" defaultValue="B2-R03-S05" />
                  </div>

                  <div>
                    <Label>New Rate (QAR/Day)</Label>
                    <Input value="QAR 35.00" disabled />
                    <span className="text-xs text-gray-500">Based on: Normal Storage site</span>
                  </div>
                </div>
              </Card>
            </div>

            {rateRecalcRequired && (
              <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded">
                <div className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <h4 className="text-gray-900 mb-1">Rate Recalculation Required</h4>
                    <p className="text-gray-600 mb-2">
                      This inter-warehouse transfer moves inventory between different sites with different storage types. 
                      Billing rates are defined site-wise and must be recalculated.
                    </p>
                    <div className="flex gap-6 mt-3">
                      <div>
                        <span className="text-gray-600">Current Rate:</span>
                        <div className="text-gray-900">QAR 45.00/day</div>
                      </div>
                      <div>
                        <span className="text-gray-600">New Rate:</span>
                        <div className="text-green-600">QAR 35.00/day</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Savings:</span>
                        <div className="text-green-600">QAR 10.00/day (22.2%)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Outbound Process Tab */}
        <TabsContent value="outbound" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">System-Generated Outbound Request</h3>
            <p className="text-gray-600 mb-6">
              The system automatically generates an outbound request for the FROM location based on this transfer request. 
              This ensures accuracy and traceability.
            </p>

            {transferType === "third-party" && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-gray-700">
                  <strong>Third-Party Transfer:</strong> No outbound process required from our system. 
                  This is handled as a Direct Job with only the Inbound process.
                </p>
              </div>
            )}

            {transferType !== "third-party" && (
              <>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <Card className="p-4 bg-blue-50">
                    <div className="text-gray-600 mb-1">Outbound Request ID</div>
                    <div className="text-gray-900">OUT-ITR-2025-0123</div>
                  </Card>
                  <Card className="p-4 bg-blue-50">
                    <div className="text-gray-600 mb-1">Pick List Generated</div>
                    <div className="text-gray-900">PICK-ITR-2025-0123</div>
                  </Card>
                  <Card className="p-4 bg-blue-50">
                    <div className="text-gray-600 mb-1">Status</div>
                    <Badge variant="secondary">Pick List Generated</Badge>
                  </Card>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Code</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>FROM Location</TableHead>
                      <TableHead>System Qty</TableHead>
                      <TableHead>Physical Count</TableHead>
                      <TableHead>Variance</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>ITEM-0045</TableCell>
                      <TableCell>Frozen Meat Products</TableCell>
                      <TableCell>A1-R01-S03</TableCell>
                      <TableCell>298 kg</TableCell>
                      <TableCell>
                        <Input type="number" className="w-28" placeholder="Actual" defaultValue="296" />
                      </TableCell>
                      <TableCell>
                        <Badge variant="destructive">-2 kg</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">Picked</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>

                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 mt-1" />
                    <div>
                      <h4 className="text-gray-900 mb-1">Critical: Variance Monitoring at Picking Point</h4>
                      <p className="text-gray-600">
                        Any discrepancy between system count and physical count MUST be recorded immediately at source. 
                        This prevents issues from being discovered weeks later during cycle counts.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </Card>
        </TabsContent>

        {/* Inbound Process Tab */}
        <TabsContent value="inbound" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Inbound Process at TO Location</h3>
            <p className="text-gray-600 mb-6">
              The destination warehouse receives the transferred goods and updates the inventory location. 
              Transfer is complete only when the new location is updated in the system.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card className="p-4 bg-green-50">
                <div className="text-gray-600 mb-1">Inbound Request ID</div>
                <div className="text-gray-900">IN-ITR-2025-0123</div>
              </Card>
              <Card className="p-4 bg-green-50">
                <div className="text-gray-600 mb-1">Receiving Date</div>
                <div className="text-gray-900">2025-11-25</div>
              </Card>
              <Card className="p-4 bg-green-50">
                <div className="text-gray-600 mb-1">Status</div>
                <Badge>Received</Badge>
              </Card>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>TO Location</TableHead>
                  <TableHead>Expected Qty</TableHead>
                  <TableHead>Received Qty</TableHead>
                  <TableHead>Discrepancy</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>B2-R03-S05</TableCell>
                  <TableCell>296 kg</TableCell>
                  <TableCell>
                    <Input type="number" className="w-28" placeholder="Received" defaultValue="296" />
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">0 kg</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Received
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">
              <h4 className="text-gray-900 mb-2">Transfer Completion Criteria</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-gray-700">Goods physically received at destination</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-gray-700">Quantities verified and confirmed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-gray-700">New location updated in inventory system</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-gray-700">Rate recalculation completed (if applicable)</span>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Rate Recalculation Tab */}
        <TabsContent value="rates" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Site-Wise Rate Management</h3>
            <p className="text-gray-600 mb-6">
              Warehouse rates are defined based on the specific site and storage type. Inter-warehouse transfers 
              trigger automatic rate recalculation.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <Card className="p-5 bg-red-50 border-red-200">
                <h4 className="text-gray-900 mb-4">Previous Rate Structure</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Site:</span>
                    <span className="text-gray-900">Main Warehouse (Doha)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Storage Type:</span>
                    <span className="text-gray-900">Temperature Controlled</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rate:</span>
                    <span className="text-gray-900">QAR 45.00/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Days Stored:</span>
                    <span className="text-gray-900">15 days</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-600">Total Charged:</span>
                    <span className="text-gray-900">QAR 675.00</span>
                  </div>
                </div>
              </Card>

              <Card className="p-5 bg-green-50 border-green-200">
                <h4 className="text-gray-900 mb-4">New Rate Structure</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Site:</span>
                    <span className="text-gray-900">4F Location</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Storage Type:</span>
                    <span className="text-gray-900">Normal Storage</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rate:</span>
                    <span className="text-green-600">QAR 35.00/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Projected Storage:</span>
                    <span className="text-gray-900">30 days</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-600">Projected Total:</span>
                    <span className="text-green-600">QAR 1,050.00</span>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
              <h4 className="text-gray-900 mb-3">Rate Recalculation Trigger Points</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Inter-Warehouse Transfer:</strong> Automatic recalculation when moving between sites</li>
                <li>• <strong>Storage Type Change:</strong> Rate adjustment when storage type changes (e.g., Temperature → Normal)</li>
                <li>• <strong>Yard Type Classification:</strong> Critical distinction between Paved vs. Unpaved for billing</li>
                <li>• <strong>Container Storage:</strong> Separate rate structure for container storage areas</li>
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-gray-900 mb-3">Storage Location Rate Matrix</h4>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Site</TableHead>
                    <TableHead>Storage Type</TableHead>
                    <TableHead>Daily Rate (QAR)</TableHead>
                    <TableHead>Billing Importance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Main Warehouse</TableCell>
                    <TableCell>Temperature Controlled</TableCell>
                    <TableCell>QAR 45.00</TableCell>
                    <TableCell>
                      <Badge>Premium</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>4F Location</TableCell>
                    <TableCell>Normal Storage</TableCell>
                    <TableCell>QAR 35.00</TableCell>
                    <TableCell>
                      <Badge variant="outline">Standard</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>QFZ Cold Storage</TableCell>
                    <TableCell>Temperature Controlled</TableCell>
                    <TableCell>QAR 50.00</TableCell>
                    <TableCell>
                      <Badge>Premium</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Any Site</TableCell>
                    <TableCell>Open Yard - Paved</TableCell>
                    <TableCell>QAR 20.00</TableCell>
                    <TableCell>
                      <Badge variant="outline">Economy</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Any Site</TableCell>
                    <TableCell>Open Yard - Unpaved</TableCell>
                    <TableCell>QAR 15.00</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Critical for Billing</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Any Site</TableCell>
                    <TableCell>Container Storage</TableCell>
                    <TableCell>QAR 25.00</TableCell>
                    <TableCell>
                      <Badge variant="outline">Standard</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Transfer Slip & Accountability Tab */}
        <TabsContent value="accountability" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Transfer Slip - Basic Document</h3>
            <p className="text-gray-600 mb-6">
              The transfer slip is the fundamental document for internal transfers. Recipients must confirm 
              shortages or excesses based on this slip.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <Card className="p-5 border-2">
                <h4 className="text-gray-900 mb-4">Transfer Slip Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transfer ID:</span>
                    <span className="text-gray-900">ITR-2025-0123</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-gray-900">2025-11-25</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">FROM:</span>
                    <span className="text-gray-900">A1-R01-S03 (Main WH)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">TO:</span>
                    <span className="text-gray-900">B2-R03-S05 (4F Location)</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t">
                    <span className="text-gray-600">System Quantity:</span>
                    <span className="text-gray-900">298 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Physical Count (Source):</span>
                    <span className="text-gray-900">296 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Source Variance:</span>
                    <span className="text-red-600">-2 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transferred Quantity:</span>
                    <span className="text-gray-900">296 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Received Quantity:</span>
                    <span className="text-green-600">296 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transit Damage:</span>
                    <span className="text-gray-900">0 kg</span>
                  </div>
                </div>
              </Card>

              <Card className="p-5 bg-yellow-50 border-yellow-200">
                <h4 className="text-gray-900 mb-4">Variance Documentation</h4>
                <div className="mb-4">
                  <Label>Source Variance Notes</Label>
                  <Textarea 
                    rows={2}
                    defaultValue="2kg shortage identified at source location A1-R01-S03. Possible spillage during previous handling. Reported to supervisor Ahmed Al-Thani."
                  />
                </div>
                <div className="mb-4">
                  <Label>Transit Condition Notes</Label>
                  <Textarea 
                    rows={2}
                    placeholder="Any damage or issues during transfer..."
                  />
                </div>
                <div>
                  <Label>Receiver Confirmation Notes</Label>
                  <Textarea 
                    rows={2}
                    defaultValue="Received 296 kg as per transfer slip. No additional damage observed. Quantity matches source physical count."
                  />
                </div>
              </Card>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Custodian Accountability Framework</h3>
            <p className="text-gray-600 mb-6">
              The individual or team in physical possession of goods is formally accountable. 
              The custodian will be the victim of any error - this principle ensures clear ownership at every stage.
            </p>

            <div className="space-y-4">
              <Card className="p-5 bg-red-50 border-red-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-red-600" />
                    <h4 className="text-gray-900">Source Custodian (Releasing Authority)</h4>
                  </div>
                  <Badge>Ahmed Al-Thani</Badge>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Accountable for accuracy of system vs. physical count at source</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Must record any variance immediately at picking point</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for identifying and segregating damaged items</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Must ensure transfer slip accurately reflects physical reality</span>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex items-start gap-3">
                    <input type="checkbox" className="w-5 h-5 mt-1" defaultChecked />
                    <div>
                      <strong>Digital Signature:</strong> I, Ahmed Al-Thani, accept full responsibility for the 
                      accuracy of items and quantities at the source location. Any variance has been recorded 
                      on the transfer slip.
                      <div className="text-gray-500 mt-1">Signed: 2025-11-25 10:35 AM</div>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center py-2">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-gray-400" />
                  <Truck className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-400">→ Transfer in Progress →</span>
                  <Truck className="w-5 h-5 text-gray-400" />
                  <Package className="w-5 h-5 text-gray-400" />
                </div>
              </div>

              <Card className="p-5 bg-green-50 border-green-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-green-600" />
                    <h4 className="text-gray-900">Destination Custodian (Receiving Authority)</h4>
                  </div>
                  <Badge>Mohammed Hassan</Badge>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Responsible for confirming quantity received matches transfer slip</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Must verify items match transfer slip documentation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Accountable for identifying any transit damage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">Assumes full custody and responsibility for items going forward</span>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex items-start gap-3">
                    <input type="checkbox" className="w-5 h-5 mt-1" />
                    <div>
                      <strong>Digital Signature:</strong> I, Mohammed Hassan, accept custody and full responsibility 
                      for items at the destination location. I have verified the quantity received matches the 
                      transfer slip and documented any discrepancies.
                      <div className="text-gray-500 mt-1">Awaiting signature...</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded">
              <h4 className="text-gray-900 mb-2">Core Accountability Principle</h4>
              <p className="text-gray-700 mb-3">
                <strong>"The custodian will be the victim of any error."</strong>
              </p>
              <p className="text-gray-600">
                This means the person who last handled the inventory is accountable for any discrepancies found. 
                This clear rule eliminates "finger-pointing" by documenting who was responsible at each handover point, 
                ensuring system integrity and operational accountability.
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
