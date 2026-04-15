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
  ArrowLeft, Save, Send, FileText, Upload, Download, Plus, Trash2,
  Link, CheckCircle, AlertTriangle, FileCode, Database
} from "lucide-react";

interface ASNFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ASNForm({ docId, onNavigate }: ASNFormProps) {
  const [dataSource, setDataSource] = useState<"manual" | "edi" | "api">("manual");
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "ASN")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Advanced Shipment Notice (ASN)" : `ASN-2025-0089`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge>Received</Badge>
                <Badge variant="outline">EDI Import</Badge>
                <span className="text-gray-500">Created on 2025-11-25 | 09:45 AM</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download XML
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button size="sm">
            <Send className="w-4 h-4 mr-2" />
            Process ASN
          </Button>
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">ASN Details</TabsTrigger>
          <TabsTrigger value="items">Item Details</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
        </TabsList>

        {/* ASN Details Tab */}
        <TabsContent value="details" className="mt-6">
          <Card className="p-6">
            <div className="space-y-6">
              {/* Data Source Selection */}
              <div>
                <Label className="mb-3 block">Data Source Method *</Label>
                <div className="grid grid-cols-3 gap-4">
                  <Card 
                    className={`p-4 cursor-pointer transition-all ${dataSource === "manual" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                    onClick={() => setDataSource("manual")}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-gray-900">Manual Entry</div>
                        <div className="text-gray-500">Enter details manually</div>
                      </div>
                    </div>
                  </Card>
                  <Card 
                    className={`p-4 cursor-pointer transition-all ${dataSource === "edi" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                    onClick={() => setDataSource("edi")}
                  >
                    <div className="flex items-center gap-3">
                      <FileCode className="w-5 h-5 text-green-600" />
                      <div>
                        <div className="text-gray-900">EDI/XML Import</div>
                        <div className="text-gray-500">Upload XML file</div>
                      </div>
                    </div>
                  </Card>
                  <Card 
                    className={`p-4 cursor-pointer transition-all ${dataSource === "api" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                    onClick={() => setDataSource("api")}
                  >
                    <div className="flex items-center gap-3">
                      <Database className="w-5 h-5 text-purple-600" />
                      <div>
                        <div className="text-gray-900">API Integration</div>
                        <div className="text-gray-500">Customer system sync</div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* EDI/XML Upload Section */}
              {dataSource === "edi" && (
                <Card className="p-4 bg-green-50 border-green-200">
                  <div className="flex items-start gap-3">
                    <Upload className="w-5 h-5 text-green-600 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-2">Upload EDI/XML File</h3>
                      <p className="text-gray-600 mb-3">
                        Upload customer EDI file for automatic data extraction
                      </p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Upload className="w-4 h-4 mr-2" />
                          Select File
                        </Button>
                        <Button variant="outline" size="sm">
                          <Link className="w-4 h-4 mr-2" />
                          Fetch from Customer API
                        </Button>
                      </div>
                    </div>
                    {!isNew && (
                      <Badge variant="default">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        File Processed
                      </Badge>
                    )}
                  </div>
                </Card>
              )}

              {/* API Integration Section */}
              {dataSource === "api" && (
                <Card className="p-4 bg-purple-50 border-purple-200">
                  <div className="flex items-start gap-3">
                    <Database className="w-5 h-5 text-purple-600 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-2">Customer Inventory API Sync</h3>
                      <p className="text-gray-600 mb-3">
                        Automatically pull shipment data from customer's inventory system
                      </p>
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <Label>Customer API Endpoint</Label>
                          <Input placeholder="https://customer.api.com/shipments" disabled value="https://aljazeera.api/inventory" />
                        </div>
                        <div>
                          <Label>Last Sync</Label>
                          <Input disabled value="2025-11-25 09:30 AM" />
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Database className="w-4 h-4 mr-2" />
                        Sync Now
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              <Separator />

              {/* ASN Basic Information */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>ASN Number</Label>
                  <Input value={isNew ? "Auto-generated" : "ASN-2025-0089"} disabled />
                </div>
                <div>
                  <Label>ASN Date *</Label>
                  <Input type="date" defaultValue="2025-11-25" />
                </div>
                <div>
                  <Label>Customer *</Label>
                  <Select defaultValue={!isNew ? "customer1" : undefined}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer1">Al Jazeera Trading</SelectItem>
                      <SelectItem value="customer2">Qatar Imports</SelectItem>
                      <SelectItem value="customer3">Gulf Trading Co</SelectItem>
                      <SelectItem value="customer4">Doha Logistics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Customer Type</Label>
                  <Select defaultValue="external">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="internal">Internal Customer (Group Company)</SelectItem>
                      <SelectItem value="external">External Customer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Expected Arrival Date *</Label>
                  <Input type="datetime-local" defaultValue="2025-11-26T10:00" />
                </div>
                <div>
                  <Label>Warehouse Location *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select warehouse" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="qfz-cold">QFZ - Sieger Cold Storage (+5 to -15°C)</SelectItem>
                      <SelectItem value="qfz-nova">QFZ - Nova Fulfillment Center</SelectItem>
                      <SelectItem value="main-toyota">Main Warehouse - Toyota VNA</SelectItem>
                      <SelectItem value="main-a1">Main Warehouse - A1</SelectItem>
                      <SelectItem value="main-a2">Main Warehouse - A2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Warehouse Type *</Label>
                  <Select defaultValue="3pl">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecommerce">E-commerce (Tote-based)</SelectItem>
                      <SelectItem value="3pl">3PL (License Plate)</SelectItem>
                      <SelectItem value="reefer">Reefer (Temperature Control)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Job Reference *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select main/child job" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="job234">JOB-2025-0234 (Main Job)</SelectItem>
                      <SelectItem value="job235">JOB-2025-0235 (Child Job - Import)</SelectItem>
                      <SelectItem value="job236">JOB-2025-0236 (Child Job - Customs)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Purchase Order / Agreement Ref *</Label>
                  <Input placeholder="PO/Agreement number" defaultValue={!isNew ? "PO-2025-1234" : ""} />
                </div>
                <div>
                  <Label>Supplier / Shipper</Label>
                  <Input placeholder="Supplier name" />
                </div>
                <div>
                  <Label>Transport Mode</Label>
                  <Select defaultValue="sea">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="air">Air Freight</SelectItem>
                      <SelectItem value="sea">Sea Freight</SelectItem>
                      <SelectItem value="road">Road Transport</SelectItem>
                      <SelectItem value="rail">Rail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Container/Vehicle Number</Label>
                  <Input placeholder="Container ID or vehicle reg" />
                </div>
                <div className="col-span-2">
                  <Label>Special Handling Instructions</Label>
                  <Textarea 
                    placeholder="Temperature requirements, fragile items, hazmat handling, etc." 
                    rows={3}
                  />
                </div>
                <div className="col-span-2">
                  <Label>ASN Notes</Label>
                  <Textarea placeholder="Additional notes..." rows={2} />
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Item Details Tab */}
        <TabsContent value="items" className="mt-6">
          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Expected Items</h3>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Expected Qty</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Weight (kg)</TableHead>
                  <TableHead>Volume (CBM)</TableHead>
                  <TableHead>Value (QAR)</TableHead>
                  <TableHead>Temp Range</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="500" />
                  </TableCell>
                  <TableCell>
                    <Select defaultValue="kg">
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pcs">Pieces</SelectItem>
                        <SelectItem value="kg">Kilograms</SelectItem>
                        <SelectItem value="box">Boxes</SelectItem>
                        <SelectItem value="pallet">Pallets</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="500" />
                  </TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="2.5" />
                  </TableCell>
                  <TableCell>
                    <Input type="number" className="w-28" defaultValue="25000" />
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">-15°C</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>ITEM-0046</TableCell>
                  <TableCell>Dairy Products</TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="300" />
                  </TableCell>
                  <TableCell>
                    <Select defaultValue="box">
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pcs">Pieces</SelectItem>
                        <SelectItem value="kg">Kilograms</SelectItem>
                        <SelectItem value="box">Boxes</SelectItem>
                        <SelectItem value="pallet">Pallets</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="450" />
                  </TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="3.2" />
                  </TableCell>
                  <TableCell>
                    <Input type="number" className="w-28" defaultValue="18500" />
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">+5°C</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <Separator className="my-6" />

            <div className="flex justify-end">
              <div className="space-y-2 w-80">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Items:</span>
                  <span className="text-gray-900">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Expected Qty:</span>
                  <span className="text-gray-900">800 units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Weight:</span>
                  <span className="text-gray-900">950 kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Volume:</span>
                  <span className="text-gray-900">5.7 CBM</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-gray-900">Total Declared Value:</span>
                  <span className="text-gray-900">QAR 43,500.00</span>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Integration Tab */}
        <TabsContent value="integration" className="mt-6">
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Customer System Integration</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Integration Method</Label>
                  <Input value="EDI (XML)" disabled />
                </div>
                <div>
                  <Label>Customer System</Label>
                  <Input value="SAP ERP" disabled />
                </div>
                <div>
                  <Label>Data Synchronization</Label>
                  <Select defaultValue="auto">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Automatic (Real-time)</SelectItem>
                      <SelectItem value="scheduled">Scheduled (Daily)</SelectItem>
                      <SelectItem value="manual">Manual Trigger</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Confidentiality Agreement</Label>
                  <Select defaultValue="yes">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Signed & Active</SelectItem>
                      <SelectItem value="pending">Pending Signature</SelectItem>
                      <SelectItem value="no">Not Applicable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2">
                  <Label>Data Fields Synced</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge>Item Code</Badge>
                    <Badge>Description</Badge>
                    <Badge>Quantity</Badge>
                    <Badge>Weight</Badge>
                    <Badge>Volume</Badge>
                    <Badge>Value (Declared)</Badge>
                    <Badge variant="outline">Price (Excluded)</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Sync History</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Records</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>2025-11-25 09:30 AM</TableCell>
                    <TableCell>EDI/XML</TableCell>
                    <TableCell>2 items</TableCell>
                    <TableCell>
                      <Badge variant="default">Success</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </div>
        </TabsContent>

        {/* Workflow Tab */}
        <TabsContent value="workflow" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">ASN Processing Workflow</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">ASN Created</h4>
                  <p className="text-gray-600 mb-2">
                    Advanced Shipment Notice received from customer via EDI
                  </p>
                  <div className="text-gray-500">Completed: 2025-11-25 09:30 AM</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 bg-blue-600 rounded-full animate-pulse" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Convert to Receiving Tally Sheet (RTS)</h4>
                  <p className="text-gray-600 mb-2">
                    System will auto-generate RTS for physical verification
                  </p>
                  <Button size="sm" variant="outline">
                    Generate RTS Now
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Physical Receiving & Inspection</h4>
                  <p className="text-gray-600">
                    Warehouse staff will verify goods against RTS upon arrival
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Quality Inspection & NCR (if needed)</h4>
                  <p className="text-gray-600">
                    Two-level audit process and non-conformance reporting
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">LPN Generation & Barcode Tagging</h4>
                  <p className="text-gray-600">
                    Generate License Plate Numbers and apply barcodes/QR codes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Put-Away to ASRS/Location</h4>
                  <p className="text-gray-600">
                    Automated storage via Sieger/Nova ASRS or manual Toyota VNA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">GRN Generation & Financial Posting</h4>
                  <p className="text-gray-600">
                    Generate Goods Received Note and update financial records
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
