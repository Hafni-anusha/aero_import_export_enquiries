import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft, Save, Printer, QrCode, Barcode, Package,
  Plus, Check, Scan
} from "lucide-react";

interface LPNGenerationFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function LPNGenerationForm({ docId, onNavigate }: LPNGenerationFormProps) {
  const [warehouseType, setWarehouseType] = useState<"ecommerce" | "3pl" | "reefer">("3pl");
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "LPN-Generation")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "Generate License Plate Numbers (LPN)" : `LPN Batch: LPN-BATCH-2025-089`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="default">Generated</Badge>
                <Badge variant="outline">From RTS-2025-0089</Badge>
                <span className="text-gray-500">Generated on 2025-11-26</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-2" />
            Print Labels
          </Button>
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button size="sm">
            <QrCode className="w-4 h-4 mr-2" />
            Generate LPNs
          </Button>
        </div>
      </div>

      <Tabs defaultValue="generation" className="w-full">
        <TabsList>
          <TabsTrigger value="generation">LPN Generation</TabsTrigger>
          <TabsTrigger value="barcodes">Barcode Mapping</TabsTrigger>
          <TabsTrigger value="preview">Label Preview</TabsTrigger>
        </TabsList>

        {/* Generation Tab */}
        <TabsContent value="generation" className="mt-6">
          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Warehouse Type Selection */}
            <Card className="col-span-3 p-6">
              <h3 className="text-gray-900 mb-4">Warehouse Type & Barcode Strategy *</h3>
              <div className="grid grid-cols-3 gap-4">
                <Card 
                  className={`p-4 cursor-pointer transition-all ${warehouseType === "ecommerce" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                  onClick={() => setWarehouseType("ecommerce")}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Package className="w-6 h-6 text-blue-600" />
                    <h4 className="text-gray-900">E-commerce</h4>
                  </div>
                  <p className="text-gray-600 mb-2">Tote-based System</p>
                  <ul className="text-gray-500 space-y-1">
                    <li>• Small countable items</li>
                    <li>• Tote barcodes</li>
                    <li>• Item-pallet pairing</li>
                    <li>• Nova ASRS</li>
                  </ul>
                </Card>

                <Card 
                  className={`p-4 cursor-pointer transition-all ${warehouseType === "3pl" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                  onClick={() => setWarehouseType("3pl")}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Barcode className="w-6 h-6 text-green-600" />
                    <h4 className="text-gray-900">3PL Warehouse</h4>
                  </div>
                  <p className="text-gray-600 mb-2">License Plate Number</p>
                  <ul className="text-gray-500 space-y-1">
                    <li>• LPN grouping</li>
                    <li>• No pallet barcodes</li>
                    <li>• LPN on last item box</li>
                    <li>• Toyota VNA/Manual</li>
                  </ul>
                </Card>

                <Card 
                  className={`p-4 cursor-pointer transition-all ${warehouseType === "reefer" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                  onClick={() => setWarehouseType("reefer")}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <QrCode className="w-6 h-6 text-purple-600" />
                    <h4 className="text-gray-900">Reefer Warehouse</h4>
                  </div>
                  <p className="text-gray-600 mb-2">Flexible Grouping</p>
                  <ul className="text-gray-500 space-y-1">
                    <li>• Pallet or LPN grouping</li>
                    <li>• Mixed pallets allowed</li>
                    <li>• Compartment tracking</li>
                    <li>• Sieger ASRS (+5 to -15°C)</li>
                  </ul>
                </Card>
              </div>
            </Card>
          </div>

          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Reference Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label>RTS Reference *</Label>
                <Select defaultValue="rts089">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rts089">RTS-2025-0089</SelectItem>
                    <SelectItem value="rts088">RTS-2025-0088</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Customer</Label>
                <Input value="Al Jazeera Trading" disabled />
              </div>
              <div>
                <Label>Job Reference</Label>
                <Input value="JOB-2025-0234" disabled />
              </div>
              <div>
                <Label>Warehouse Location *</Label>
                <Select defaultValue={
                  warehouseType === "ecommerce" ? "nova" :
                  warehouseType === "reefer" ? "sieger" : "toyota"
                }>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sieger">QFZ - Sieger Cold Storage (+5 to -15°C)</SelectItem>
                    <SelectItem value="nova">QFZ - Nova Fulfillment Center (Tote-based)</SelectItem>
                    <SelectItem value="toyota">Main Warehouse - Toyota VNA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Barcode Type *</Label>
                <Select defaultValue={warehouseType === "ecommerce" ? "barcode-qr" : "lpn"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lpn">License Plate Number (LPN)</SelectItem>
                    <SelectItem value="barcode">Standard Barcode</SelectItem>
                    <SelectItem value="qr">QR Code</SelectItem>
                    <SelectItem value="barcode-qr">Barcode + QR Code</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Label Size</Label>
                <Select defaultValue="4x6">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4x6">4" x 6" (Standard)</SelectItem>
                    <SelectItem value="3x5">3" x 5" (Small)</SelectItem>
                    <SelectItem value="6x4">6" x 4" (Large)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">LPN Assignments</h3>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Group
              </Button>
            </div>

            {warehouseType === "ecommerce" && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-gray-700">
                  <strong>E-commerce Mode:</strong> Items will be grouped in Totes. Scan items and assign to tote numbers.
                </p>
              </div>
            )}

            {warehouseType === "3pl" && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded">
                <p className="text-gray-700">
                  <strong>3PL Mode:</strong> LPN will be affixed to the last item box. Pallets are not barcoded.
                </p>
              </div>
            )}

            {warehouseType === "reefer" && (
              <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded">
                <p className="text-gray-700">
                  <strong>Reefer Mode:</strong> Mixed pallets allowed. Track compartment numbers for multi-owner cargo.
                </p>
              </div>
            )}

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>LPN Number</TableHead>
                  <TableHead>Item Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>
                    {warehouseType === "ecommerce" ? "Tote Number" : 
                     warehouseType === "3pl" ? "Item Box ID" : "Pallet/Compartment"}
                  </TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Barcode className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">LPN-2025-089-001</span>
                    </div>
                  </TableCell>
                  <TableCell>ITEM-0045</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>498 kg</TableCell>
                  <TableCell>
                    {warehouseType === "ecommerce" && <Input className="w-32" placeholder="TOTE-A-001" />}
                    {warehouseType === "3pl" && <Input className="w-32" placeholder="BOX-0045-LAST" defaultValue="BOX-0045-LAST" />}
                    {warehouseType === "reefer" && <Input className="w-32" placeholder="PALLET-001-C1" defaultValue="PALLET-001-C1" />}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      <Check className="w-3 h-3 mr-1" />
                      Ready
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Barcode className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">LPN-2025-089-002</span>
                    </div>
                  </TableCell>
                  <TableCell>ITEM-0046</TableCell>
                  <TableCell>Dairy Products</TableCell>
                  <TableCell>300 boxes</TableCell>
                  <TableCell>
                    {warehouseType === "ecommerce" && <Input className="w-32" placeholder="TOTE-A-002" />}
                    {warehouseType === "3pl" && <Input className="w-32" placeholder="BOX-0046-LAST" defaultValue="BOX-0046-LAST" />}
                    {warehouseType === "reefer" && <Input className="w-32" placeholder="PALLET-001-C2" defaultValue="PALLET-001-C2" />}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      <Check className="w-3 h-3 mr-1" />
                      Ready
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Barcode Mapping Tab */}
        <TabsContent value="barcodes" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Barcode Mapping Configuration</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <Card className="p-4 bg-gray-50">
                <h4 className="text-gray-900 mb-3">Item → {warehouseType === "ecommerce" ? "Tote" : "LPN"} Mapping</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>{warehouseType === "ecommerce" ? "Tote" : "LPN"}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>ITEM-0045</TableCell>
                      <TableCell>
                        <Badge>LPN-2025-089-001</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>ITEM-0046</TableCell>
                      <TableCell>
                        <Badge>LPN-2025-089-002</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Card>

              {warehouseType === "ecommerce" && (
                <Card className="p-4 bg-gray-50">
                  <h4 className="text-gray-900 mb-3">Tote → Pallet Pairing</h4>
                  <p className="text-gray-600 mb-3">
                    During put-away, only pallet and location will be paired (items already mapped to pallet during receiving)
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Scan className="w-4 h-4 mr-2" />
                      Scan Pallet
                    </Button>
                  </div>
                </Card>
              )}

              {warehouseType === "3pl" && (
                <Card className="p-4 bg-gray-50">
                  <h4 className="text-gray-900 mb-3">LPN Placement Guidelines</h4>
                  <p className="text-gray-600 mb-2">
                    In 3PL operations, the LPN barcode label should be affixed to the last item box in the group.
                  </p>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Pallets are not barcoded (not fixed assets)</li>
                    <li>• LPN defines quantity based on UOM</li>
                    <li>• Groups can move independently of pallets</li>
                  </ul>
                </Card>
              )}

              {warehouseType === "reefer" && (
                <Card className="p-4 bg-gray-50">
                  <h4 className="text-gray-900 mb-3">Mixed Pallet Configuration</h4>
                  <p className="text-gray-600 mb-2">
                    Reefer warehouses allow different items on a single pallet with compartment tracking.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cargo Type:</span>
                      <Badge>Mixed Cargo</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ownership:</span>
                      <Badge>Single Owner</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Compartments:</span>
                      <Badge>C1, C2</Badge>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
              <h4 className="text-gray-900 mb-2">Important Barcode Mapping Rules</h4>
              <ul className="text-gray-700 space-y-1">
                {warehouseType === "ecommerce" && (
                  <>
                    <li>• Items in totes: Stock updated when items are picked from tote</li>
                    <li>• Items on pallets: Pallet-item barcode paired during receiving</li>
                    <li>• Put-away: Only pallet + location paired (items already mapped)</li>
                  </>
                )}
                {warehouseType === "3pl" && (
                  <>
                    <li>• LPN stuck on last item box (not on pallet)</li>
                    <li>• Pallets can come and go (temporary assets)</li>
                    <li>• LPN defines group quantity based on unit of measure</li>
                  </>
                )}
                {warehouseType === "reefer" && (
                  <>
                    <li>• Mixed pallets: Different items can share one pallet</li>
                    <li>• Compartment numbers must be clear for multi-item pallets</li>
                    <li>• Support for single/multiple cargo types and owners</li>
                  </>
                )}
              </ul>
            </div>
          </Card>
        </TabsContent>

        {/* Label Preview Tab */}
        <TabsContent value="preview" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Label Preview & Printing</h3>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="p-6 border-2 border-dashed">
                <div className="text-center space-y-4">
                  <div className="text-gray-900">LPN-2025-089-001</div>
                  <div className="flex justify-center">
                    <Barcode className="w-48 h-24 text-gray-400" />
                  </div>
                  <div className="flex justify-center">
                    <QrCode className="w-32 h-32 text-gray-400" />
                  </div>
                  <div className="text-gray-600">
                    <div>ITEM-0045</div>
                    <div>Frozen Meat Products</div>
                    <div>Qty: 498 kg</div>
                    <div>Location: QFZ Sieger</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 border-dashed">
                <div className="text-center space-y-4">
                  <div className="text-gray-900">LPN-2025-089-002</div>
                  <div className="flex justify-center">
                    <Barcode className="w-48 h-24 text-gray-400" />
                  </div>
                  <div className="flex justify-center">
                    <QrCode className="w-32 h-32 text-gray-400" />
                  </div>
                  <div className="text-gray-600">
                    <div>ITEM-0046</div>
                    <div>Dairy Products</div>
                    <div>Qty: 300 boxes</div>
                    <div>Location: QFZ Sieger</div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 flex justify-center gap-4">
              <Button variant="outline">
                <Printer className="w-4 h-4 mr-2" />
                Print Selected Labels
              </Button>
              <Button>
                <Printer className="w-4 h-4 mr-2" />
                Print All Labels
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
