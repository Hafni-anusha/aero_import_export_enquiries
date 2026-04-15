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
import { 
  Package, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  Camera,
  Tags,
  Thermometer,
  GitBranch
} from "lucide-react";

export function PackingOperations() {
  const [activeTab, setActiveTab] = useState("commercial");
  const [submitted, setSubmitted] = useState(false);

  const packingJobs = [
    {
      id: "PACK-C-301",
      motherJob: "EXP-M-105",
      jobType: "Child",
      itemType: "Commercial Goods",
      customer: "Qatar Manufacturing Co.",
      location: "Warehouse",
      status: "In Progress",
      volume: 12,
      weight: 5000,
      woodTreatment: true
    },
    {
      id: "PACK-C-302",
      motherJob: "AERO-M-201",
      jobType: "Child",
      itemType: "Personal Effects",
      customer: "Smith Family Relocation",
      location: "Customer Residence",
      status: "Scheduled",
      volume: 45,
      pieces: 120,
      scheduledDate: "2025-11-21"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Packing Operations Module</h2>
          <p className="text-gray-600">Commercial goods and personal effects packing management</p>
        </div>
        <Badge className="bg-purple-100 text-purple-800">
          Child Job Creation
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="commercial">Commercial Goods</TabsTrigger>
          <TabsTrigger value="personal">Personal Effects</TabsTrigger>
          <TabsTrigger value="active">Active Jobs</TabsTrigger>
          <TabsTrigger value="handoff">Warehouse Handoff</TabsTrigger>
        </TabsList>

        {/* Commercial Goods Tab */}
        <TabsContent value="commercial" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Commercial Goods Packing</CardTitle>
              <CardDescription>
                Packing at customer location or warehouse - Wood treatment compliance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitted && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Packing job created successfully! Child job linked to mother job.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <Alert className="border-blue-200 bg-blue-50">
                  <GitBranch className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-800">
                    <strong>Child Job:</strong> This packing job will be linked to its mother job
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <Label htmlFor="motherJobRef">Mother Job Reference</Label>
                  <Select>
                    <SelectTrigger id="motherJobRef">
                      <SelectValue placeholder="Select mother job" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exp1">EXP-M-105 - Qatar Manufacturing Co.</SelectItem>
                      <SelectItem value="exp2">EXP-M-106 - Doha Trading LLC</SelectItem>
                      <SelectItem value="sale1">SALE-M-201 - Al Khor Industries</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="packLocation">Packing Location</Label>
                  <Select>
                    <SelectTrigger id="packLocation">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="warehouse">Company Warehouse</SelectItem>
                      <SelectItem value="customer">Customer's Location</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Wood Packaging Used?</Label>
                  <div className="flex gap-4">
                    <Label className="flex items-center gap-2">
                      <input type="radio" name="woodUsed" value="yes" />
                      <span>Yes - Treatment Required</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="radio" name="woodUsed" value="no" />
                      <span>No</span>
                    </Label>
                  </div>
                </div>

                <Alert className="border-amber-200 bg-amber-50">
                  <Thermometer className="h-4 w-4 text-amber-600" />
                  <AlertDescription className="text-amber-800">
                    <strong>Wood Treatment:</strong> Raw wood requires heat treatment. Processed wood (plywood) exempt.
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <Label htmlFor="woodType">Wood Type</Label>
                  <Select>
                    <SelectTrigger id="woodType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="raw">Raw Wood (Treatment Required)</SelectItem>
                      <SelectItem value="processed">Processed Wood/Plywood (Exempt)</SelectItem>
                      <SelectItem value="none">No Wood Packaging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="packMaterial">Packing Material Selection</Label>
                  <Select>
                    <SelectTrigger id="packMaterial">
                      <SelectValue placeholder="Select materials from inventory" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardboard">Cardboard Boxes (New)</SelectItem>
                      <SelectItem value="wooden">Wooden Crates (New)</SelectItem>
                      <SelectItem value="plastic">Plastic Wrapping</SelectItem>
                      <SelectItem value="bubble">Bubble Wrap</SelectItem>
                      <SelectItem value="recycled">Recycled Materials</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="volume">Volume (CBM)</Label>
                    <Input id="volume" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (KG)</Label>
                    <Input id="weight" type="number" placeholder="0" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialReq">Special Requirements</Label>
                  <Textarea 
                    id="specialReq" 
                    rows={3}
                    placeholder="Fragile items, special handling, etc."
                  />
                </div>

                <Button type="submit" className="w-full">
                  <Package className="w-4 h-4 mr-2" />
                  Create Commercial Packing Job
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Process Steps Info */}
          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-900">Commercial Packing Process</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-green-800">
              <p>• <strong>Step 1:</strong> Select packing materials from inventory</p>
              <p>• <strong>Step 2:</strong> Receiving & Inspection at packing location</p>
              <p>• <strong>Step 3:</strong> Label all items and packages</p>
              <p>• <strong>Step 4:</strong> Handoff to Warehouse module (triggers their receiving workflow)</p>
              <p>• <strong>Wood Treatment:</strong> If raw wood used, certificate required before export</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Effects Tab */}
        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Effects / Household Goods</CardTitle>
              <CardDescription>
                On-site packing with itemized labeling and detailed inventory
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Alert className="border-purple-200 bg-purple-50">
                  <Package className="h-4 w-4 text-purple-600" />
                  <AlertDescription className="text-purple-800">
                    <strong>Default to Aero Mobility:</strong> Personal effects jobs default to Aero Mobility as mother job
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <Label htmlFor="motherJobPE">Mother Job Reference</Label>
                  <Select>
                    <SelectTrigger id="motherJobPE">
                      <SelectValue placeholder="Select mother job" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aero1">AERO-M-201 - Smith Family Relocation</SelectItem>
                      <SelectItem value="aero2">AERO-M-202 - Johnson Household Move</SelectItem>
                      <SelectItem value="aero3">AERO-M-203 - Williams International Transfer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customerAddress">Customer Address</Label>
                  <Textarea 
                    id="customerAddress" 
                    rows={2}
                    placeholder="Enter customer's residence address"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="packDate">Packing Date</Label>
                    <Input id="packDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="packTime">Packing Time</Label>
                    <Input id="packTime" type="time" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamSize">Team Size Required</Label>
                  <Select>
                    <SelectTrigger id="teamSize">
                      <SelectValue placeholder="Select team size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2 Persons (Small Move)</SelectItem>
                      <SelectItem value="4">4 Persons (Medium Move)</SelectItem>
                      <SelectItem value="6">6+ Persons (Large Move)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <h4 className="text-gray-900">On-Site Process Checklist</h4>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Pack items room by room</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Apply itemized labels to each package</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Create detailed packing list</span>
                    </Label>
                    <Label className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span>Customer sign-off on inventory</span>
                    </Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estPieces">Estimated Number of Pieces</Label>
                  <Input id="estPieces" type="number" placeholder="0" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estVolume">Estimated Volume (CBM)</Label>
                  <Input id="estVolume" type="number" placeholder="0" />
                </div>

                <Button type="submit" className="w-full">
                  <Package className="w-4 h-4 mr-2" />
                  Schedule Personal Effects Packing
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Personal Effects Process */}
          <Card className="bg-indigo-50 border-indigo-200">
            <CardHeader>
              <CardTitle className="text-indigo-900">Personal Effects Workflow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-indigo-800">
              <p>• <strong>Schedule:</strong> Confirm specific date and time with customer</p>
              <p>• <strong>On-Site Packing:</strong> Pack at customer's residence</p>
              <p>• <strong>Itemized Labeling:</strong> Each package labeled with room and contents</p>
              <p>• <strong>Detailed Inventory:</strong> Create comprehensive packing list on-site</p>
              <p>• <strong>Customer Approval:</strong> Customer reviews and signs inventory</p>
              <p>• <strong>Transport:</strong> Move to warehouse or directly to port/airport</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Active Jobs Tab */}
        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Packing Jobs</CardTitle>
              <CardDescription>Monitor ongoing packing operations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {packingJobs.map((job) => (
                <Card key={job.id} className="border-2">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-gray-900">{job.id}</span>
                          <Badge variant="outline">Child Job</Badge>
                          <Badge className={
                            job.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                            job.status === "Completed" ? "bg-green-100 text-green-800" :
                            "bg-yellow-100 text-yellow-800"
                          }>
                            {job.status}
                          </Badge>
                        </div>
                        <p className="text-gray-600">{job.customer}</p>
                        <p className="text-gray-500">Mother Job: {job.motherJob}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-3 bg-gray-50 rounded">
                      <div>
                        <p className="text-gray-500">Item Type</p>
                        <p className="text-gray-900">{job.itemType}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Location</p>
                        <p className="text-gray-900">{job.location}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Volume</p>
                        <p className="text-gray-900">{job.volume} CBM</p>
                      </div>
                      <div>
                        <p className="text-gray-500">
                          {job.itemType === "Commercial Goods" ? "Weight" : "Pieces"}
                        </p>
                        <p className="text-gray-900">
                          {job.itemType === "Commercial Goods" ? `${job.weight} kg` : job.pieces}
                        </p>
                      </div>
                    </div>

                    {job.woodTreatment && (
                      <Alert className="mt-3 border-amber-200 bg-amber-50">
                        <Thermometer className="h-4 w-4 text-amber-600" />
                        <AlertDescription className="text-amber-800">
                          Wood treatment required - Certificate pending
                        </AlertDescription>
                      </Alert>
                    )}

                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline">
                        <Camera className="w-4 h-4 mr-2" />
                        Inspection Photos
                      </Button>
                      <Button size="sm" variant="outline">
                        <Tags className="w-4 h-4 mr-2" />
                        Print Labels
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="w-4 h-4 mr-2" />
                        Packing List
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Warehouse Handoff Tab */}
        <TabsContent value="handoff" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Warehouse Handoff Process</CardTitle>
              <CardDescription>
                Transfer completed packing jobs to warehouse receiving
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  <strong>Handoff Trigger:</strong> Completed packing jobs automatically push to Warehouse receiving workflow
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="packJobComplete">Select Completed Packing Job</Label>
                  <Select>
                    <SelectTrigger id="packJobComplete">
                      <SelectValue placeholder="Choose job to handoff" />
                    </SelectTrigger>
                    <SelectContent>
                      {packingJobs.filter(j => j.status === "In Progress").map((job) => (
                        <SelectItem key={job.id} value={job.id}>
                          {job.id} - {job.customer}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-3 bg-gray-50 rounded border">
                  <p className="text-gray-700 mb-2"><strong>Handoff Sequence:</strong></p>
                  <ol className="list-decimal list-inside space-y-1 text-gray-600">
                    <li>Update packing job status to "Completed"</li>
                    <li>System pushes notification to Warehouse module</li>
                    <li>Warehouse initiates their "Receiving" workflow</li>
                    <li>Warehouse performs their own inspection</li>
                    <li>Cargo accepted into warehouse inventory</li>
                  </ol>
                </div>

                <div className="space-y-2">
                  <Label>Required Handoff Documents</Label>
                  <div className="space-y-2">
                    <div className="p-2 bg-white border rounded flex justify-between items-center">
                      <span>Packing List</span>
                      <Button size="sm" variant="outline">Generate</Button>
                    </div>
                    <div className="p-2 bg-white border rounded flex justify-between items-center">
                      <span>Inspection Photos (6-sided)</span>
                      <Button size="sm" variant="outline">Upload</Button>
                    </div>
                    <div className="p-2 bg-white border rounded flex justify-between items-center">
                      <span>Label Manifest</span>
                      <Button size="sm" variant="outline">Generate</Button>
                    </div>
                    <div className="p-2 bg-white border rounded flex justify-between items-center">
                      <span>Wood Treatment Certificate (if req)</span>
                      <Button size="sm" variant="outline">Upload</Button>
                    </div>
                  </div>
                </div>

                <Button className="w-full">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Complete Packing & Handoff to Warehouse
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
