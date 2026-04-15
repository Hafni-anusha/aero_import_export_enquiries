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
  ArrowLeft, Save, Send, MapPin, Cpu, CheckCircle, Clock,
  AlertCircle, Radio, DoorOpen, Box
} from "lucide-react";

interface PutAwayFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function PutAwayForm({ docId, onNavigate }: PutAwayFormProps) {
  const [asrsMode, setAsrsMode] = useState<"sieger" | "nova" | "manual">("sieger");
  const isNew = docId === "new";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Put-Away-List")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Put-Away List" : `Put-Away List: PWA-2025-0567`}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">In Progress</Badge>
                <Badge variant="outline">Sieger ASRS</Badge>
                <span className="text-gray-500">Created on 2025-11-26</span>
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
            Send to {asrsMode === "sieger" ? "Sieger" : asrsMode === "nova" ? "Nova" : "Warehouse"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="putaway" className="w-full">
        <TabsList>
          <TabsTrigger value="putaway">Put-Away Details</TabsTrigger>
          <TabsTrigger value="asrs">ASRS Integration</TabsTrigger>
          <TabsTrigger value="tracking">Real-Time Tracking</TabsTrigger>
        </TabsList>

        {/* Put-Away Details Tab */}
        <TabsContent value="putaway" className="mt-6">
          {/* ASRS Mode Selection */}
          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Warehouse System & Put-Away Mode *</h3>
            <div className="grid grid-cols-3 gap-4">
              <Card 
                className={`p-4 cursor-pointer transition-all ${asrsMode === "sieger" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setAsrsMode("sieger")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Cpu className="w-6 h-6 text-blue-600" />
                  <h4 className="text-gray-900">Sieger ASRS</h4>
                </div>
                <p className="text-gray-600 mb-2">Automated Cold Storage</p>
                <ul className="text-gray-500 space-y-1">
                  <li>• QFZ Facility</li>
                  <li>• +5 to -15°C range</li>
                  <li>• 68x20ft + 68x40ft containers</li>
                  <li>• Fully automated</li>
                </ul>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-600">Connected</span>
                </div>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all ${asrsMode === "nova" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setAsrsMode("nova")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Box className="w-6 h-6 text-purple-600" />
                  <h4 className="text-gray-900">Nova ASRS</h4>
                </div>
                <p className="text-gray-600 mb-2">Fulfillment Center</p>
                <ul className="text-gray-500 space-y-1">
                  <li>• QFZ Facility</li>
                  <li>• Chiller range</li>
                  <li>• 2 Lifts (Tote-based)</li>
                  <li>• Automated picking</li>
                </ul>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-600">Connected</span>
                </div>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all ${asrsMode === "manual" ? "border-blue-600 bg-blue-50" : "hover:border-gray-400"}`}
                onClick={() => setAsrsMode("manual")}
              >
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-6 h-6 text-orange-600" />
                  <h4 className="text-gray-900">Manual Put-Away</h4>
                </div>
                <p className="text-gray-600 mb-2">Toyota VNA BT System</p>
                <ul className="text-gray-500 space-y-1">
                  <li>• Main warehouses</li>
                  <li>• Manual operations</li>
                  <li>• Barcode scanning</li>
                  <li>• Staff-operated</li>
                </ul>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-yellow-600">Manual Mode</span>
                </div>
              </Card>
            </div>
          </Card>

          <Card className="p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Reference Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label>Job ID *</Label>
                <Select defaultValue="job234">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="job234">JOB-2025-0234 (Main Job)</SelectItem>
                    <SelectItem value="job235">JOB-2025-0235 (Child Job)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>LPN Batch Reference</Label>
                <Input value="LPN-BATCH-2025-089" disabled />
              </div>
              <div>
                <Label>Customer</Label>
                <Input value="Al Jazeera Trading" disabled />
              </div>
              <div>
                <Label>Warehouse Location *</Label>
                <Select defaultValue={asrsMode === "sieger" ? "sieger" : asrsMode === "nova" ? "nova" : "toyota"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sieger">QFZ - Sieger Cold Storage</SelectItem>
                    <SelectItem value="nova">QFZ - Nova Fulfillment Center</SelectItem>
                    <SelectItem value="toyota">Main Warehouse - Toyota VNA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Put-Away Priority</Label>
                <Select defaultValue="normal">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (Perishable)</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Assigned Operator</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select operator" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emp1">Ahmed Al-Thani</SelectItem>
                    <SelectItem value="emp2">Mohammed Hassan</SelectItem>
                    <SelectItem value="emp3">Fatima Al-Kuwari</SelectItem>
                    <SelectItem value="auto">Auto (ASRS)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Put-Away Items & Location Assignment</h3>

            {asrsMode === "sieger" && (
              <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded">
                <div className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">Sieger ASRS Automated Storage</h4>
                    <p className="text-gray-600 mb-2">
                      System will automatically assign closest available location and communicate with BMS for container door operations
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <span className="text-gray-600">Container Capacity:</span>
                        <div className="text-gray-900">136 units (68x20ft + 68x40ft)</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Current Utilization:</span>
                        <div className="text-gray-900">82%</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Available Slots:</span>
                        <div className="text-green-600">24 slots</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {asrsMode === "nova" && (
              <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded">
                <div className="flex items-start gap-3">
                  <Box className="w-5 h-5 text-purple-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">Nova Tote-Based Fulfillment System</h4>
                    <p className="text-gray-600 mb-2">
                      2-Lift system with automated tote tracking and placement
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <span className="text-gray-600">Lift System:</span>
                        <div className="text-gray-900">2 Lifts Active</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Tote Capacity:</span>
                        <div className="text-gray-900">850 totes</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Available Totes:</span>
                        <div className="text-green-600">234 free</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {asrsMode === "manual" && (
              <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <h4 className="text-gray-900 mb-1">Manual Put-Away Process</h4>
                    <p className="text-gray-600">
                      Warehouse staff will use Toyota VNA equipment and scan barcodes to confirm placement
                    </p>
                  </div>
                </div>
              </div>
            )}

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job ID</TableHead>
                  <TableHead>LPN / Pallet ID</TableHead>
                  <TableHead>Item Description</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Assigned Location</TableHead>
                  <TableHead>Container/Bay</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>JOB-2025-0234</TableCell>
                  <TableCell>LPN-2025-089-001</TableCell>
                  <TableCell>Frozen Meat Products</TableCell>
                  <TableCell>498 kg</TableCell>
                  <TableCell>
                    {asrsMode === "manual" ? (
                      <Input className="w-32" placeholder="e.g., A1-R01-S03" />
                    ) : (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span className="text-gray-900">
                          {asrsMode === "sieger" ? "CONT-20-A-034" : "TOTE-L1-234"}
                        </span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {asrsMode === "sieger" ? "20ft Container #34" : 
                     asrsMode === "nova" ? "Lift 1 - Bay A" : "Bay A-1"}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>JOB-2025-0234</TableCell>
                  <TableCell>LPN-2025-089-002</TableCell>
                  <TableCell>Dairy Products</TableCell>
                  <TableCell>300 boxes</TableCell>
                  <TableCell>
                    {asrsMode === "manual" ? (
                      <Input className="w-32" placeholder="e.g., A1-R02-S01" />
                    ) : (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span className="text-gray-900">
                          {asrsMode === "sieger" ? "CONT-20-A-035" : "TOTE-L1-235"}
                        </span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {asrsMode === "sieger" ? "20ft Container #35" : 
                     asrsMode === "nova" ? "Lift 1 - Bay B" : "Bay A-2"}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* ASRS Integration Tab */}
        <TabsContent value="asrs" className="mt-6">
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">
                {asrsMode === "sieger" ? "Sieger WMS Integration" :
                 asrsMode === "nova" ? "Nova Tracking Integration" :
                 "Manual Warehouse Operations"}
              </h3>

              {(asrsMode === "sieger" || asrsMode === "nova") && (
                <>
                  <div className="grid grid-cols-3 gap-6 mb-6">
                    <div>
                      <Label>Communication Method</Label>
                      <Input value="Real-time API" disabled />
                    </div>
                    <div>
                      <Label>System Status</Label>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-green-600">Online & Synced</span>
                      </div>
                    </div>
                    <div>
                      <Label>Last Sync</Label>
                      <Input value="2 seconds ago" disabled />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded">
                      <h4 className="text-gray-900 mb-3">Data Transmitted to {asrsMode === "sieger" ? "Sieger" : "Nova"} WMS</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Badge variant="outline">Job ID</Badge>
                          <div className="text-gray-900 mt-1">JOB-2025-0234</div>
                        </div>
                        <div>
                          <Badge variant="outline">LPN / Pallet IDs</Badge>
                          <div className="text-gray-900 mt-1">LPN-2025-089-001, LPN-2025-089-002</div>
                        </div>
                        <div>
                          <Badge variant="outline">Location IDs</Badge>
                          <div className="text-gray-900 mt-1">
                            {asrsMode === "sieger" ? "CONT-20-A-034, CONT-20-A-035" : "TOTE-L1-234, TOTE-L1-235"}
                          </div>
                        </div>
                        <div>
                          <Badge variant="outline">Put-Away Priority</Badge>
                          <div className="text-gray-900 mt-1">Normal</div>
                        </div>
                      </div>
                    </div>

                    {asrsMode === "sieger" && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                        <h4 className="text-gray-900 mb-3">Sieger ASRS Workflow</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">1</div>
                            <div>
                              <div className="text-gray-900">Warehouse staff scan Job ID and Pallet ID</div>
                              <div className="text-gray-600">Using handheld device or tablet connected to Sieger</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">2</div>
                            <div>
                              <div className="text-gray-900">Sieger communicates with BMS for container door opening</div>
                              <div className="text-gray-600">BMS sends confirmation that door is open and ready</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">3</div>
                            <div>
                              <div className="text-gray-900">ASRS device transports pallet to assigned container location</div>
                              <div className="text-gray-600">Automated routing to closest available location from list</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">4</div>
                            <div>
                              <div className="text-gray-900">Critical check: Container closure tightness verification</div>
                              <div className="text-gray-600">ASRS verifies no leakage and proper sealing</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">5</div>
                            <div>
                              <div className="text-gray-900">Completion notification sent to Aeroneut WMS</div>
                              <div className="text-gray-600">Includes Job ID, LPN ID, Location ID, Placed Date/Time</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">6</div>
                            <div>
                              <div className="text-gray-900">ASRS device returns to dock after all locations completed</div>
                              <div className="text-gray-600">Ready for next put-away task</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {asrsMode === "nova" && (
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                        <h4 className="text-gray-900 mb-3">Nova Tote System Workflow</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">1</div>
                            <div>
                              <div className="text-gray-900">Items placed in designated totes</div>
                              <div className="text-gray-600">Tote barcode scanned and linked to items</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">2</div>
                            <div>
                              <div className="text-gray-900">Lift system receives tote placement instructions</div>
                              <div className="text-gray-600">2-lift system optimally routes totes to storage locations</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">3</div>
                            <div>
                              <div className="text-gray-900">Automated placement and confirmation</div>
                              <div className="text-gray-600">Real-time location update back to Aeroneut WMS</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {asrsMode === "manual" && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                  <h4 className="text-gray-900 mb-3">Manual Put-Away with Barcode Scanning</h4>
                  <p className="text-gray-600 mb-4">
                    Toyota VNA BT system requires manual scanning and location confirmation by warehouse staff
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">1</div>
                      <div>
                        <div className="text-gray-900">Scan LPN barcode using handheld scanner</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">2</div>
                      <div>
                        <div className="text-gray-900">Navigate to designated location using Toyota VNA</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">3</div>
                      <div>
                        <div className="text-gray-900">Scan location barcode to confirm placement</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">4</div>
                      <div>
                        <div className="text-gray-900">System updates inventory location in real-time</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">BMS (Building Management System) Integration</h3>
              <p className="text-gray-600 mb-4">
                Sieger software communicates with BMS for automated container door control
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-gray-50 rounded">
                  <h4 className="text-gray-900 mb-3">Door Control Sequence</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <DoorOpen className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-700">1. Sieger sends open command to BMS</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Radio className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-700">2. BMS confirms door status (open)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-700">3. ASRS device places item in container</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">4. Completion signal sent to Sieger</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DoorOpen className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-700">5. Sieger sends close command to BMS</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded">
                  <h4 className="text-gray-900 mb-3">Safety Checks</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Container Tightness:</span>
                      <Badge variant="default">Verified</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Leakage Detection:</span>
                      <Badge variant="default">Pass</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Door Seal Status:</span>
                      <Badge variant="default">Secure</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Temperature Verify:</span>
                      <Badge variant="default">-15°C OK</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Real-Time Tracking Tab */}
        <TabsContent value="tracking" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Real-Time Put-Away Status</h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="text-gray-900">LPN-2025-089-001</div>
                      <div className="text-gray-600">Frozen Meat Products</div>
                    </div>
                  </div>
                  <Badge variant="default">Completed</Badge>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <span className="text-gray-600">Location:</span>
                    <div className="text-gray-900">CONT-20-A-034</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Placed:</span>
                    <div className="text-gray-900">2025-11-26 11:23 AM</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Operator:</span>
                    <div className="text-gray-900">ASRS-01</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <div className="text-gray-900">4 mins</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-600 rounded-full animate-pulse" />
                    <div>
                      <div className="text-gray-900">LPN-2025-089-002</div>
                      <div className="text-gray-600">Dairy Products</div>
                    </div>
                  </div>
                  <Badge variant="secondary">In Transit</Badge>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <span className="text-gray-600">Target Location:</span>
                    <div className="text-gray-900">CONT-20-A-035</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Started:</span>
                    <div className="text-gray-900">2025-11-26 11:25 AM</div>
                  </div>
                  <div>
                    <span className="text-gray-600">ASRS Device:</span>
                    <div className="text-gray-900">ASRS-01</div>
                  </div>
                  <div>
                    <span className="text-gray-600">ETA:</span>
                    <div className="text-gray-900">2 mins</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded">
              <h4 className="text-gray-900 mb-3">Inventory Update Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Stock Count Updated:</span>
                  <Badge variant="default">1 of 2 items</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Location Mapping:</span>
                  <Badge variant="default">1 of 2 items</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">GRN Ready:</span>
                  <Badge variant="outline">Pending completion</Badge>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
