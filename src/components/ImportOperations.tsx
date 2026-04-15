import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { 
  Ship, 
  Plane, 
  Truck,
  Package,
  Eye,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Globe,
  Clock,
  DollarSign
} from "lucide-react";

export function ImportOperations() {
  const [activeTab, setActiveTab] = useState("arrival");
  const [selectedShipment, setSelectedShipment] = useState<any>(null);
  const [showShipmentDetails, setShowShipmentDetails] = useState(false);

  // Sample data
  const incomingShipments = [
    {
      id: "IMP-M-201",
      jobType: "Mother",
      motherJobId: null,
      customer: "Qatar Manufacturing Co.",
      origin: "Shanghai, China",
      mode: "Sea Freight - FCL",
      vessel: "COSCO SHIPPING",
      eta: "2025-11-22",
      status: "In Transit",
      bl: "SHA2025001",
      containers: ["TCLU1234567", "MSCU9876543"],
      cargoValue: 125000,
      childJobs: [
        { id: "IMP-C-201-1", service: "Customs Clearance", dept: "CCD", status: "Pending", cost: 3500 },
        { id: "IMP-C-201-2", service: "Transport to Warehouse", dept: "Aero Trans (HDV)", status: "Pending", cost: 4500 },
        { id: "IMP-C-201-3", service: "Warehouse Receiving", dept: "Warehouse", status: "Pending", cost: 2000 }
      ]
    },
    {
      id: "IMP-M-202",
      jobType: "Mother",
      motherJobId: null,
      customer: "Doha Medical Supplies",
      origin: "Frankfurt, Germany",
      mode: "Air Freight - Direct",
      flight: "QR068",
      eta: "2025-11-20",
      status: "Arrived",
      awb: "157-12345678",
      packages: 45,
      weight: "850 kg",
      cargoValue: 45000,
      childJobs: [
        { id: "IMP-C-202-1", service: "Customs Clearance", dept: "CCD", status: "In Progress", cost: 2200 },
        { id: "IMP-C-202-2", service: "Transport to Customer", dept: "Warehouse (LMV)", status: "Pending", cost: 1500 }
      ]
    },
    {
      id: "IMP-M-203",
      jobType: "Mother",
      motherJobId: null,
      customer: "Al Wakrah Trading",
      origin: "Jebel Ali, UAE",
      mode: "Land Freight",
      truck: "LD-4521",
      eta: "2025-11-19",
      status: "Customs Clearance",
      tcn: "JA-DOH-2025-1156",
      packages: 120,
      weight: "3200 kg",
      cargoValue: 28000,
      childJobs: [
        { id: "IMP-C-203-1", service: "Customs Clearance", dept: "CCD", status: "In Progress", cost: 1800 }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Transit":
        return "bg-blue-100 text-blue-800";
      case "Arrived":
        return "bg-green-100 text-green-800";
      case "Customs Clearance":
        return "bg-yellow-100 text-yellow-800";
      case "Released":
        return "bg-purple-100 text-purple-800";
      case "Delivered":
        return "bg-emerald-100 text-emerald-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getModeIcon = (mode: string) => {
    if (mode.includes("Sea")) return <Ship className="w-5 h-5 text-blue-600" />;
    if (mode.includes("Air")) return <Plane className="w-5 h-5 text-sky-600" />;
    if (mode.includes("Land")) return <Truck className="w-5 h-5 text-amber-600" />;
    return <Package className="w-5 h-5 text-gray-600" />;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Import Operations Management</h2>
          <p className="text-gray-600">Complete import workflow from arrival to delivery</p>
        </div>
        <Badge className="bg-blue-100 text-blue-800">
          Mother/Child Job Model
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="arrival">Arrival Notice</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
          <TabsTrigger value="clearance">Customs</TabsTrigger>
          <TabsTrigger value="delivery">Delivery</TabsTrigger>
          <TabsTrigger value="personal">Personal Effects</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        {/* Arrival Notice Tab */}
        <TabsContent value="arrival" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Incoming Shipments</CardTitle>
              <CardDescription>Monitor and manage arriving cargo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {incomingShipments.map((shipment) => (
                <Card key={shipment.id} className="border-2">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3">
                        {getModeIcon(shipment.mode)}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-gray-900">{shipment.id}</span>
                            <Badge variant="outline">Mother Job</Badge>
                            <Badge className={getStatusColor(shipment.status)}>
                              {shipment.status}
                            </Badge>
                          </div>
                          <p className="text-gray-600">{shipment.customer}</p>
                          <p className="text-gray-500">{shipment.mode}</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedShipment(shipment);
                          setShowShipmentDetails(true);
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Details
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-3 bg-gray-50 rounded">
                      <div>
                        <p className="text-gray-500">Origin</p>
                        <p className="text-gray-900">{shipment.origin}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">ETA</p>
                        <p className="text-gray-900">{shipment.eta}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Cargo Value</p>
                        <p className="text-gray-900">QAR {shipment.cargoValue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Child Jobs</p>
                        <p className="text-gray-900">{shipment.childJobs.length} Delegated</p>
                      </div>
                    </div>

                    {/* Child Jobs Section */}
                    <div className="space-y-2">
                      <p className="text-gray-700">Delegated Child Jobs:</p>
                      {shipment.childJobs.map((child) => (
                        <div key={child.id} className="flex items-center justify-between p-2 bg-white border rounded">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-gray-600">{child.id}</span>
                              <Badge variant="outline" className={
                                child.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                                child.status === "Completed" ? "bg-green-100 text-green-800" :
                                "bg-gray-100 text-gray-800"
                              }>
                                {child.status}
                              </Badge>
                            </div>
                            <p className="text-gray-900">{child.service}</p>
                            <p className="text-gray-500">{child.dept}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-600">QAR {child.cost.toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          {/* Import Process Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Import Process Flow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-blue-800">
              <p>• <strong>Arrival Notice:</strong> Receive notification from carrier/agent</p>
              <p>• <strong>Document Collection:</strong> Obtain B/L, AWB, or TCN from shipper</p>
              <p>• <strong>Delegation:</strong> Create child jobs for Customs, Transport, Warehouse</p>
              <p>• <strong>Customs Clearance:</strong> CCD handles import documentation and duty payment</p>
              <p>• <strong>Cargo Release:</strong> Obtain release order from carrier</p>
              <p>• <strong>Final Delivery:</strong> Transport to customer or warehouse</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documentation Tab */}
        <TabsContent value="documentation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Documentation Management</CardTitle>
              <CardDescription>Handle all import documents by mode</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="sea">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="sea">Sea Freight</TabsTrigger>
                  <TabsTrigger value="air">Air Freight</TabsTrigger>
                  <TabsTrigger value="land">Land Freight</TabsTrigger>
                </TabsList>

                <TabsContent value="sea" className="space-y-4 mt-4">
                  <Alert className="border-blue-200 bg-blue-50">
                    <Ship className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Sea Freight Import:</strong> Original B/L required for cargo release
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Required Documents</Label>
                      <div className="space-y-2">
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Original Bill of Lading (B/L)</p>
                            <p className="text-gray-500">From shipper/bank</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Commercial Invoice</p>
                            <p className="text-gray-500">Supplier invoice</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Packing List</p>
                            <p className="text-gray-500">Detailed cargo description</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Certificate of Origin</p>
                            <p className="text-gray-500">If required for customs</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Process:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600 mt-2">
                        <li>Receive arrival notice from shipping line</li>
                        <li>Collect original B/L from consignee/bank</li>
                        <li>Submit documents to customs (delegate to CCD)</li>
                        <li>Pay duties and obtain release order</li>
                        <li>Present B/L and release order to shipping line</li>
                        <li>Arrange container pickup/delivery</li>
                      </ol>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="air" className="space-y-4 mt-4">
                  <Alert className="border-sky-200 bg-sky-50">
                    <Plane className="h-4 w-4 text-sky-600" />
                    <AlertDescription className="text-sky-800">
                      <strong>Air Freight Import:</strong> AWB copy sufficient for clearance
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Required Documents</Label>
                      <div className="space-y-2">
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Air Waybill (AWB)</p>
                            <p className="text-gray-500">Copy from airline/agent</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Commercial Invoice</p>
                            <p className="text-gray-500">Supplier invoice</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Packing List</p>
                            <p className="text-gray-500">Detailed cargo description</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Process:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600 mt-2">
                        <li>Receive arrival notification from airline</li>
                        <li>Obtain AWB copy from shipper/agent</li>
                        <li>Coordinate with CCD for customs clearance</li>
                        <li>Pay duties and obtain release order</li>
                        <li>Arrange cargo pickup from airport</li>
                        <li>Deliver to final destination</li>
                      </ol>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="land" className="space-y-4 mt-4">
                  <Alert className="border-amber-200 bg-amber-50">
                    <Truck className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      <strong>Land Freight Import:</strong> Cross-border clearance at entry point
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Required Documents</Label>
                      <div className="space-y-2">
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Truck Consignment Note (TCN)</p>
                            <p className="text-gray-500">From transporter</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Commercial Invoice</p>
                            <p className="text-gray-500">Supplier invoice</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">Packing List</p>
                            <p className="text-gray-500">Cargo manifest</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                        <div className="p-3 bg-white border rounded flex justify-between items-center">
                          <div>
                            <p className="text-gray-900">GCC Certificate (if applicable)</p>
                            <p className="text-gray-500">For GCC origin goods</p>
                          </div>
                          <Button size="sm" variant="outline">Upload</Button>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Process:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600 mt-2">
                        <li>Receive notification of truck arrival</li>
                        <li>Coordinate customs clearance at border</li>
                        <li>Present documents to customs (via CCD)</li>
                        <li>Pay duties (if applicable)</li>
                        <li>Obtain release and proceed to destination</li>
                      </ol>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customs Clearance Tab */}
        <TabsContent value="clearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Customs Clearance</CardTitle>
              <CardDescription>CCD child job delegation and tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 border-purple-200 bg-purple-50">
                <Globe className="h-4 w-4 text-purple-600" />
                <AlertDescription className="text-purple-800">
                  <strong>Job Delegation:</strong> Import customs clearance creates child job in CCD module
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="motherJob">Mother Job Reference</Label>
                  <Select>
                    <SelectTrigger id="motherJob">
                      <SelectValue placeholder="Select import job" />
                    </SelectTrigger>
                    <SelectContent>
                      {incomingShipments.map((ship) => (
                        <SelectItem key={ship.id} value={ship.id}>
                          {ship.id} - {ship.customer}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="clearanceType">Clearance Type</Label>
                  <Select>
                    <SelectTrigger id="clearanceType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Import</SelectItem>
                      <SelectItem value="temporary">Temporary Import</SelectItem>
                      <SelectItem value="re-import">Re-Import</SelectItem>
                      <SelectItem value="personal">Personal Effects</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hsCode">HS Code Classification</Label>
                  <Input id="hsCode" placeholder="Enter HS code" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customsValue">Customs Value (QAR)</Label>
                    <Input id="customsValue" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="estimatedDuty">Est. Duty (QAR)</Label>
                    <Input id="estimatedDuty" type="number" placeholder="Auto-calculated" readOnly />
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded border border-blue-200">
                  <p className="text-blue-900 mb-2"><strong>Delegation Process:</strong></p>
                  <ol className="list-decimal list-inside space-y-1 text-blue-800">
                    <li>Mother job pushes clearance request to CCD</li>
                    <li>CCD receives task in their queue</li>
                    <li>CCD accepts and creates unique Child Job ID</li>
                    <li>Child job linked back to Mother job</li>
                    <li>Upon completion, CCD bills back to Mother job</li>
                  </ol>
                </div>

                <Button className="w-full">
                  <Globe className="w-4 h-4 mr-2" />
                  Delegate to CCD (Create Child Job)
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Delivery Tab */}
        <TabsContent value="delivery" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery & Transport Coordination</CardTitle>
              <CardDescription>Final mile delivery management</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="internal">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="internal">Internal Transport</TabsTrigger>
                  <TabsTrigger value="customer">Customer Own</TabsTrigger>
                  <TabsTrigger value="third">Third Party</TabsTrigger>
                </TabsList>

                <TabsContent value="internal" className="space-y-4 mt-4">
                  <Alert className="border-green-200 bg-green-50">
                    <Truck className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Internal transport creates child job in HDV (AeroTrans) or LMV (Warehouse) unit
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="transportUnit">Select Transport Unit</Label>
                      <Select>
                        <SelectTrigger id="transportUnit">
                          <SelectValue placeholder="Choose unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hdv">HDV - Aero Trans (Heavy Duty)</SelectItem>
                          <SelectItem value="lmv">LMV - Warehouse Unit (Light Motor)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cargoType">Cargo Type</Label>
                      <Select>
                        <SelectTrigger id="cargoType">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fcl">FCL Container</SelectItem>
                          <SelectItem value="lcl">LCL Cargo</SelectItem>
                          <SelectItem value="breakbulk">Break Bulk</SelectItem>
                          <SelectItem value="palletized">Palletized Cargo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="pickupLoc">Pickup Location</Label>
                        <Select>
                          <SelectTrigger id="pickupLoc">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="doha-port">Doha Port</SelectItem>
                            <SelectItem value="hia">Hamad Int'l Airport</SelectItem>
                            <SelectItem value="warehouse">Company Warehouse</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="deliveryLoc">Delivery Location</Label>
                        <Input id="deliveryLoc" placeholder="Enter address" />
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Transport Unit Architecture:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-gray-600 mt-2">
                        <li>HDV: Independent business unit with own accounting</li>
                        <li>LMV: Sub-unit under Warehouse (scalable to independent)</li>
                        <li>System designed for future LMV decoupling without overhaul</li>
                      </ul>
                    </div>

                    <Button className="w-full">
                      <Truck className="w-4 h-4 mr-2" />
                      Delegate to Transport (Create Child Job)
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="customer" className="space-y-4 mt-4">
                  <Alert className="border-blue-200 bg-blue-50">
                    <AlertDescription className="text-blue-800">
                      Customer arranging own transport - bypass internal delegation
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="customerContact">Customer Contact</Label>
                      <Input id="customerContact" placeholder="Name & phone" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="releaseAuth">Release Authorization</Label>
                      <Input id="releaseAuth" placeholder="Authorization letter ref" />
                    </div>

                    <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                      <p className="text-yellow-900">
                        <strong>Note:</strong> Customer assumes full responsibility for cargo after release
                      </p>
                    </div>

                    <Button className="w-full" variant="outline">
                      Mark as Customer Own Transport
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="third" className="space-y-4 mt-4">
                  <Alert className="border-purple-200 bg-purple-50">
                    <AlertDescription className="text-purple-800">
                      Third-party transporter - coordinate with external vendor
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="thirdParty">Select Transporter</Label>
                      <Select>
                        <SelectTrigger id="thirdParty">
                          <SelectValue placeholder="From registered agents" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tp1">Qatar Express Transport</SelectItem>
                          <SelectItem value="tp2">Gulf Logistics Services</SelectItem>
                          <SelectItem value="tp3">Al Maha Transport Co.</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="transportCost">Transport Cost (QAR)</Label>
                      <Input id="transportCost" type="number" placeholder="0" />
                    </div>

                    <Button className="w-full" variant="outline">
                      Assign to Third Party
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Effects Tab */}
        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Effects & Household Goods Import</CardTitle>
              <CardDescription>Aero Mobility specialized service</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 border-indigo-200 bg-indigo-50">
                <Package className="h-4 w-4 text-indigo-600" />
                <AlertDescription className="text-indigo-800">
                  <strong>Aero Mobility:</strong> Personal effects jobs default to Aero Mobility as Mother job
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="relocationType">Relocation Type</Label>
                  <Select>
                    <SelectTrigger id="relocationType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="door-to-door">Door to Door Full Service</SelectItem>
                      <SelectItem value="port-to-door">Port to Door</SelectItem>
                      <SelectItem value="unpack">Unpacking Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <h4 className="text-gray-900">Additional Relocation Services</h4>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Housing Arrangement Assistance</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>School Admission Guidance</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Rental Car Booking</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Orientation Services</span>
                    </Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="agentNetwork">Origin Agent (Partner Network)</Label>
                  <Select>
                    <SelectTrigger id="agentNetwork">
                      <SelectValue placeholder="Select origin agent" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="uk">UK Partner - Crown Relocations</SelectItem>
                      <SelectItem value="usa">USA Partner - Allied Van Lines</SelectItem>
                      <SelectItem value="aus">Australia Partner - Grace Removals</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="volume">Volume (CBM)</Label>
                    <Input id="volume" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pieces">Number of Pieces</Label>
                    <Input id="pieces" type="number" placeholder="0" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deliveryDate">Preferred Delivery Date</Label>
                  <Input id="deliveryDate" type="date" />
                </div>

                <Button className="w-full">
                  <Package className="w-4 h-4 mr-2" />
                  Create Personal Effects Import Job
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Job Billing Workflow</CardTitle>
              <CardDescription>Mother/Child billing consolidation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert className="border-green-200 bg-green-50">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Billing Flow:</strong> Child jobs bill to Mother → Mother bills to Customer
                  </AlertDescription>
                </Alert>

                <div className="p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
                  <h4 className="text-blue-900 mb-3">IMP-M-201 - Master Cost Center</h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Customs Clearance</p>
                        <p className="text-gray-500">CCD (Child Job)</p>
                      </div>
                      <div className="text-right">
                        <p className="text-blue-600">Pending</p>
                        <p className="text-gray-900">QAR 3,500</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Transport to Warehouse</p>
                        <p className="text-gray-500">Aero Trans - HDV (Child Job)</p>
                      </div>
                      <div className="text-right">
                        <p className="text-blue-600">Pending</p>
                        <p className="text-gray-900">QAR 4,500</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Warehouse Receiving</p>
                        <p className="text-gray-500">Warehouse (Child Job)</p>
                      </div>
                      <div className="text-right">
                        <p className="text-blue-600">Pending</p>
                        <p className="text-gray-900">QAR 2,000</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-100 border border-blue-300 rounded">
                    <div className="grid grid-cols-2 gap-4 mb-2">
                      <div>
                        <p className="text-blue-700">Total Child Job Costs</p>
                        <p className="text-blue-900">QAR 10,000</p>
                      </div>
                      <div>
                        <p className="text-blue-700">Mother Job Direct Costs</p>
                        <p className="text-blue-900">QAR 2,500</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-blue-300">
                      <div className="flex justify-between items-center">
                        <span className="text-blue-900">Total Cost Base</span>
                        <span className="text-blue-900">QAR 12,500</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-blue-900">Customer Invoice (with margin)</span>
                        <span className="text-blue-900">QAR 15,625</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <h4 className="text-gray-900 mb-2">Billing Process Rules</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Each child job bills using internal tariff (buying rate)</li>
                    <li>• Mother job consolidates all child bills + own costs</li>
                    <li>• Final customer invoice uses external tariff (selling rate)</li>
                    <li>• Mother job cannot close until all child jobs billed</li>
                    <li>• Minimum 2-3% profit margin required for viability</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Shipment Details Dialog */}
      {selectedShipment && showShipmentDetails && (
        <Dialog open={true} onOpenChange={() => {
          setShowShipmentDetails(false);
          setSelectedShipment(null);
        }}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Import Shipment Details - {selectedShipment.id}</DialogTitle>
              <DialogDescription>
                {selectedShipment.customer} | {selectedShipment.mode}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded">
                <div>
                  <p className="text-gray-500">Job Type</p>
                  <Badge variant="outline">{selectedShipment.jobType} Job</Badge>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <Badge className={getStatusColor(selectedShipment.status)}>
                    {selectedShipment.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-gray-500">Origin</p>
                  <p className="text-gray-900">{selectedShipment.origin}</p>
                </div>
                <div>
                  <p className="text-gray-500">ETA</p>
                  <p className="text-gray-900">{selectedShipment.eta}</p>
                </div>
                <div>
                  <p className="text-gray-500">Cargo Value</p>
                  <p className="text-gray-900">QAR {selectedShipment.cargoValue.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Transport Document</p>
                  <p className="text-gray-900">
                    {selectedShipment.bl || selectedShipment.awb || selectedShipment.tcn}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-gray-900 mb-2">Child Jobs Status</h4>
                <div className="space-y-2">
                  {selectedShipment.childJobs.map((child: any) => (
                    <div key={child.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-gray-900">{child.id}</p>
                          <p className="text-gray-600">{child.service}</p>
                        </div>
                        <Badge variant="outline" className={
                          child.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                          child.status === "Completed" ? "bg-green-100 text-green-800" :
                          "bg-gray-100 text-gray-800"
                        }>
                          {child.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Department</p>
                          <p className="text-gray-900">{child.dept}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Cost</p>
                          <p className="text-gray-900">QAR {child.cost.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={() => alert("Opening delegation form")}>
                  Delegate New Task
                </Button>
                <Button variant="outline" onClick={() => {
                  setShowShipmentDetails(false);
                  setSelectedShipment(null);
                }}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
