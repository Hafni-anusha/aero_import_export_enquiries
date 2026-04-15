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
  ArrowLeft, Save, Send, Truck, Package, Plus, Trash2,
  CheckCircle, Box, Map
} from "lucide-react";

interface LoadConsolidationFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function LoadConsolidationForm({ docId, onNavigate }: LoadConsolidationFormProps) {
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Load-Consolidation")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Load Consolidation" : `Consolidation: CONS-2025-0089`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">Ready for Dispatch</Badge>
                <Badge variant="outline">3 Loads</Badge>
                <span className="text-gray-500">Created on 2025-11-25</span>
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
            Create Delivery Order
          </Button>
        </div>
      </div>

      <Tabs defaultValue="consolidation" className="w-full">
        <TabsList>
          <TabsTrigger value="consolidation">Load Consolidation</TabsTrigger>
          <TabsTrigger value="truck">Truck Assignment</TabsTrigger>
          <TabsTrigger value="tracking">Tracking Hierarchy</TabsTrigger>
        </TabsList>

        {/* Consolidation Tab */}
        <TabsContent value="consolidation" className="mt-6">
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Consolidation Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label>Consolidation ID</Label>
                <Input value={isNew ? "Auto-generated" : "CONS-2025-0089"} disabled />
              </div>
              <div>
                <Label>Consolidation Date *</Label>
                <Input type="date" defaultValue="2025-11-25" />
              </div>
              <div>
                <Label>Dispatch Priority</Label>
                <Select defaultValue="normal">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (10 hours)</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Warehouse Location</Label>
                <Input value="Main Warehouse" disabled />
              </div>
              <div>
                <Label>Prepared By</Label>
                <Select defaultValue="emp1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emp1">Ahmed Al-Thani</SelectItem>
                    <SelectItem value="emp2">Mohammed Hassan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Expected Dispatch Time</Label>
                <Input type="datetime-local" defaultValue="2025-11-25T18:00" />
              </div>
            </div>
          </Card>

          <Card className="p-6 mb-6">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded mb-6">
              <div className="flex items-start gap-3">
                <Box className="w-5 h-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Load ID Consolidation Process</h4>
                  <p className="text-gray-600 mb-3">
                    Multiple Load IDs (from completed pick lists) are grouped together for a single truck delivery. 
                    Each Load ID represents a complete, packed, and verified customer order.
                  </p>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 1</div>
                      <div className="text-gray-900">Select Load IDs</div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 2</div>
                      <div className="text-gray-900">Group by Route</div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 3</div>
                      <div className="text-gray-900">Assign Truck ID</div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="text-gray-600 mb-1">Step 4</div>
                      <div className="text-gray-900">Generate Docket</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Load IDs to Consolidate</h3>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Load ID
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Load ID</TableHead>
                  <TableHead>Customer Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Weight (kg)</TableHead>
                  <TableHead>Volume (CBM)</TableHead>
                  <TableHead>Delivery Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Badge>LOAD-2025-0456-001</Badge>
                  </TableCell>
                  <TableCell>ORD-2025-0234</TableCell>
                  <TableCell>Al Jazeera Trading</TableCell>
                  <TableCell>2</TableCell>
                  <TableCell>300</TableCell>
                  <TableCell>2.5</TableCell>
                  <TableCell>Industrial Area, Doha</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Badge>LOAD-2025-0457-001</Badge>
                  </TableCell>
                  <TableCell>ORD-2025-0235</TableCell>
                  <TableCell>Qatar Imports</TableCell>
                  <TableCell>3</TableCell>
                  <TableCell>150</TableCell>
                  <TableCell>1.8</TableCell>
                  <TableCell>Industrial Area, Doha</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Badge>LOAD-2025-0458-001</Badge>
                  </TableCell>
                  <TableCell>ORD-2025-0236</TableCell>
                  <TableCell>Gulf Trading Co</TableCell>
                  <TableCell>1</TableCell>
                  <TableCell>80</TableCell>
                  <TableCell>0.9</TableCell>
                  <TableCell>West Bay, Doha</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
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

            <div className="mt-6 flex justify-end">
              <div className="space-y-2 w-80">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Load IDs:</span>
                  <span className="text-gray-900">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Items:</span>
                  <span className="text-gray-900">6</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Weight:</span>
                  <span className="text-gray-900">530 kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Volume:</span>
                  <span className="text-gray-900">5.2 CBM</span>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-6">
            <Card className="p-5">
              <h4 className="text-gray-900 mb-3">Delivery Route Grouping</h4>
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">Route 1: Industrial Area</span>
                    <Badge>2 loads</Badge>
                  </div>
                  <div className="text-gray-500">LOAD-0456, LOAD-0457</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">Route 2: West Bay</span>
                    <Badge>1 load</Badge>
                  </div>
                  <div className="text-gray-500">LOAD-0458</div>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h4 className="text-gray-900 mb-3">Consolidation Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Unique Customers:</span>
                  <span className="text-gray-900">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Zones:</span>
                  <span className="text-gray-900">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Truck Capacity Used:</span>
                  <span className="text-gray-900">35%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Delivery Time:</span>
                  <span className="text-gray-900">3.5 hours</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Truck Assignment Tab */}
        <TabsContent value="truck" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Truck Assignment & Vehicle Details</h3>
            
            <div className="p-4 bg-green-50 border border-green-200 rounded mb-6">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-green-600 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Truck ID Generation</h4>
                  <p className="text-gray-600">
                    Once Load IDs are consolidated, a single Truck ID is assigned to track the entire multi-load shipment. 
                    This links all Load IDs under one master tracking reference.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <Label>Truck ID *</Label>
                <Input value={isNew ? "Auto-generated" : "TRK-2025-045"} disabled />
              </div>
              <div>
                <Label>Vehicle Registration *</Label>
                <Input placeholder="e.g., QTR-12345" defaultValue="QTR-12345" />
              </div>
              <div>
                <Label>Driver Name *</Label>
                <Select defaultValue="driver1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="driver1">Khalid Al-Mansouri</SelectItem>
                    <SelectItem value="driver2">Ahmed Ibrahim</SelectItem>
                    <SelectItem value="driver3">Mohammed Ali</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Driver Phone</Label>
                <Input placeholder="+974..." defaultValue="+974 5512 7890" />
              </div>
              <div>
                <Label>Vehicle Type</Label>
                <Select defaultValue="truck-10t">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="van-3t">Van (3 Ton)</SelectItem>
                    <SelectItem value="truck-5t">Truck (5 Ton)</SelectItem>
                    <SelectItem value="truck-10t">Truck (10 Ton)</SelectItem>
                    <SelectItem value="truck-20t">Truck (20 Ton)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Temperature Control</Label>
                <Select defaultValue="none">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None (Ambient)</SelectItem>
                    <SelectItem value="refrigerated">Refrigerated (+2 to +8°C)</SelectItem>
                    <SelectItem value="frozen">Frozen (-18°C)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded border">
              <h4 className="text-gray-900 mb-3">Load IDs Assigned to Truck</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">LOAD-2025-0456-001</Badge>
                <Badge variant="default">LOAD-2025-0457-001</Badge>
                <Badge variant="default">LOAD-2025-0458-001</Badge>
              </div>
              <div className="mt-3 pt-3 border-t">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="text-gray-600">Total Loads:</span>
                    <div className="text-gray-900">3</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Total Weight:</span>
                    <div className="text-gray-900">530 kg</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Vehicle Capacity:</span>
                    <div className="text-gray-900">35% utilized</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Tracking Hierarchy Tab */}
        <TabsContent value="tracking" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Complete Tracking Hierarchy</h3>
            <p className="text-gray-600 mb-6">
              End-to-end tracking from individual picks to final truck dispatch
            </p>

            <div className="space-y-4">
              <Card className="p-5 bg-purple-50 border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <Package className="w-5 h-5 text-purple-600" />
                  <h4 className="text-gray-900">Level 1: Drop IDs</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Individual items picked from specific locations
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">DROP-2025-0456-001</Badge>
                  <Badge variant="outline">DROP-2025-0456-002</Badge>
                  <Badge variant="outline">DROP-2025-0457-001</Badge>
                  <Badge variant="outline">DROP-2025-0457-002</Badge>
                  <Badge variant="outline">DROP-2025-0457-003</Badge>
                  <Badge variant="outline">DROP-2025-0458-001</Badge>
                </div>
              </Card>

              <div className="flex justify-center">
                <div className="text-gray-400">↓ Consolidation</div>
              </div>

              <Card className="p-5 bg-blue-50 border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <Box className="w-5 h-5 text-blue-600" />
                  <h4 className="text-gray-900">Level 2: Load IDs</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Consolidated, packed, and verified customer orders
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge>LOAD-2025-0456-001</Badge>
                  <Badge>LOAD-2025-0457-001</Badge>
                  <Badge>LOAD-2025-0458-001</Badge>
                </div>
              </Card>

              <div className="flex justify-center">
                <div className="text-gray-400">↓ Vehicle Assignment</div>
              </div>

              <Card className="p-5 bg-green-50 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <Truck className="w-5 h-5 text-green-600" />
                  <h4 className="text-gray-900">Level 3: Truck ID</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Master tracking for entire multi-load shipment
                </p>
                <Badge variant="default" className="text-lg px-4 py-2">
                  TRK-2025-045
                </Badge>
              </Card>

              <div className="flex justify-center">
                <div className="text-gray-400">↓ Documentation</div>
              </div>

              <Card className="p-5 bg-orange-50 border-orange-200">
                <div className="flex items-center gap-3 mb-3">
                  <Map className="w-5 h-5 text-orange-600" />
                  <h4 className="text-gray-900">Level 4: Delivery Order / Docket</h4>
                </div>
                <p className="text-gray-600 mb-3">
                  Official dispatch documentation
                </p>
                <Badge variant="default" className="text-lg px-4 py-2">
                  DO-2025-0089 (Docket for courier deliveries)
                </Badge>
              </Card>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
              <h4 className="text-gray-900 mb-2">Full Traceability Chain</h4>
              <p className="text-gray-600">
                Customer Order → Pick List → Drop IDs → Load ID → Truck ID → Delivery Order → 
                Signed Delivery / Return
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
