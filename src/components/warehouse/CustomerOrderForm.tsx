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
  ArrowLeft, Save, Send, FileText, Upload, CheckCircle, AlertTriangle,
  Clock, Mail, Globe, Database, Plus, Trash2
} from "lucide-react";

interface CustomerOrderFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CustomerOrderForm({ docId, onNavigate }: CustomerOrderFormProps) {
  const [instructionMethod, setInstructionMethod] = useState<"email" | "portal" | "api">("email");
  const [allocationMethod, setAllocationMethod] = useState<"fifo" | "fefo" | "lifo">("fifo");
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Customer-Order")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Customer Order" : `Order: ORD-2025-0234`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">Pre-Allocated</Badge>
                <Badge variant="outline">FIFO</Badge>
                <span className="text-gray-500">Created on 2025-11-25 | 14:30 PM</span>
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
            Process Order
          </Button>
        </div>
      </div>

      <Tabs defaultValue="order" className="w-full">
        <TabsList>
          <TabsTrigger value="order">Order Details</TabsTrigger>
          <TabsTrigger value="allocation">Stock Pre-Allocation</TabsTrigger>
          <TabsTrigger value="delivery">Delivery Requirements</TabsTrigger>
          <TabsTrigger value="tracking">Tracking & Audit</TabsTrigger>
        </TabsList>

        {/* Order Details Tab */}
        <TabsContent value="order" className="mt-6">
          {/* Customer Instruction Method */}
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Customer Instruction Capture Method *</h3>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card 
                className={`p-4 cursor-pointer transition-all ${instructionMethod === "email" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setInstructionMethod("email")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Mail className="w-6 h-6 text-blue-600" />
                  <h4 className="text-gray-900">Conditional Email</h4>
                </div>
                <p className="text-gray-600">
                  Capture instructions via structured email template
                </p>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all ${instructionMethod === "portal" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setInstructionMethod("portal")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="w-6 h-6 text-green-600" />
                  <h4 className="text-gray-900">Customer Portal</h4>
                </div>
                <p className="text-gray-600">
                  Online order entry system with validation
                </p>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all ${instructionMethod === "api" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setInstructionMethod("api")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Database className="w-6 h-6 text-purple-600" />
                  <h4 className="text-gray-900">API Integration</h4>
                </div>
                <p className="text-gray-600">
                  Real-time sync with customer ERP/WMS
                </p>
              </Card>
            </div>

            {instructionMethod === "email" && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-2">Email Instructions Received</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Email From</Label>
                        <Input defaultValue="procurement@aljazeera.qa" disabled />
                      </div>
                      <div>
                        <Label>Received Date/Time</Label>
                        <Input type="datetime-local" defaultValue="2025-11-25T14:15" disabled />
                      </div>
                      <div className="col-span-2">
                        <Label>Email Reference/Subject</Label>
                        <Input defaultValue="Delivery Request - Urgent Stock Requirement" disabled />
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Attach Email Copy
                      </Button>
                      <Button variant="outline" size="sm">
                        View Email Thread
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {instructionMethod === "portal" && (
              <div className="p-4 bg-green-50 border border-green-200 rounded">
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-gray-900 mb-2">Portal Order Entry</h4>
                    <p className="text-gray-600 mb-3">
                      Customer submitted order through online portal with digital signature and timestamp
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Portal User:</span>
                        <span className="text-gray-900">ahmed.ali@aljazeera.qa</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Submission Time:</span>
                        <span className="text-gray-900">2025-11-25 14:15:32 AST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Digital Signature:</span>
                        <Badge variant="default">Verified</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {instructionMethod === "api" && (
              <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                <div className="flex items-start gap-3">
                  <Database className="w-5 h-5 text-purple-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-2">API Order Sync</h4>
                    <p className="text-gray-600 mb-3">
                      Order automatically synced from customer's ERP system
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>Customer System</Label>
                        <Input value="SAP ERP" disabled />
                      </div>
                      <div>
                        <Label>API Endpoint</Label>
                        <Input value="api.aljazeera.qa/orders" disabled />
                      </div>
                      <div>
                        <Label>Sync Status</Label>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="text-green-600">Connected</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Order Information</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label>Order Number</Label>
                <Input value={isNew ? "Auto-generated" : "ORD-2025-0234"} disabled />
              </div>
              <div>
                <Label>Order Date *</Label>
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
                <Label>Customer PO/Reference *</Label>
                <Input placeholder="Customer purchase order number" defaultValue={!isNew ? "PO-QTR-2025-4567" : ""} />
              </div>
              <div>
                <Label>Job Reference</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Link to job (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="job234">JOB-2025-0234 (Main Job)</SelectItem>
                    <SelectItem value="job235">JOB-2025-0235 (Child Job)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Order Priority</Label>
                <Select defaultValue="high">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (10 hours)</SelectItem>
                    <SelectItem value="high">High Priority (Next Day)</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label>Customer Special Instructions</Label>
                <Textarea 
                  placeholder="Any special handling, packaging, or delivery instructions"
                  rows={3}
                  defaultValue={!isNew ? "Please ensure temperature-controlled delivery. Items must be delivered before 10 AM." : ""}
                />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Stock Pre-Allocation Tab */}
        <TabsContent value="allocation" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Stock Allocation Method Selection *</h3>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card 
                className={`p-4 cursor-pointer transition-all ${allocationMethod === "fifo" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setAllocationMethod("fifo")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl">📦→</div>
                  <h4 className="text-gray-900">FIFO</h4>
                </div>
                <p className="text-gray-600 mb-3">First In, First Out</p>
                <p className="text-gray-500">Oldest stock dispatched first. Standard for non-perishables.</p>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all ${allocationMethod === "fefo" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setAllocationMethod("fefo")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl">📅→</div>
                  <h4 className="text-gray-900">FEFO</h4>
                </div>
                <p className="text-gray-600 mb-3">First Expired, First Out</p>
                <p className="text-gray-500">Earliest expiry date dispatched first. Best for perishables.</p>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all ${allocationMethod === "lifo" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setAllocationMethod("lifo")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl">←📦</div>
                  <h4 className="text-gray-900">LIFO</h4>
                </div>
                <p className="text-gray-600 mb-3">Last In, First Out</p>
                <p className="text-gray-500">Newest stock dispatched first. For specific use cases.</p>
              </Card>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Feasibility Check</h4>
                  <p className="text-gray-600">
                    System will automatically verify if sufficient stock is available using the selected allocation method.
                    If the request cannot be fulfilled, you will be notified with alternative suggestions.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Requested Items</h3>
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
                  <TableHead>Requested Qty</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Available Stock</TableHead>
                  <TableHead>Allocation Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>
                    <Input type="number" className="w-24" defaultValue="200" />
                  </TableCell>
                  <TableCell>kg</TableCell>
                  <TableCell>
                    <Badge variant="default">498 kg available</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Can Fulfill
                    </Badge>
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
                    <Input type="number" className="w-24" defaultValue="100" />
                  </TableCell>
                  <TableCell>boxes</TableCell>
                  <TableCell>
                    <Badge variant="default">300 boxes available</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Can Fulfill
                    </Badge>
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

            <div className="p-4 bg-green-50 border border-green-200 rounded">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-gray-900 mb-1">Pre-Allocation Result</h4>
                  <p className="text-gray-600">
                    All requested items can be fulfilled using {allocationMethod.toUpperCase()} method
                  </p>
                </div>
                <Badge variant="default" className="text-lg px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Allocation Successful
                </Badge>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Delivery Requirements Tab */}
        <TabsContent value="delivery" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Delivery Time Commitment *</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Card className="p-4 border-2 border-orange-600 bg-orange-50">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-orange-600" />
                  <h4 className="text-gray-900">10-Hour Commitment</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Express delivery within 10 hours from order confirmation
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Time:</span>
                    <span className="text-gray-900">14:30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Commitment Time:</span>
                    <span className="text-orange-600">00:30 (Next Day)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge variant="default">Feasible</Badge>
                  </div>
                </div>
              </Card>

              <Card className="p-4 border-2 hover:border-blue-600 transition-all cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <h4 className="text-gray-900">Next Day Delivery</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Standard delivery by next business day
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Date:</span>
                    <span className="text-gray-900">2025-11-25</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Date:</span>
                    <span className="text-blue-600">2025-11-26</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge variant="default">Feasible</Badge>
                  </div>
                </div>
              </Card>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Delivery Feasibility Confirmed</h4>
                  <p className="text-gray-600">
                    System has verified that the selected delivery commitment can be met based on current inventory location,
                    picking capacity, and logistics availability.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Delivery Details</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label>Delivery Address *</Label>
                <Textarea 
                  placeholder="Complete delivery address"
                  rows={3}
                  defaultValue="Al Jazeera Trading Warehouse&#10;Industrial Area, Street 47&#10;Doha, Qatar"
                />
              </div>
              <div>
                <Label>Delivery Contact</Label>
                <div className="space-y-3">
                  <div>
                    <Label>Contact Person</Label>
                    <Input placeholder="Name" defaultValue="Ahmed Ali" />
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <Input placeholder="+974..." defaultValue="+974 5512 3456" />
                  </div>
                </div>
              </div>
              <div>
                <Label>Preferred Delivery Time</Label>
                <Input type="time" defaultValue="08:00" />
              </div>
              <div>
                <Label>Delivery Instructions</Label>
                <Input placeholder="e.g., Gate 3, Loading Bay A" />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Tracking & Audit Tab */}
        <TabsContent value="tracking" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Order Audit Trail</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Order Created</h4>
                  <p className="text-gray-600 mb-2">
                    Customer instructions received via {instructionMethod === "email" ? "conditional email" : instructionMethod === "portal" ? "customer portal" : "API integration"}
                  </p>
                  <div className="text-gray-500">2025-11-25 14:30 PM | Created by: System</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Stock Pre-Allocated ({allocationMethod.toUpperCase()})</h4>
                  <p className="text-gray-600 mb-2">
                    All items successfully allocated using {allocationMethod.toUpperCase()} method
                  </p>
                  <div className="text-gray-500">2025-11-25 14:32 PM | System Auto-Allocation</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 bg-blue-600 rounded-full animate-pulse" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Awaiting Pick List Generation</h4>
                  <p className="text-gray-600">
                    Next step: Generate pick list with Drop IDs, Location IDs, and Delivery Note IDs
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
