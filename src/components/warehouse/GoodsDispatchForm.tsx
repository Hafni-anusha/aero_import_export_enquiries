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
  ArrowLeft, Save, Send, FileText, Download, Truck, MapPin,
  CheckCircle, Clock, User, Camera, AlertCircle, FileSignature
} from "lucide-react";

interface GoodsDispatchFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function GoodsDispatchForm({ docId, onNavigate }: GoodsDispatchFormProps) {
  const isNew = docId === "new";

  // Sample data for existing Goods Dispatch
  const dispatchData = !isNew ? {
    id: docId || "DISP-2025-0089",
    deliveryOrder: "DO-2025-0089",
    truck: "TRK-2025-045",
    customer: "Al Jazeera Trading",
    status: "Dispatched",
    date: "2025-11-25",
    time: "18:00",
    driver: "Mohammed Hassan",
    driverPhone: "+974 5512 3456",
    dispatchedBy: "Ahmed Al-Thani",
    gatePassNo: "GP-2025-0456",
    checkpoints: [
      {
        checkpoint: "Loading Bay",
        time: "16:00",
        status: "Completed",
        verifiedBy: "Ahmed Al-Thani"
      },
      {
        checkpoint: "Security Gate",
        time: "16:15",
        status: "Completed",
        verifiedBy: "Security Team"
      },
      {
        checkpoint: "Exit Gate",
        time: "16:30",
        status: "Completed",
        verifiedBy: "Gate Officer"
      }
    ]
  } : null;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Goods-Dispatch")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Goods Dispatch" : dispatchData?.id}
            </h1>
            {!isNew && dispatchData && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={dispatchData.status === "Delivered" ? "default" : "outline"}>
                  {dispatchData.status}
                </Badge>
                <span className="text-gray-500">Dispatched on {dispatchData.date} at {dispatchData.time}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download Dispatch Note
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          {!isNew && dispatchData?.status === "Dispatched" && (
            <Button size="sm">
              <FileSignature className="w-4 h-4 mr-2" />
              Mark as Delivered
            </Button>
          )}
          {isNew && (
            <Button size="sm">
              <Send className="w-4 h-4 mr-2" />
              Dispatch
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">Dispatch Details</TabsTrigger>
          <TabsTrigger value="checkpoints">Checkpoints</TabsTrigger>
          <TabsTrigger value="delivery">Delivery Status</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* Dispatch Details Tab */}
        <TabsContent value="details" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Dispatch Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Dispatch Number</Label>
                  <Input 
                    value={isNew ? "Auto-generated" : dispatchData?.id}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Delivery Order *</Label>
                  <Select defaultValue={dispatchData?.deliveryOrder || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Delivery Order" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DO-2025-0089">DO-2025-0089 - Al Jazeera Trading</SelectItem>
                      <SelectItem value="DO-2025-0088">DO-2025-0088 - Qatar Imports</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Customer / Consignee *</Label>
                  <Input 
                    value={dispatchData?.customer || ""}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Dispatch Date *</Label>
                  <Input 
                    type="date" 
                    defaultValue={dispatchData?.date || "2025-12-11"}
                  />
                </div>
                <div>
                  <Label>Dispatch Time *</Label>
                  <Input 
                    type="time"
                    defaultValue={dispatchData?.time || ""}
                  />
                </div>
                <div>
                  <Label>Gate Pass Number</Label>
                  <Input 
                    placeholder="Enter gate pass number"
                    defaultValue={dispatchData?.gatePassNo || ""}
                  />
                </div>
              </div>
            </Card>

            {/* Transport & Personnel Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-green-600" />
                Transport & Personnel
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Truck / Vehicle *</Label>
                  <Input 
                    value={dispatchData?.truck || ""}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Driver Name *</Label>
                  <Input 
                    value={dispatchData?.driver || ""}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Driver Contact *</Label>
                  <Input 
                    value={dispatchData?.driverPhone || ""}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Dispatched By *</Label>
                  <Select defaultValue={dispatchData?.dispatchedBy || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select dispatcher" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ahmed Al-Thani">Ahmed Al-Thani</SelectItem>
                      <SelectItem value="Mohammed Hassan">Mohammed Hassan</SelectItem>
                      <SelectItem value="Fatima Al-Kuwari">Fatima Al-Kuwari</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Dispatch Status</Label>
                  <Select defaultValue={dispatchData?.status || "Dispatched"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ready">Ready for Dispatch</SelectItem>
                      <SelectItem value="Dispatched">Dispatched</SelectItem>
                      <SelectItem value="In Transit">In Transit</SelectItem>
                      <SelectItem value="Delivered">Delivered</SelectItem>
                      <SelectItem value="Returned">Returned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Special Instructions</Label>
                  <Textarea 
                    placeholder="Any special dispatch instructions..."
                    rows={3}
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Status Alert */}
          {!isNew && dispatchData && (
            <Card className="p-6 mt-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Dispatch Confirmed</h4>
                  <p className="text-gray-600">
                    Vehicle {dispatchData.truck} left the warehouse at {dispatchData.time} on {dispatchData.date}. 
                    All checkpoints completed successfully. Expected delivery time: 18:00.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        {/* Checkpoints Tab */}
        <TabsContent value="checkpoints" className="mt-6">
          <Card>
            <div className="p-6 border-b">
              <h3 className="text-gray-900">Dispatch Checkpoints</h3>
              <p className="text-gray-600 mt-1">Verification checkpoints for dispatch process</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead>Checkpoint</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Verified By</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isNew ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                        Select a delivery order to load checkpoints
                      </TableCell>
                    </TableRow>
                  ) : dispatchData?.checkpoints.map((checkpoint, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-gray-900">{checkpoint.checkpoint}</TableCell>
                      <TableCell className="text-gray-600">{checkpoint.time}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-50 border-green-300 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {checkpoint.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600">{checkpoint.verifiedBy}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Camera className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Delivery Status Tab */}
        <TabsContent value="delivery" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              Delivery Status & Tracking
            </h3>
            
            <div className="space-y-6">
              {/* Timeline */}
              <div>
                <h4 className="text-gray-900 mb-4">Delivery Timeline</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="text-gray-900">Dispatched from Warehouse</div>
                      <div className="text-gray-500">{dispatchData?.date} at {dispatchData?.time}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Truck className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="text-gray-900">In Transit</div>
                      <div className="text-gray-500">Expected arrival: 18:00</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="text-gray-400">Delivery Pending</div>
                      <div className="text-gray-400">Awaiting delivery confirmation</div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Delivery Confirmation */}
              <div>
                <h4 className="text-gray-900 mb-3">Delivery Confirmation</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Receiver Name</Label>
                      <Input placeholder="Name of person receiving" />
                    </div>
                    <div>
                      <Label>Receiver Signature</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <FileSignature className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500">Click to sign</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>Delivery Notes</Label>
                    <Textarea 
                      placeholder="Any notes about the delivery..."
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label>Proof of Delivery (Photos)</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 mb-3">Upload delivery photos</p>
                      <Button variant="outline" size="sm">
                        <Camera className="w-4 h-4 mr-2" />
                        Take Photo
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Related Documents</h3>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="text-gray-900">Delivery Order</div>
                    <div className="text-gray-500">{dispatchData?.deliveryOrder || "DO-2025-0089"}</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate("form", "warehouse", "Delivery-Order", dispatchData?.deliveryOrder || "DO-2025-0089")}
                >
                  View Document
                </Button>
              </div>

              <div className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="text-gray-900">Gate Pass</div>
                    <div className="text-gray-500">{dispatchData?.gatePassNo || "GP-2025-0456"}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  View Document
                </Button>
              </div>

              <Separator className="my-6" />

              <div>
                <h4 className="text-gray-900 mb-3">Attachments</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-3">Drag and drop files here, or click to browse</p>
                  <Button variant="outline" size="sm">
                    Upload Files
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
