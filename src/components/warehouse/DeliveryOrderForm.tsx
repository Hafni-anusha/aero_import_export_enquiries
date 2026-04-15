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
  Package, Clock, User, CheckCircle, AlertCircle
} from "lucide-react";

interface DeliveryOrderFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function DeliveryOrderForm({ docId, onNavigate }: DeliveryOrderFormProps) {
  const isNew = docId === "new";

  // Sample data for existing Delivery Order
  const doData = !isNew ? {
    id: docId || "DO-2025-0089",
    truck: "TRK-2025-045",
    customer: "Al Jazeera Trading",
    status: "Ready for Dispatch",
    date: "2025-11-25",
    loads: "3",
    driver: "Mohammed Hassan",
    driverPhone: "+974 5512 3456",
    route: "Warehouse → Customer Site A",
    estimatedDelivery: "2025-11-25 18:00",
    consolidation: "CONS-2025-0089",
    items: [
      {
        pickList: "PICK-2025-0456",
        loadId: "LID-2025-0123",
        items: "5 pallets",
        weight: "250 kg",
        volume: "2.1 CBM"
      },
      {
        pickList: "PICK-2025-0457",
        loadId: "LID-2025-0124",
        items: "3 boxes",
        weight: "180 kg",
        volume: "1.8 CBM"
      },
      {
        pickList: "PICK-2025-0458",
        loadId: "LID-2025-0125",
        items: "2 pallets",
        weight: "100 kg",
        volume: "1.3 CBM"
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
            onClick={() => onNavigate("list", "warehouse", "Delivery-Order")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Delivery Order" : doData?.id}
            </h1>
            {!isNew && doData && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={doData.status === "Dispatched" ? "default" : "outline"}>
                  {doData.status}
                </Badge>
                <span className="text-gray-500">Created on {doData.date} | 04:30 PM</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download DO
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          {!isNew && doData?.status === "Ready for Dispatch" && (
            <Button size="sm">
              <Send className="w-4 h-4 mr-2" />
              Dispatch
            </Button>
          )}
          {isNew && (
            <Button size="sm">
              <Send className="w-4 h-4 mr-2" />
              Create DO
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">Delivery Details</TabsTrigger>
          <TabsTrigger value="loads">Load Details</TabsTrigger>
          <TabsTrigger value="route">Route & Schedule</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* Delivery Details Tab */}
        <TabsContent value="details" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Basic Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Delivery Order Number</Label>
                  <Input 
                    value={isNew ? "Auto-generated" : doData?.id}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Load Consolidation *</Label>
                  <Select defaultValue={doData?.consolidation || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Consolidation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CONS-2025-0089">CONS-2025-0089 - 3 loads</SelectItem>
                      <SelectItem value="CONS-2025-0088">CONS-2025-0088 - 2 loads</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Customer / Consignee *</Label>
                  <Select defaultValue={doData?.customer || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Customer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Al Jazeera Trading">Al Jazeera Trading</SelectItem>
                      <SelectItem value="Qatar Imports">Qatar Imports</SelectItem>
                      <SelectItem value="Gulf Trading Co">Gulf Trading Co</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Delivery Date *</Label>
                  <Input 
                    type="date" 
                    defaultValue={doData?.date || "2025-12-11"}
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select defaultValue={doData?.status || "Ready for Dispatch"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ready for Dispatch">Ready for Dispatch</SelectItem>
                      <SelectItem value="Dispatched">Dispatched</SelectItem>
                      <SelectItem value="In Transit">In Transit</SelectItem>
                      <SelectItem value="Delivered">Delivered</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Transport Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-green-600" />
                Transport Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Truck / Vehicle *</Label>
                  <Select defaultValue={doData?.truck || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Truck" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TRK-2025-045">TRK-2025-045 - 10 Ton Truck</SelectItem>
                      <SelectItem value="TRK-2025-044">TRK-2025-044 - 5 Ton Truck</SelectItem>
                      <SelectItem value="TRK-2025-046">TRK-2025-046 - 15 Ton Truck</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Driver Name *</Label>
                  <Input 
                    placeholder="Enter driver name"
                    defaultValue={doData?.driver || ""}
                  />
                </div>
                <div>
                  <Label>Driver Contact *</Label>
                  <Input 
                    placeholder="+974 XXXX XXXX"
                    defaultValue={doData?.driverPhone || ""}
                  />
                </div>
                <div>
                  <Label>Estimated Delivery Time</Label>
                  <Input 
                    type="datetime-local"
                    defaultValue={doData?.estimatedDelivery || ""}
                  />
                </div>
                <div>
                  <Label>Delivery Instructions</Label>
                  <Textarea 
                    placeholder="Special delivery instructions..."
                    rows={3}
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Summary Card */}
          {!isNew && doData && (
            <Card className="p-6 mt-6">
              <h3 className="text-gray-900 mb-4">Delivery Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-gray-600 mb-1">Total Loads</div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">{doData.loads} loads</span>
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Total Weight</div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">530 kg</span>
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Total Volume</div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">5.2 CBM</span>
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Delivery Status</div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-900">On Schedule</span>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        {/* Load Details Tab */}
        <TabsContent value="loads" className="mt-6">
          <Card>
            <div className="p-6 border-b">
              <h3 className="text-gray-900">Load Details</h3>
              <p className="text-gray-600 mt-1">Consolidated loads assigned to this delivery order</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead>Pick List</TableHead>
                    <TableHead>Load ID</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead className="text-right">Weight</TableHead>
                    <TableHead className="text-right">Volume</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isNew ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                        Select a load consolidation to view loads
                      </TableCell>
                    </TableRow>
                  ) : doData?.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-gray-900">{item.pickList}</TableCell>
                      <TableCell className="text-gray-900">{item.loadId}</TableCell>
                      <TableCell className="text-gray-600">{item.items}</TableCell>
                      <TableCell className="text-right text-gray-900">{item.weight}</TableCell>
                      <TableCell className="text-right text-gray-900">{item.volume}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-50 border-green-300 text-green-800">
                          Ready
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Route & Schedule Tab */}
        <TabsContent value="route" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              Route & Schedule Information
            </h3>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Pickup Location</Label>
                  <Input 
                    placeholder="Warehouse address"
                    defaultValue="Main Warehouse - QFZ, Doha"
                  />
                </div>
                <div>
                  <Label>Delivery Location</Label>
                  <Input 
                    placeholder="Customer address"
                    defaultValue="Customer Site A - Industrial Area"
                  />
                </div>
                <div>
                  <Label>Scheduled Pickup Time</Label>
                  <Input 
                    type="datetime-local"
                    defaultValue="2025-11-25T16:00"
                  />
                </div>
                <div>
                  <Label>Estimated Delivery Time</Label>
                  <Input 
                    type="datetime-local"
                    defaultValue={doData?.estimatedDelivery || ""}
                  />
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-gray-900 mb-3">Route Plan</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      1
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-900">Warehouse - QFZ</div>
                      <div className="text-gray-500">Pickup: 16:00</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      2
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-900">Customer Site A - Industrial Area</div>
                      <div className="text-gray-500">Expected: 18:00</div>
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
                    <div className="text-gray-900">Load Consolidation</div>
                    <div className="text-gray-500">{doData?.consolidation || "CONS-2025-0089"}</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate("form", "warehouse", "Load-Consolidation", doData?.consolidation || "CONS-2025-0089")}
                >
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
