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
  ArrowLeft, Save, Send, FileText, Download, CheckCircle, AlertTriangle,
  Package, DollarSign, Truck, Calendar, User, MapPin, Hash, FileCheck
} from "lucide-react";

interface GRNFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function GRNForm({ docId, onNavigate }: GRNFormProps) {
  const isNew = docId === "new";
  const [postingStatus, setPostingStatus] = useState<"generated" | "posted">("generated");

  // Sample data for existing GRN
  const grnData = !isNew ? {
    id: docId || "GRN-2025-0890",
    rts: "RTS-2025-0088",
    customer: "Qatar Imports",
    status: "Generated",
    date: "2025-11-25",
    value: "QAR 67,300",
    items: [
      {
        item: "ITEM-0045",
        description: "Electronic Components - Batch A",
        receivedQty: "200",
        acceptedQty: "200",
        rejectedQty: "0",
        unit: "pcs",
        unitPrice: "QAR 125.00",
        totalValue: "QAR 25,000"
      },
      {
        item: "ITEM-0046",
        description: "Industrial Bearings - Type XL",
        receivedQty: "150",
        acceptedQty: "145",
        rejectedQty: "5",
        unit: "pcs",
        unitPrice: "QAR 85.00",
        totalValue: "QAR 12,325"
      },
      {
        item: "ITEM-0047",
        description: "Hydraulic Pumps - Model 2000",
        receivedQty: "50",
        acceptedQty: "50",
        rejectedQty: "0",
        unit: "units",
        unitPrice: "QAR 599.00",
        totalValue: "QAR 29,950"
      },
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
            onClick={() => onNavigate("list", "warehouse", "GRN")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Goods Receipt Note (GRN)" : grnData?.id}
            </h1>
            {!isNew && grnData && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={grnData.status === "Posted" ? "default" : "outline"}>
                  {grnData.status}
                </Badge>
                <span className="text-gray-500">Created on {grnData.date} | 10:30 AM</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {!isNew && grnData?.status === "Generated" && (
            <Button variant="outline" size="sm">
              <FileCheck className="w-4 h-4 mr-2" />
              Post to Accounting
            </Button>
          )}
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          {isNew && (
            <Button size="sm">
              <Send className="w-4 h-4 mr-2" />
              Generate GRN
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">GRN Details</TabsTrigger>
          <TabsTrigger value="items">Item Details</TabsTrigger>
          <TabsTrigger value="financial">Financial Posting</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* GRN Details Tab */}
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
                  <Label>GRN Number</Label>
                  <Input 
                    value={isNew ? "Auto-generated" : grnData?.id}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label>Receiving Tally Sheet (RTS) *</Label>
                  <Select defaultValue={grnData?.rts || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select RTS" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RTS-2025-0088">RTS-2025-0088 - Qatar Imports</SelectItem>
                      <SelectItem value="RTS-2025-0087">RTS-2025-0087 - Gulf Trading Co</SelectItem>
                      <SelectItem value="RTS-2025-0089">RTS-2025-0089 - Al Jazeera Trading</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Customer / Consignee *</Label>
                  <Select defaultValue={grnData?.customer || ""}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Customer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Qatar Imports">Qatar Imports</SelectItem>
                      <SelectItem value="Gulf Trading Co">Gulf Trading Co</SelectItem>
                      <SelectItem value="Al Jazeera Trading">Al Jazeera Trading</SelectItem>
                      <SelectItem value="Emirates Trading">Emirates Trading</SelectItem>
                      <SelectItem value="Doha Logistics">Doha Logistics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Receipt Date *</Label>
                  <Input 
                    type="date" 
                    defaultValue={grnData?.date || "2025-12-11"}
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select defaultValue={grnData?.status || "Generated"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Generated">Generated</SelectItem>
                      <SelectItem value="Posted">Posted to Accounting</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Additional Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-green-600" />
                Receipt Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label>Warehouse Location *</Label>
                  <Select defaultValue="QFZ - Sieger ASRS">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="QFZ - Sieger ASRS">QFZ - Sieger ASRS</SelectItem>
                      <SelectItem value="QFZ - Nova ASRS">QFZ - Nova ASRS</SelectItem>
                      <SelectItem value="Main - Toyota VNA">Main - Toyota VNA</SelectItem>
                      <SelectItem value="Main - Mitsubishi Forklift">Main - Mitsubishi Forklift</SelectItem>
                      <SelectItem value="Reefer Zone">Reefer Zone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Vehicle / Transport Details</Label>
                  <Input placeholder="Truck TRK-2025-045" />
                </div>
                <div>
                  <Label>Driver Name</Label>
                  <Input placeholder="Enter driver name" />
                </div>
                <div>
                  <Label>Contact Number</Label>
                  <Input placeholder="+974 XXXX XXXX" />
                </div>
                <div>
                  <Label>Remarks / Notes</Label>
                  <Textarea 
                    placeholder="Additional notes about this receipt..."
                    rows={3}
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Summary Card */}
          {!isNew && grnData && (
            <Card className="p-6 mt-6">
              <h3 className="text-gray-900 mb-4">Receipt Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-gray-600 mb-1">Total Items</div>
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">{grnData.items.length} line items</span>
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Total Value</div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">{grnData.value}</span>
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Accepted Quantity</div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-900">395 units</span>
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Rejected Quantity</div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-gray-900">5 units</span>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        {/* Item Details Tab */}
        <TabsContent value="items" className="mt-6">
          <Card>
            <div className="p-6 border-b">
              <h3 className="text-gray-900">Item Details</h3>
              <p className="text-gray-600 mt-1">Items received and their acceptance status</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead>Item Code</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Received Qty</TableHead>
                    <TableHead className="text-right">Accepted Qty</TableHead>
                    <TableHead className="text-right">Rejected Qty</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead className="text-right">Unit Price</TableHead>
                    <TableHead className="text-right">Total Value</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isNew ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                        Select an RTS to load item details
                      </TableCell>
                    </TableRow>
                  ) : grnData?.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-gray-900">{item.item}</TableCell>
                      <TableCell className="text-gray-600">{item.description}</TableCell>
                      <TableCell className="text-right text-gray-900">{item.receivedQty}</TableCell>
                      <TableCell className="text-right text-green-600">{item.acceptedQty}</TableCell>
                      <TableCell className="text-right text-red-600">{item.rejectedQty}</TableCell>
                      <TableCell className="text-gray-600">{item.unit}</TableCell>
                      <TableCell className="text-right text-gray-900">{item.unitPrice}</TableCell>
                      <TableCell className="text-right text-gray-900">{item.totalValue}</TableCell>
                      <TableCell>
                        {item.rejectedQty !== "0" ? (
                          <Badge variant="outline" className="bg-yellow-50 border-yellow-300 text-yellow-800">
                            Partial
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-green-50 border-green-300 text-green-800">
                            Complete
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {!isNew && grnData && (
              <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-end items-center gap-8">
                  <div className="text-right">
                    <div className="text-gray-600 mb-1">Subtotal</div>
                    <div className="text-gray-900">QAR 67,275</div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-600 mb-1">Adjustments</div>
                    <div className="text-gray-900">QAR 25</div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-600 mb-1">Total Value</div>
                    <div className="text-gray-900">{grnData.value}</div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Financial Posting Tab */}
        <TabsContent value="financial" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              Financial Posting & Accounting Integration
            </h3>
            
            <div className="space-y-6">
              {/* Posting Status */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  {grnData?.status === "Posted" ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">
                      {grnData?.status === "Posted" ? "Posted to Accounting" : "Pending Accounting Entry"}
                    </h4>
                    <p className="text-gray-600">
                      {grnData?.status === "Posted" 
                        ? "This GRN has been posted to the accounting system on 2025-11-25 at 11:00 AM"
                        : "This GRN is ready to be posted to the accounting system. Review details below and click 'Post to Accounting' to finalize."
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Accounting Entries Preview */}
              <div>
                <h4 className="text-gray-900 mb-3">Accounting Entries</h4>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Account</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Debit (QAR)</TableHead>
                        <TableHead className="text-right">Credit (QAR)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="text-gray-900">1400 - Inventory</TableCell>
                        <TableCell className="text-gray-600">Goods received from Qatar Imports</TableCell>
                        <TableCell className="text-right text-gray-900">67,300.00</TableCell>
                        <TableCell className="text-right text-gray-600">-</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="text-gray-900">2100 - Accounts Payable</TableCell>
                        <TableCell className="text-gray-600">Liability to Qatar Imports</TableCell>
                        <TableCell className="text-right text-gray-600">-</TableCell>
                        <TableCell className="text-right text-gray-900">67,300.00</TableCell>
                      </TableRow>
                      <TableRow className="bg-gray-50">
                        <TableCell colSpan={2} className="text-gray-900">Total</TableCell>
                        <TableCell className="text-right text-gray-900">67,300.00</TableCell>
                        <TableCell className="text-right text-gray-900">67,300.00</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Posting Details */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Posting Date</Label>
                  <Input 
                    type="date" 
                    defaultValue={grnData?.date || "2025-12-11"}
                  />
                </div>
                <div>
                  <Label>Fiscal Year</Label>
                  <Select defaultValue="2025">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025">FY 2025</SelectItem>
                      <SelectItem value="2024">FY 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Cost Center</Label>
                  <Select defaultValue="warehouse">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="warehouse">Warehouse Operations</SelectItem>
                      <SelectItem value="freight">Freight Forwarding</SelectItem>
                      <SelectItem value="customs">Customs Clearance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Reference Number</Label>
                  <Input placeholder="Optional reference" />
                </div>
              </div>

              {/* Action Buttons */}
              {grnData?.status !== "Posted" && (
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button variant="outline">
                    Preview Journal Entry
                  </Button>
                  <Button>
                    <FileCheck className="w-4 h-4 mr-2" />
                    Post to Accounting
                  </Button>
                </div>
              )}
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
                    <div className="text-gray-900">Receiving Tally Sheet</div>
                    <div className="text-gray-500">{grnData?.rts || "RTS-2025-0088"}</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate("form", "warehouse", "Receiving-Tally", grnData?.rts || "RTS-2025-0088")}
                >
                  View Document
                </Button>
              </div>
              <div className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="text-gray-900">Advanced Shipment Notice</div>
                    <div className="text-gray-500">ASN-2025-0088</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onNavigate("form", "warehouse", "ASN", "ASN-2025-0088")}
                >
                  View Document
                </Button>
              </div>
              <div className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-purple-600" />
                  <div>
                    <div className="text-gray-900">Packing List</div>
                    <div className="text-gray-500">PL-QI-2025-0088.pdf</div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Download
                </Button>
              </div>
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
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
