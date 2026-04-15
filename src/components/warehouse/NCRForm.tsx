import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  ArrowLeft, Save, Send, FileText, Download, AlertTriangle, Camera,
  CheckCircle, XCircle, Clock, User, Package, FileCheck
} from "lucide-react";

interface NCRFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function NCRForm({ docId, onNavigate }: NCRFormProps) {
  const isNew = docId === "new";

  // Sample data for existing NCR
  const ncrData = !isNew ? {
    id: docId || "NCR-2025-0045",
    rts: "RTS-2025-0089",
    type: "Shortage",
    item: "ITEM-0045",
    status: "Pending",
    date: "2025-11-26",
    severity: "Critical",
    reportedBy: "Ahmed Al-Thani",
    description: "Shortage of 5 units - Expected 200 units but received only 195 units",
    expectedQty: "200",
    receivedQty: "195",
    discrepancyQty: "5",
    unit: "pcs",
    supplier: "Qatar Electronics Suppliers",
    quarantineStatus: "Quarantined"
  } : null;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "NCR")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Non-Conformance Report (NCR)" : ncrData?.id}
            </h1>
            {!isNew && ncrData && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={ncrData.status === "Resolved" ? "default" : "outline"}>
                  {ncrData.status}
                </Badge>
                <Badge 
                  variant="outline"
                  className={
                    ncrData.severity === "Critical" ? "bg-red-50 border-red-300 text-red-800" :
                    ncrData.severity === "High" ? "bg-orange-50 border-orange-300 text-orange-800" :
                    "bg-yellow-50 border-yellow-300 text-yellow-800"
                  }
                >
                  {ncrData.severity} Severity
                </Badge>
                <span className="text-gray-500">Reported on {ncrData.date} | 02:30 PM</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          {!isNew && ncrData?.status === "Pending" && (
            <Button size="sm" variant="default">
              <FileCheck className="w-4 h-4 mr-2" />
              Resolve NCR
            </Button>
          )}
          {isNew && (
            <Button size="sm">
              <Send className="w-4 h-4 mr-2" />
              Submit NCR
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">NCR Details</TabsTrigger>
          <TabsTrigger value="investigation">Investigation</TabsTrigger>
          <TabsTrigger value="resolution">Resolution</TabsTrigger>
          <TabsTrigger value="photos">Photos & Evidence</TabsTrigger>
        </TabsList>

        {/* NCR Details Tab */}
        <TabsContent value="details" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                NCR Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>NCR Number</Label>
                  <Input 
                    value={isNew ? "Auto-generated" : ncrData?.id}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Receiving Tally Sheet (RTS) *</Label>
                  <Select defaultValue={ncrData?.rts || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select RTS" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RTS-2025-0089">RTS-2025-0089 - Al Jazeera Trading</SelectItem>
                      <SelectItem value="RTS-2025-0088">RTS-2025-0088 - Qatar Imports</SelectItem>
                      <SelectItem value="RTS-2025-0087">RTS-2025-0087 - Gulf Trading Co</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>NCR Type *</Label>
                  <Select defaultValue={ncrData?.type || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select NCR Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Shortage">Shortage</SelectItem>
                      <SelectItem value="Damage">Damage</SelectItem>
                      <SelectItem value="Overage">Overage</SelectItem>
                      <SelectItem value="Wrong Item">Wrong Item</SelectItem>
                      <SelectItem value="Quality Issue">Quality Issue</SelectItem>
                      <SelectItem value="Labeling Issue">Labeling Issue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Severity Level *</Label>
                  <Select defaultValue={ncrData?.severity || "Medium"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Report Date *</Label>
                  <Input 
                    type="date" 
                    defaultValue={ncrData?.date || "2025-12-11"}
                  />
                </div>
                <div>
                  <Label>Reported By</Label>
                  <Input 
                    defaultValue={ncrData?.reportedBy || "Current User"}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </Card>

            {/* Item Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Item & Discrepancy Details
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Item Code *</Label>
                  <Select defaultValue={ncrData?.item || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Item" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ITEM-0045">ITEM-0045 - Electronic Components</SelectItem>
                      <SelectItem value="ITEM-0046">ITEM-0046 - Industrial Bearings</SelectItem>
                      <SelectItem value="ITEM-0047">ITEM-0047 - Hydraulic Pumps</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Supplier / Vendor</Label>
                  <Input defaultValue={ncrData?.supplier || ""} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Expected Quantity</Label>
                    <Input 
                      type="number" 
                      defaultValue={ncrData?.expectedQty || ""} 
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Received Quantity</Label>
                    <Input 
                      type="number" 
                      defaultValue={ncrData?.receivedQty || ""} 
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Discrepancy Quantity</Label>
                    <Input 
                      type="number" 
                      defaultValue={ncrData?.discrepancyQty || ""} 
                      placeholder="0"
                      className="bg-red-50 border-red-300"
                    />
                  </div>
                  <div>
                    <Label>Unit</Label>
                    <Select defaultValue={ncrData?.unit || "pcs"}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pcs">Pieces (pcs)</SelectItem>
                        <SelectItem value="kg">Kilograms (kg)</SelectItem>
                        <SelectItem value="boxes">Boxes</SelectItem>
                        <SelectItem value="pallets">Pallets</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Description of Issue *</Label>
                  <Textarea 
                    placeholder="Detailed description of the non-conformance..."
                    defaultValue={ncrData?.description || ""}
                    rows={4}
                  />
                </div>
                <div>
                  <Label>Quarantine Status</Label>
                  <Select defaultValue={ncrData?.quarantineStatus || "Not Quarantined"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Not Quarantined">Not Quarantined</SelectItem>
                      <SelectItem value="Quarantined">Quarantined</SelectItem>
                      <SelectItem value="Released">Released from Quarantine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Investigation Tab */}
        <TabsContent value="investigation" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Investigation & Root Cause Analysis</h3>
            <div className="space-y-6">
              <div>
                <Label>Immediate Action Taken</Label>
                <Textarea 
                  placeholder="Describe immediate actions taken to address the issue..."
                  rows={3}
                />
              </div>
              <div>
                <Label>Root Cause Analysis</Label>
                <Textarea 
                  placeholder="Describe the root cause of the non-conformance..."
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Investigated By</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select investigator" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ahmed">Ahmed Al-Thani - Warehouse Manager</SelectItem>
                      <SelectItem value="fatima">Fatima Al-Kuwari - Quality Control</SelectItem>
                      <SelectItem value="mohammed">Mohammed Hassan - Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Investigation Date</Label>
                  <Input type="date" defaultValue="2025-12-11" />
                </div>
              </div>
              <div>
                <Label>Supplier Notification</Label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="notification" value="yes" />
                    <span>Yes, supplier notified</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="notification" value="no" />
                    <span>No, not yet notified</span>
                  </label>
                </div>
              </div>
              <div>
                <Label>Supplier Response</Label>
                <Textarea 
                  placeholder="Record supplier's response to the NCR..."
                  rows={3}
                />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Resolution Tab */}
        <TabsContent value="resolution" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Resolution & Corrective Actions</h3>
            <div className="space-y-6">
              <div>
                <Label>Resolution Status *</Label>
                <Select defaultValue={ncrData?.status || "Pending"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Corrective Action Plan</Label>
                <Textarea 
                  placeholder="Describe corrective actions to prevent recurrence..."
                  rows={4}
                />
              </div>
              <div>
                <Label>Preventive Measures</Label>
                <Textarea 
                  placeholder="Describe preventive measures implemented..."
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Responsible Person</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select person" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ahmed">Ahmed Al-Thani - Warehouse Manager</SelectItem>
                      <SelectItem value="fatima">Fatima Al-Kuwari - Quality Control</SelectItem>
                      <SelectItem value="mohammed">Mohammed Hassan - Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Target Completion Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div>
                <Label>Final Disposition</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select disposition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="accept">Accept As-Is</SelectItem>
                    <SelectItem value="rework">Rework</SelectItem>
                    <SelectItem value="return">Return to Supplier</SelectItem>
                    <SelectItem value="scrap">Scrap</SelectItem>
                    <SelectItem value="credit">Credit Memo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Resolution Notes</Label>
                <Textarea 
                  placeholder="Additional notes about the resolution..."
                  rows={3}
                />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Photos & Evidence Tab */}
        <TabsContent value="photos" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Photos & Supporting Documents</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-gray-900 mb-3">Photo Evidence</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-3">Upload photos of the non-conformance</p>
                  <Button variant="outline" size="sm">
                    <Camera className="w-4 h-4 mr-2" />
                    Upload Photos
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-gray-900 mb-3">Supporting Documents</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-3">Upload supporting documents (packing lists, invoices, etc.)</p>
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Upload Documents
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-gray-900 mb-3">Related Documents</h4>
                <div className="space-y-2">
                  <div className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-gray-900">Receiving Tally Sheet</div>
                        <div className="text-gray-500">{ncrData?.rts || "RTS-2025-0089"}</div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onNavigate("form", "warehouse", "Receiving-Tally", ncrData?.rts || "RTS-2025-0089")}
                    >
                      View
                    </Button>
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
