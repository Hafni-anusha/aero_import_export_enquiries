import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft, Save, Send, AlertCircle, CheckCircle, XCircle,
  FileText, Package, MapPin, Clock, User
} from "lucide-react";

interface QuarantineFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function QuarantineForm({ docId, onNavigate }: QuarantineFormProps) {
  const isNew = docId === "new";

  // Sample data for existing Quarantine item
  const quarantineData = !isNew ? {
    id: docId || "QTN-2025-0023",
    item: "ITEM-0045",
    itemName: "Electronic Components - Batch A",
    ncr: "NCR-2025-0045",
    quantity: "5",
    unit: "pcs",
    status: "In Quarantine",
    date: "2025-11-26",
    decision: "Pending",
    location: "Quarantine Zone A - Shelf Q-12",
    reason: "Shortage identified during receiving tally",
    supplier: "Qatar Electronics Suppliers",
    inspector: "Fatima Al-Kuwari"
  } : null;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Quarantine")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Quarantine Item" : quarantineData?.id}
            </h1>
            {!isNew && quarantineData && (
              <div className="flex items-center gap-2 mt-1">
                <Badge 
                  variant="outline"
                  className="bg-yellow-50 border-yellow-300 text-yellow-800"
                >
                  {quarantineData.status}
                </Badge>
                <Badge variant="outline">{quarantineData.decision}</Badge>
                <span className="text-gray-500">Quarantined on {quarantineData.date}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          {!isNew && quarantineData?.decision === "Pending" && (
            <>
              <Button size="sm" variant="default" className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve Release
              </Button>
              <Button size="sm" variant="destructive">
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
            </>
          )}
          {isNew && (
            <Button size="sm">
              <Send className="w-4 h-4 mr-2" />
              Submit to Quarantine
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">Quarantine Details</TabsTrigger>
          <TabsTrigger value="inspection">Inspection</TabsTrigger>
          <TabsTrigger value="decision">Decision & Release</TabsTrigger>
        </TabsList>

        {/* Quarantine Details Tab */}
        <TabsContent value="details" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                Quarantine Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Quarantine ID</Label>
                  <Input 
                    value={isNew ? "Auto-generated" : quarantineData?.id}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Related NCR *</Label>
                  <Select defaultValue={quarantineData?.ncr || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select NCR" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NCR-2025-0045">NCR-2025-0045 - Shortage</SelectItem>
                      <SelectItem value="NCR-2025-0044">NCR-2025-0044 - Damage</SelectItem>
                      <SelectItem value="NCR-2025-0043">NCR-2025-0043 - Quality Issue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Item Code *</Label>
                  <Select defaultValue={quarantineData?.item || ""}>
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
                  <Label>Item Description</Label>
                  <Input 
                    value={quarantineData?.itemName || ""}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Quantity in Quarantine *</Label>
                    <Input 
                      type="number" 
                      defaultValue={quarantineData?.quantity || ""} 
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Unit</Label>
                    <Select defaultValue={quarantineData?.unit || "pcs"}>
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
                  <Label>Supplier / Vendor</Label>
                  <Input defaultValue={quarantineData?.supplier || ""} />
                </div>
                <div>
                  <Label>Quarantine Date</Label>
                  <Input 
                    type="date" 
                    defaultValue={quarantineData?.date || "2025-12-11"}
                  />
                </div>
              </div>
            </Card>

            {/* Location & Reason */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Location & Reason
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Quarantine Location *</Label>
                  <Select defaultValue={quarantineData?.location || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select quarantine zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Quarantine Zone A - Shelf Q-12">Quarantine Zone A - Shelf Q-12</SelectItem>
                      <SelectItem value="Quarantine Zone B - Shelf Q-15">Quarantine Zone B - Shelf Q-15</SelectItem>
                      <SelectItem value="Quarantine Zone C - Pallet Q-20">Quarantine Zone C - Pallet Q-20</SelectItem>
                      <SelectItem value="Reefer Quarantine - RQ-05">Reefer Quarantine - RQ-05</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Reason for Quarantine *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shortage">Shortage</SelectItem>
                      <SelectItem value="damage">Damage</SelectItem>
                      <SelectItem value="quality">Quality Issue</SelectItem>
                      <SelectItem value="labeling">Labeling Issue</SelectItem>
                      <SelectItem value="contamination">Contamination</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Detailed Description *</Label>
                  <Textarea 
                    placeholder="Detailed description of why item is quarantined..."
                    defaultValue={quarantineData?.reason || ""}
                    rows={4}
                  />
                </div>
                <div>
                  <Label>Inspector / QC Personnel</Label>
                  <Select defaultValue={quarantineData?.inspector || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select inspector" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fatima Al-Kuwari">Fatima Al-Kuwari - Quality Control</SelectItem>
                      <SelectItem value="Ahmed Al-Thani">Ahmed Al-Thani - Warehouse Manager</SelectItem>
                      <SelectItem value="Mohammed Hassan">Mohammed Hassan - Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Current Status</Label>
                  <Select defaultValue={quarantineData?.status || "In Quarantine"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="In Quarantine">In Quarantine</SelectItem>
                      <SelectItem value="Under Inspection">Under Inspection</SelectItem>
                      <SelectItem value="Released">Released</SelectItem>
                      <SelectItem value="Rejected">Rejected/Returned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Inspection Tab */}
        <TabsContent value="inspection" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Quality Inspection Details</h3>
            <div className="space-y-6">
              <div>
                <Label>Inspection Date</Label>
                <Input type="date" defaultValue="2025-12-11" />
              </div>
              <div>
                <Label>Quality Control Inspector</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select QC inspector" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fatima">Fatima Al-Kuwari - Senior QC Inspector</SelectItem>
                    <SelectItem value="hassan">Hassan Al-Mansouri - QC Inspector</SelectItem>
                    <SelectItem value="sara">Sara Ahmed - QC Specialist</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Inspection Checklist</Label>
                <div className="space-y-3 mt-2">
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <input type="checkbox" id="check1" />
                    <label htmlFor="check1" className="flex-1 cursor-pointer">
                      Visual inspection for physical damage
                    </label>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <input type="checkbox" id="check2" />
                    <label htmlFor="check2" className="flex-1 cursor-pointer">
                      Verify item specifications and labeling
                    </label>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <input type="checkbox" id="check3" />
                    <label htmlFor="check3" className="flex-1 cursor-pointer">
                      Check for contamination or foreign substances
                    </label>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <input type="checkbox" id="check4" />
                    <label htmlFor="check4" className="flex-1 cursor-pointer">
                      Verify quantity and packaging integrity
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <Label>Inspection Findings</Label>
                <Textarea 
                  placeholder="Document detailed findings from quality inspection..."
                  rows={5}
                />
              </div>
              <div>
                <Label>Recommended Action</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select recommended action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="release">Release to Inventory</SelectItem>
                    <SelectItem value="rework">Rework/Repair</SelectItem>
                    <SelectItem value="return">Return to Supplier</SelectItem>
                    <SelectItem value="scrap">Scrap/Dispose</SelectItem>
                    <SelectItem value="further">Further Investigation Required</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Decision & Release Tab */}
        <TabsContent value="decision" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Decision & Release Authorization</h3>
            <div className="space-y-6">
              {/* Decision Status */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="text-gray-900 mb-1">Decision Pending</h4>
                    <p className="text-gray-600">
                      Quality inspection is complete. Authorization is required to release or reject this quarantined item.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <Label>Final Decision *</Label>
                <Select defaultValue={quarantineData?.decision || "Pending"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending Review</SelectItem>
                    <SelectItem value="Approved">Approved - Release to Inventory</SelectItem>
                    <SelectItem value="Rejected">Rejected - Return to Supplier</SelectItem>
                    <SelectItem value="Scrap">Approved for Scrapping</SelectItem>
                    <SelectItem value="Rework">Send for Rework</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Decision Justification *</Label>
                <Textarea 
                  placeholder="Provide detailed justification for the decision..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Authorized By</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select authorizer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manager">Ahmed Al-Thani - Warehouse Manager</SelectItem>
                      <SelectItem value="qc">Fatima Al-Kuwari - QC Manager</SelectItem>
                      <SelectItem value="ops">Mohammed Hassan - Operations Director</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Authorization Date</Label>
                  <Input type="date" defaultValue="2025-12-11" />
                </div>
              </div>

              <div>
                <Label>Release Location (if approved)</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select destination location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="zone-a">Zone A - General Storage</SelectItem>
                    <SelectItem value="zone-b">Zone B - High Value Items</SelectItem>
                    <SelectItem value="asrs">ASRS - Automated Storage</SelectItem>
                    <SelectItem value="return">Return Area - Supplier Return</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Additional Notes</Label>
                <Textarea 
                  placeholder="Any additional notes or special instructions..."
                  rows={3}
                />
              </div>

              {/* Related Documents */}
              <div className="pt-6 border-t">
                <h4 className="text-gray-900 mb-3">Related Documents</h4>
                <div className="space-y-2">
                  <div className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-red-600" />
                      <div>
                        <div className="text-gray-900">Non-Conformance Report</div>
                        <div className="text-gray-500">{quarantineData?.ncr || "NCR-2025-0045"}</div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onNavigate("form", "warehouse", "NCR", quarantineData?.ncr || "NCR-2025-0045")}
                    >
                      View NCR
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
