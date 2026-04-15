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
  ArrowLeft, Save, Send, Package, User, DollarSign, 
  Building2, FileText, AlertCircle, CheckCircle, Clock,
  TrendingUp, Shield, Users, Warehouse
} from "lucide-react";

interface CentralWarehouseFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function CentralWarehouseForm({ docId, onNavigate }: CentralWarehouseFormProps) {
  const isNew = docId === "new";
  const [stockCategory, setStockCategory] = useState("new-purchase");
  const [stockType, setStockType] = useState("category-a");
  const [sourceType, setSourceType] = useState("purchase-order");

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Central-Warehouse")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Central Warehouse Receipt" : `CW Receipt: CWR-2025-0089`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">In Custody</Badge>
                <Badge variant="outline">Category A - In-House</Badge>
                <span className="text-gray-500">Received on 2025-11-25</span>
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
            Confirm Receipt
          </Button>
        </div>
      </div>

      {/* Key Concept Alert */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded">
        <h4 className="text-gray-900 mb-2 flex items-center gap-2">
          <Warehouse className="w-5 h-5 text-blue-600" />
          Central Warehouse (CW) Core Principles
        </h4>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <strong>Role:</strong> CW manages in-house inventory only (not trading stock)
          </div>
          <div>
            <strong>Custodianship:</strong> CW holds custody, NOT ownership
          </div>
          <div>
            <strong>Revenue:</strong> CW charges storage/handling fees only (cannot sell)
          </div>
        </div>
      </div>

      <Tabs defaultValue="receipt" className="w-full">
        <TabsList>
          <TabsTrigger value="receipt">Receipt Information</TabsTrigger>
          <TabsTrigger value="custodianship">4-Point Custodianship</TabsTrigger>
          <TabsTrigger value="costing">Landed Cost & Billing</TabsTrigger>
          <TabsTrigger value="distribution">Distribution & Delivery</TabsTrigger>
          <TabsTrigger value="virtual-storage">Virtual Warehouse</TabsTrigger>
        </TabsList>

        {/* Receipt Information Tab */}
        <TabsContent value="receipt" className="mt-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Receipt Details */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-gray-900 mb-4">Receipt Information</h3>
                <div className="space-y-4">
                  <div>
                    <Label>CW Receipt ID</Label>
                    <Input value={isNew ? "Auto-generated" : "CWR-2025-0089"} disabled />
                  </div>
                  <div>
                    <Label>Receipt Date *</Label>
                    <Input type="date" defaultValue="2025-11-25" />
                  </div>
                  <div>
                    <Label>24-Hour Pre-Notification Received?</Label>
                    <Select defaultValue="yes">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - Notified on Time</SelectItem>
                        <SelectItem value="no">No - Emergency Receipt</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-xs text-gray-500">
                      Cargo must notify CW 24 hours before ETA
                    </span>
                  </div>

                  <div>
                    <Label>Stock Type * (Critical Classification)</Label>
                    <Select value={stockType} onValueChange={setStockType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="category-a">
                          Category A - In-House Inventory (CW Channel)
                        </SelectItem>
                        <SelectItem value="category-b">
                          Category B - Trading Stock (Trading Warehouse)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {stockType === "category-b" && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded">
                      <AlertCircle className="w-4 h-4 text-red-600 inline mr-2" />
                      <strong>Warning:</strong> Trading stock should go to Trading Warehouse, not CW!
                    </div>
                  )}

                  {stockType === "category-a" && (
                    <>
                      <div>
                        <Label>Stock Category *</Label>
                        <Select value={stockCategory} onValueChange={setStockCategory}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new-purchase">New Purchase</SelectItem>
                            <SelectItem value="used-item">Used Item</SelectItem>
                            <SelectItem value="recycled-goods">Recycled Goods</SelectItem>
                            <SelectItem value="abandoned-item">Abandoned Item</SelectItem>
                            <SelectItem value="low-no-value">Low/No Value Items</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Source of Stock *</Label>
                        <Select value={sourceType} onValueChange={setSourceType}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="purchase-order">
                              Purchase Order (Domestic/International)
                            </SelectItem>
                            <SelectItem value="asset-retirement">
                              Asset Retirement
                            </SelectItem>
                            <SelectItem value="scrap-transfer">
                              Scrap Transfer
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                </div>
              </Card>

              {sourceType === "purchase-order" && (
                <Card className="p-6">
                  <h3 className="text-gray-900 mb-4">Purchase Flow (PRQ → PO → CW)</h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Purchase Requisition (PRQ) From</Label>
                      <Select defaultValue="afl">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="afl">AFL (Aeroflite Logistics)</SelectItem>
                          <SelectItem value="aflg">AFLG (Aeroflite Logistics Group)</SelectItem>
                          <SelectItem value="other">Other Internal Entity</SelectItem>
                        </SelectContent>
                      </Select>
                      <span className="text-xs text-gray-500">Requesting entity</span>
                    </div>

                    <div>
                      <Label>Purchase Order (PO) By / Payment From</Label>
                      <Select defaultValue="ctc">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ctc">CTC (Continental Trading Company)</SelectItem>
                          <SelectItem value="compas">Compas</SelectItem>
                          <SelectItem value="ktc">KTC</SelectItem>
                          <SelectItem value="mstc">MSTC</SelectItem>
                        </SelectContent>
                      </Select>
                      <span className="text-xs text-gray-500">
                        Importer of Record (IOR) - Must have import license
                      </span>
                    </div>

                    <div>
                      <Label>PRQ Number</Label>
                      <Input placeholder="e.g., PRQ-2025-0234" defaultValue="PRQ-2025-0234" />
                    </div>

                    <div>
                      <Label>PO Number</Label>
                      <Input placeholder="e.g., PO-CTC-2025-0567" defaultValue="PO-CTC-2025-0567" />
                    </div>

                    <div>
                      <Label>Import Type</Label>
                      <Select defaultValue="international">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="domestic">Domestic Purchase</SelectItem>
                          <SelectItem value="international">International Import</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            {/* Right Column - Shipment & Items */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-gray-900 mb-4">Shipment Details</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Shipper (Seller)</Label>
                    <Input placeholder="Supplier/Seller name" defaultValue="Global Supplies LLC" />
                  </div>
                  <div>
                    <Label>Consignee (IOR)</Label>
                    <Input placeholder="Must match PO company" defaultValue="CTC" disabled />
                    <span className="text-xs text-gray-500">
                      Payment company = Consignee = IOR
                    </span>
                  </div>
                  <div>
                    <Label>Notify Party</Label>
                    <Input placeholder="e.g., AFLG" defaultValue="AFLG" />
                    <span className="text-xs text-gray-500">
                      Party to be notified on arrival
                    </span>
                  </div>
                  <div>
                    <Label>Customs Clearance Under</Label>
                    <Input value="CTC" disabled />
                  </div>
                  <div>
                    <Label>ETA (Estimated Time of Arrival)</Label>
                    <Input type="datetime-local" defaultValue="2025-11-25T14:00" />
                  </div>
                  <div>
                    <Label>Actual Arrival Time</Label>
                    <Input type="datetime-local" defaultValue="2025-11-25T14:30" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-gray-900 mb-4">Items Received</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Condition</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Plastic Buckets</TableCell>
                      <TableCell>50 units</TableCell>
                      <TableCell>
                        <Badge variant="default">Good</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Office Desk (Used)</TableCell>
                      <TableCell>3 units</TableCell>
                      <TableCell>
                        <Badge variant="outline">Fair</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <Button variant="outline" size="sm" className="mt-3">
                  + Add Item
                </Button>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* 4-Point Custodianship Tab */}
        <TabsContent value="custodianship" className="mt-6">
          <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded">
            <h4 className="text-gray-900 mb-2">4-Point Custodianship Model</h4>
            <p className="text-gray-600">
              CW holds <strong>custodianship only</strong>, NOT ownership. Four parties ensure accountability:
              Holder cannot move items alone - requires Accounts ratification.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6 border-l-4 border-blue-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-gray-900">The Holder (Custodian 1)</h3>
                  <p className="text-sm text-gray-500">Physical holder at warehouse</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <Label>Holder Name *</Label>
                  <Select defaultValue="ahmed">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ahmed">Ahmed Al-Thani</SelectItem>
                      <SelectItem value="mohammed">Mohammed Hassan</SelectItem>
                      <SelectItem value="sara">Sara Al-Kuwari</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Storage Location</Label>
                  <Select defaultValue="loc-45">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loc-45">Location 45</SelectItem>
                      <SelectItem value="ccq">CCQ Special Store</SelectItem>
                      <SelectItem value="ho">Head Office</SelectItem>
                      <SelectItem value="mantech">Man-Tech Kitchen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Custody Start Date</Label>
                  <Input type="date" defaultValue="2025-11-25" />
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Responsibility:</strong> Cannot move or dispose of items without ratification from Accounts
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-green-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-gray-900">HOD of Holder</h3>
                  <p className="text-sm text-gray-500">Head of Department supervision</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <Label>HOD Name *</Label>
                  <Select defaultValue="fatima">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fatima">Fatima Al-Kuwari</SelectItem>
                      <SelectItem value="khalid">Khalid Mohammed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Department</Label>
                  <Input value="Warehouse Operations" disabled />
                </div>
                <div>
                  <Label>Contact</Label>
                  <Input defaultValue="+974 5555 1234" />
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Responsibility:</strong> Shares accountability with Holder for proper custody
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-orange-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-gray-900">The Owner</h3>
                  <p className="text-sm text-gray-500">Legal ownership of cargo</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <Label>Owner (Legal Title Holder) *</Label>
                  <Select defaultValue="ctc-project">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ctc-project">CTC Project</SelectItem>
                      <SelectItem value="compas">Compas</SelectItem>
                      <SelectItem value="afl">AFL</SelectItem>
                      <SelectItem value="aflg">AFLG</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-xs text-gray-500">
                    CW holds custody only - Owner holds legal title
                  </span>
                </div>
                <div>
                  <Label>Internal Sale To (End User)</Label>
                  <Select defaultValue="afl">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="afl">AFL (Aeroflite Logistics)</SelectItem>
                      <SelectItem value="aflg">AFLG</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-xs text-gray-500">
                    Owner will sell to end user internally
                  </span>
                </div>
                <div>
                  <Label>Ownership Transfer Date</Label>
                  <Input type="date" />
                  <span className="text-xs text-gray-500">Leave blank if not yet transferred</span>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Responsibility:</strong> Holds legal ownership and financial liability
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-red-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-gray-900">Accounts (Permanent)</h3>
                  <p className="text-sm text-gray-500">Movement ratification authority</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <Label>Accounts Representative *</Label>
                  <Select defaultValue="youssef">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youssef">Youssef Al-Kuwari</SelectItem>
                      <SelectItem value="abdullah">Abdullah Rahman</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Department</Label>
                  <Input value="Finance & Accounts" disabled />
                </div>
                <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded">
                  <Shield className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Critical Role</strong>
                    <p className="text-sm text-gray-600 mt-1">
                      Accounts MUST ratify all item movements. This is the control mechanism that prevents misuse.
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Responsibility:</strong> Ratifies all movements and maintains financial records
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 mt-6 bg-gray-50">
            <h4 className="text-gray-900 mb-3">Custodianship Summary & Control</h4>
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl text-blue-600 mb-1">1</div>
                <div className="text-sm text-gray-600">Holder</div>
                <div className="text-xs text-gray-500">Ahmed Al-Thani</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-green-600 mb-1">2</div>
                <div className="text-sm text-gray-600">HOD</div>
                <div className="text-xs text-gray-500">Fatima Al-Kuwari</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-orange-600 mb-1">3</div>
                <div className="text-sm text-gray-600">Owner</div>
                <div className="text-xs text-gray-500">CTC Project</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-red-600 mb-1">4</div>
                <div className="text-sm text-gray-600">Accounts</div>
                <div className="text-xs text-gray-500">Youssef Al-Kuwari</div>
              </div>
            </div>
            <div className="p-3 bg-white border rounded">
              <p className="text-sm text-gray-700">
                <strong>Control Principle:</strong> Although individual names may change, these four positions define 
                the required document flow. Holder cannot move items alone - Accounts must ratify to ensure proper 
                procedures and financial records are maintained.
              </p>
            </div>
          </Card>
        </TabsContent>

        {/* Landed Cost & Billing Tab */}
        <TabsContent value="costing" className="mt-6">
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <h4 className="text-gray-900 mb-2">CW Financial Model</h4>
            <p className="text-gray-600">
              CW <strong>cannot sell</strong> (sales tied to inventory ownership). CW only charges for 
              <strong> storage and handling</strong>. All charges added to landed cost.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Landed Cost Calculation</h3>
              <p className="text-sm text-gray-600 mb-4">
                Landed cost includes: Base cost + Import costs (if applicable) + CW share + Handling charges
              </p>

              <div className="space-y-4">
                <div>
                  <Label>Base Item Cost (From PO)</Label>
                  <Input type="number" placeholder="QAR" defaultValue="750.00" />
                </div>

                <div className="p-3 bg-gray-50 rounded">
                  <h4 className="text-sm text-gray-700 mb-2">Costs Billed by IOR (CTC/Compas)</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Customs Duties:</span>
                      <Input type="number" className="w-32" placeholder="QAR" defaultValue="75.00" />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Freight Charges:</span>
                      <Input type="number" className="w-32" placeholder="QAR" defaultValue="125.00" />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Port Handling:</span>
                      <Input type="number" className="w-32" placeholder="QAR" defaultValue="50.00" />
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-sm font-medium">Subtotal (IOR Costs):</span>
                      <span className="font-medium">QAR 250.00</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded">
                  <h4 className="text-sm text-gray-700 mb-2">CW Share & Handling</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Receiving & Inspection:</span>
                      <Input type="number" className="w-32" placeholder="QAR" defaultValue="25.00" />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">CW Administrative Fee:</span>
                      <Input type="number" className="w-32" placeholder="QAR" defaultValue="30.00" />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Handling Charges:</span>
                      <Input type="number" className="w-32" placeholder="QAR" defaultValue="45.00" />
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-sm font-medium">Subtotal (CW Costs):</span>
                      <span className="font-medium text-blue-600">QAR 100.00</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-500 rounded">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">Total Landed Cost:</span>
                    <span className="text-2xl font-bold text-green-600">QAR 1,100.00</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    QAR 750 (base) + QAR 250 (IOR) + QAR 100 (CW) = QAR 1,100
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Storage Billing</h3>
              <p className="text-sm text-gray-600 mb-4">
                CW charges storage only (cannot sell). Storage charges added to landed cost after free period.
              </p>

              <div className="space-y-4">
                <div>
                  <Label>Free Storage Period (Days)</Label>
                  <Input type="number" defaultValue="3" />
                  <span className="text-xs text-gray-500">
                    Similar to import clearance rules - e.g., 3 days free
                  </span>
                </div>

                <div>
                  <Label>Storage Rate (QAR/Day)</Label>
                  <Input type="number" defaultValue="5.00" />
                </div>

                <div>
                  <Label>Receipt Date</Label>
                  <Input type="date" defaultValue="2025-11-25" disabled />
                </div>

                <div>
                  <Label>Current Date / Planned Distribution</Label>
                  <Input type="date" defaultValue="2025-12-05" />
                </div>

                <div className="p-3 bg-gray-50 rounded">
                  <h4 className="text-sm text-gray-700 mb-2">Storage Calculation</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Total Days in Storage:</span>
                      <span className="font-medium">10 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Free Period:</span>
                      <span>3 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Billable Days:</span>
                      <span className="font-medium text-orange-600">7 days</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span>Storage Charges:</span>
                      <span className="font-medium text-orange-600">QAR 35.00</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                  <AlertCircle className="w-4 h-4 text-orange-600 inline mr-2" />
                  <span className="text-sm text-gray-700">
                    <strong>Example:</strong> A bucket purchased for QAR 15 can accrue QAR 20 in storage costs 
                    over 10 months, becoming QAR 35 total cost.
                  </span>
                </div>

                <div className="p-4 bg-blue-50 border-2 border-blue-500 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">Updated Landed Cost:</span>
                    <span className="text-xl font-bold text-blue-600">QAR 1,135.00</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Original QAR 1,100 + QAR 35 (storage) = QAR 1,135
                  </p>
                </div>

                <div>
                  <Label>Billing Grouping</Label>
                  <Select defaultValue="consolidated">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="itemwise">Item-wise Billing</SelectItem>
                      <SelectItem value="consolidated">
                        Consolidated (All AFL Material Together)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-xs text-gray-500">
                    Storage costs for in-house material often grouped into single billing
                  </span>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 mt-6">
            <h3 className="text-gray-900 mb-4">Inter-Company Billing</h3>
            <p className="text-sm text-gray-600 mb-4">
              All transactions between CW and internal customers handled via inter-company billing
            </p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From Entity</TableHead>
                  <TableHead>To Entity</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>CTC (IOR)</TableCell>
                  <TableCell>AFL (End User)</TableCell>
                  <TableCell>Base cost + Import costs</TableCell>
                  <TableCell>QAR 1,000.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>CW</TableCell>
                  <TableCell>AFL (End User)</TableCell>
                  <TableCell>Handling + Storage charges</TableCell>
                  <TableCell>QAR 135.00</TableCell>
                </TableRow>
                <TableRow className="bg-green-50">
                  <TableCell colSpan={3} className="font-medium">Total Cost to AFL</TableCell>
                  <TableCell className="font-bold text-green-600">QAR 1,135.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Distribution Tab */}
        <TabsContent value="distribution" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Distribution Management</h3>
            <p className="text-gray-600 mb-4">
              CW distributes to various internal parties. Distribution creates "virtual stores" in each office.
              End user receives goods against delivery note.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Distribution Requested By</Label>
                  <Select defaultValue="afl">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="afl">AFL</SelectItem>
                      <SelectItem value="aflg">AFLG</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Distribution Date</Label>
                  <Input type="date" defaultValue="2025-12-05" />
                </div>

                <div>
                  <Label>Delivery Note Number</Label>
                  <Input placeholder="DN-2025-xxxx" defaultValue="DN-2025-0234" />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>End User Location</Label>
                  <Select defaultValue="office-doha">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="office-doha">Doha Office</SelectItem>
                      <SelectItem value="office-ccq">CCQ Office</SelectItem>
                      <SelectItem value="office-ho">Head Office</SelectItem>
                      <SelectItem value="project-site">Project Site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Receiving Person</Label>
                  <Input placeholder="Name of receiver" defaultValue="Nasser Abdullah" />
                </div>

                <div>
                  <Label>Contact Number</Label>
                  <Input placeholder="+974 xxxx xxxx" defaultValue="+974 5555 6789" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Distribution Items (Creates Virtual Store)</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Total Qty</TableHead>
                  <TableHead>Distribute To</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Virtual Store Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Plastic Buckets</TableCell>
                  <TableCell>50 units</TableCell>
                  <TableCell>Doha Office</TableCell>
                  <TableCell>20 units</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Virtual Store Created
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Plastic Buckets</TableCell>
                  <TableCell>50 units</TableCell>
                  <TableCell>CCQ Office</TableCell>
                  <TableCell>15 units</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Virtual Store Created
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Plastic Buckets</TableCell>
                  <TableCell>50 units</TableCell>
                  <TableCell>HO Office</TableCell>
                  <TableCell>15 units</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Virtual Store Created
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <div className="mt-4 p-3 bg-blue-50 rounded">
              <p className="text-sm text-gray-700">
                <strong>Virtual Store Concept:</strong> 50 Nido items distributed to different offices creates 
                a "virtual store" in each location. Physical stock exists at each location, managed virtually.
              </p>
            </div>
          </Card>
        </TabsContent>

        {/* Virtual Warehouse Tab */}
        <TabsContent value="virtual-storage" className="mt-6">
          <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded">
            <h4 className="text-gray-900 mb-2">Virtual Warehouse Concept</h4>
            <p className="text-gray-600">
              Although stock is physically stored in nominated locations (45, CCQ, HO, Man-Tech kitchen), 
              the concept is a <strong>virtual warehouse with real products inside</strong>. 
              CW stores items under the purchasing company's name.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Physical Storage Locations</h3>
              <div className="space-y-3">
                <div className="p-3 border rounded">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Location 45</h4>
                    <Badge>Active</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Items Stored: 245</div>
                    <div>Capacity: 80%</div>
                    <div>Type: General Storage</div>
                  </div>
                </div>

                <div className="p-3 border rounded">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">CCQ Special Store</h4>
                    <Badge>Active</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Items Stored: 123</div>
                    <div>Capacity: 45%</div>
                    <div>Type: Specialized Storage</div>
                  </div>
                </div>

                <div className="p-3 border rounded">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Head Office (HO)</h4>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Items Stored: 67</div>
                    <div>Capacity: 30%</div>
                    <div>Type: Office Supplies</div>
                  </div>
                </div>

                <div className="p-3 border rounded">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Man-Tech Kitchen</h4>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Items Stored: 34</div>
                    <div>Capacity: 25%</div>
                    <div>Type: Kitchen/Pantry Items</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Virtual Organization by Owner</h3>
              <p className="text-sm text-gray-600 mb-4">
                Items stored under purchasing company's name, regardless of physical location
              </p>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Owner Company</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">CTC Project</div>
                      <div className="text-xs text-gray-500">Stored across 3 locations</div>
                    </TableCell>
                    <TableCell>156 items</TableCell>
                    <TableCell>QAR 45,600</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">Compas</div>
                      <div className="text-xs text-gray-500">Stored across 2 locations</div>
                    </TableCell>
                    <TableCell>89 items</TableCell>
                    <TableCell>QAR 32,100</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">AFL</div>
                      <div className="text-xs text-gray-500">Stored across 4 locations</div>
                    </TableCell>
                    <TableCell>224 items</TableCell>
                    <TableCell>QAR 67,890</TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
                <CheckCircle className="w-4 h-4 text-green-600 inline mr-2" />
                <span className="text-sm text-gray-700">
                  <strong>Virtual Warehouse Benefit:</strong> Single logical view of all inventory owned by 
                  a company, regardless of where it's physically stored.
                </span>
              </div>
            </Card>
          </div>

          <Card className="p-6 mt-6">
            <h3 className="text-gray-900 mb-4">Current Item Storage Details</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <Label>Physical Location</Label>
                <Select defaultValue="loc-45">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="loc-45">Location 45</SelectItem>
                    <SelectItem value="ccq">CCQ Special Store</SelectItem>
                    <SelectItem value="ho">Head Office</SelectItem>
                    <SelectItem value="mantech">Man-Tech Kitchen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Stored Under Company Name</Label>
                <Input value="CTC Project" disabled />
              </div>
              <div>
                <Label>End User (Will Be Distributed To)</Label>
                <Input value="AFL" disabled />
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded">
              <p className="text-sm text-gray-700">
                These items are physically at <strong>Location 45</strong>, owned by <strong>CTC Project</strong>, 
                and will be distributed to <strong>AFL</strong>. In the virtual warehouse system, they appear under 
                CTC's inventory until transferred.
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
