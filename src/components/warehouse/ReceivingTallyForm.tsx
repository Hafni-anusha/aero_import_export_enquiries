import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft, Save, Send, CheckCircle, AlertTriangle, Camera,
  Scan, FileCheck, X, Check
} from "lucide-react";

interface ReceivingTallyFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ReceivingTallyForm({ docId, onNavigate }: ReceivingTallyFormProps) {
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Receiving-Tally")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Receiving Tally Sheet (RTS)" : `RTS-2025-0089`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">In Progress</Badge>
                <Badge variant="outline">From ASN-2025-0089</Badge>
                <span className="text-gray-500">Created on 2025-11-25</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Camera className="w-4 h-4 mr-2" />
            Attach Photos
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Progress
          </Button>
          <Button size="sm">
            <Send className="w-4 h-4 mr-2" />
            Complete Receiving
          </Button>
        </div>
      </div>

      <Tabs defaultValue="receiving" className="w-full">
        <TabsList>
          <TabsTrigger value="receiving">Physical Receiving</TabsTrigger>
          <TabsTrigger value="discrepancy">Discrepancies</TabsTrigger>
          <TabsTrigger value="audit">Audit Trail</TabsTrigger>
        </TabsList>

        {/* Receiving Tab */}
        <TabsContent value="receiving" className="mt-6">
          <Card className="p-6 mb-4">
            <h3 className="text-gray-900 mb-4">Reference Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label>ASN Reference</Label>
                <Input value="ASN-2025-0089" disabled />
              </div>
              <div>
                <Label>Customer</Label>
                <Input value="Al Jazeera Trading" disabled />
              </div>
              <div>
                <Label>Expected Arrival</Label>
                <Input value="2025-11-26 10:00 AM" disabled />
              </div>
              <div>
                <Label>Actual Arrival Date/Time *</Label>
                <Input type="datetime-local" defaultValue="2025-11-26T09:45" />
              </div>
              <div>
                <Label>Receiving Bay</Label>
                <Input placeholder="e.g., Bay A-1" defaultValue="Bay A-1" />
              </div>
              <div>
                <Label>Received By *</Label>
                <Input placeholder="Staff name" defaultValue="Ahmed Al-Thani" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Item Verification</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Scan className="w-4 h-4 mr-2" />
                  Scan Barcode
                </Button>
                <Button variant="outline" size="sm">
                  <Camera className="w-4 h-4 mr-2" />
                  Upload Photos
                </Button>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Expected Qty</TableHead>
                  <TableHead>Received Qty *</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Condition *</TableHead>
                  <TableHead>Variance</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>500 kg</TableCell>
                  <TableCell>
                    <Input type="number" className="w-28" defaultValue="498" />
                  </TableCell>
                  <TableCell>kg</TableCell>
                  <TableCell>
                    <select className="border rounded px-2 py-1 w-32">
                      <option value="good">Good</option>
                      <option value="damaged">Damaged</option>
                      <option value="acceptable">Acceptable</option>
                    </select>
                  </TableCell>
                  <TableCell>
                    <Badge variant="destructive">-2 kg</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Shortage
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>ITEM-0046</TableCell>
                  <TableCell>Dairy Products</TableCell>
                  <TableCell>300 boxes</TableCell>
                  <TableCell>
                    <Input type="number" className="w-28" defaultValue="300" />
                  </TableCell>
                  <TableCell>boxes</TableCell>
                  <TableCell>
                    <select className="border rounded px-2 py-1 w-32">
                      <option value="good">Good</option>
                      <option value="damaged">Damaged</option>
                      <option value="acceptable">Acceptable</option>
                    </select>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <Check className="w-3 h-3 mr-1" />
                      OK
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Match
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <Separator className="my-6" />

            <div className="grid grid-cols-2 gap-6">
              <Card className="p-4 bg-blue-50 border-blue-200">
                <h4 className="text-gray-900 mb-3">Physical Inspection Notes</h4>
                <Textarea 
                  placeholder="Record package condition, damages, temperature readings, etc."
                  rows={4}
                  defaultValue="Item ITEM-0045: Minor shortage of 2kg identified. All packages in acceptable condition. Temperature verified at -15°C as required."
                />
              </Card>
              <Card className="p-4 bg-yellow-50 border-yellow-200">
                <h4 className="text-gray-900 mb-3">Discrepancy Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items with Shortage:</span>
                    <span className="text-red-600">1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items with Damage:</span>
                    <span className="text-red-600">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items Matching:</span>
                    <span className="text-green-600">1</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between">
                    <span className="text-gray-900">NCR Required:</span>
                    <Badge variant="destructive">Yes</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Generate NCR
                  </Button>
                </div>
              </Card>
            </div>
          </Card>
        </TabsContent>

        {/* Discrepancy Tab */}
        <TabsContent value="discrepancy" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Identified Discrepancies</h3>
            
            <div className="space-y-4 mb-6">
              <Card className="p-4 border-l-4 border-l-red-600">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-gray-900 mb-1">Shortage - ITEM-0045</h4>
                    <p className="text-gray-600">Frozen Meat Products</p>
                  </div>
                  <Badge variant="destructive">Critical</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <Label>Expected</Label>
                    <div className="text-gray-900">500 kg</div>
                  </div>
                  <div>
                    <Label>Received</Label>
                    <div className="text-gray-900">498 kg</div>
                  </div>
                  <div>
                    <Label>Variance</Label>
                    <div className="text-red-600">-2 kg (-0.4%)</div>
                  </div>
                </div>
                <div className="mb-3">
                  <Label>Discrepancy Type</Label>
                  <select className="border rounded px-3 py-2 w-full mt-1">
                    <option value="shortage">Shortage</option>
                    <option value="overage">Overage</option>
                    <option value="damage">Damage</option>
                    <option value="mismatch">Item Mismatch</option>
                  </select>
                </div>
                <div className="mb-3">
                  <Label>Description</Label>
                  <Textarea 
                    placeholder="Describe the discrepancy in detail"
                    rows={2}
                    defaultValue="Shortage of 2kg identified during physical count. All packages intact but total weight below expected."
                  />
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="destructive">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Move to Quarantine
                  </Button>
                  <Button size="sm" variant="outline">
                    Accept Shortage
                  </Button>
                </div>
              </Card>
            </div>

            <Separator className="my-6" />

            <div>
              <h4 className="text-gray-900 mb-3">NCR Generation</h4>
              <p className="text-gray-600 mb-4">
                Non-Conformance Report will be automatically generated and sent to customer for confirmation
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Customer Email for NCR</Label>
                  <Input defaultValue="procurement@aljazeera.qa" />
                </div>
                <div>
                  <Label>Escalation Level</Label>
                  <select className="border rounded px-3 py-2 w-full">
                    <option value="low">Low (Notify Only)</option>
                    <option value="medium">Medium (Requires Response)</option>
                    <option value="high">High (Immediate Action)</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Audit Trail Tab */}
        <TabsContent value="audit" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Two-Level Audit Process</h3>
            
            <div className="space-y-4">
              {/* Level 1 Audit */}
              <Card className="p-4 bg-green-50 border-green-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <h4 className="text-gray-900">Level 1 Audit (Physical Receiving)</h4>
                  </div>
                  <Badge variant="default">Completed</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Auditor</Label>
                    <div className="text-gray-900">Ahmed Al-Thani</div>
                  </div>
                  <div>
                    <Label>Date & Time</Label>
                    <div className="text-gray-900">2025-11-26 09:45 AM</div>
                  </div>
                  <div>
                    <Label>Items Checked</Label>
                    <div className="text-gray-900">2 / 2</div>
                  </div>
                </div>
                <div className="mt-3">
                  <Label>Audit Notes</Label>
                  <div className="text-gray-700 mt-1">
                    Physical count completed. One discrepancy identified (ITEM-0045 shortage).
                  </div>
                </div>
              </Card>

              {/* Level 2 Audit */}
              <Card className="p-4 bg-blue-50 border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-blue-600" />
                    <h4 className="text-gray-900">Level 2 Audit (Verification)</h4>
                  </div>
                  <Badge variant="secondary">Pending</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <Label>Assigned To</Label>
                    <Input placeholder="Select auditor" defaultValue="Mohammed Hassan" />
                  </div>
                  <div>
                    <Label>Scheduled Date</Label>
                    <Input type="datetime-local" defaultValue="2025-11-26T14:00" />
                  </div>
                  <div>
                    <Label>Priority</Label>
                    <select className="border rounded px-3 py-2 w-full">
                      <option value="normal">Normal</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>
                <div>
                  <Label>Verification Checklist</Label>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-gray-700">Re-verify item counts against RTS</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-gray-700">Confirm discrepancy documentation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-gray-700">Review photo evidence</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-gray-700">Validate NCR generation if applicable</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Customer Notification */}
              <Card className="p-4">
                <h4 className="text-gray-900 mb-3">Customer Notification</h4>
                <div className="space-y-3">
                  <div>
                    <Label>Turn Around Report (Inventory Checklist)</Label>
                    <div className="flex gap-2 mt-1">
                      <Button variant="outline" size="sm">
                        Generate Report
                      </Button>
                      <Button variant="outline" size="sm">
                        Send to Customer
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label>NCR Distribution</Label>
                    <div className="text-gray-600 mt-1">
                      NCR will be sent to customer for survey and confirmation once Level 2 audit is complete
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
