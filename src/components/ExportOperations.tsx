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
  FileText, 
  DollarSign, 
  Send, 
  CheckCircle2, 
  Ship, 
  Plane, 
  Truck,
  Package,
  AlertTriangle,
  Eye,
  Clock,
  TrendingUp,
  FileCheck,
  Globe,
  Thermometer,
  Shield
} from "lucide-react";

export function ExportOperations() {
  const [activeTab, setActiveTab] = useState("enquiry");
  const [submitted, setSubmitted] = useState(false);
  const [selectedMode, setSelectedMode] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
  const [showEnquiryDetails, setShowEnquiryDetails] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [showQuoteDetails, setShowQuoteDetails] = useState(false);
  const [budgetaryQuote, setBudgetaryQuote] = useState(false);

  // Sample data
  const enquiries = [
    { 
      id: "ENQ-EXP-001", 
      customer: "Qatar Manufacturing Co.", 
      destination: "Singapore", 
      commodity: "Industrial Machinery",
      weight: "5000 kg",
      volume: "12 CBM",
      status: "Rate Requested",
      date: "2025-11-15",
      priority: "High",
      sources: ["AFL", "ICSS", "AFH"],
      ratesReceived: 2
    },
    { 
      id: "ENQ-EXP-002", 
      customer: "Doha Trading LLC", 
      destination: "Dubai", 
      commodity: "Electronics",
      weight: "800 kg",
      volume: "3 CBM",
      status: "Quoted",
      date: "2025-11-14",
      priority: "Medium",
      sources: ["AFL", "ICSS"],
      ratesReceived: 2
    },
    { 
      id: "ENQ-EXP-003", 
      customer: "Al Khor Industries", 
      destination: "Mumbai", 
      commodity: "Construction Materials",
      weight: "15000 kg",
      volume: "25 CBM",
      status: "Negotiation",
      date: "2025-11-13",
      priority: "High",
      sources: ["AFL", "ICSS", "AFH"],
      ratesReceived: 3
    }
  ];

  const quotes = [
    {
      id: "QT-EXP-001",
      enquiryId: "ENQ-EXP-001",
      customer: "Qatar Manufacturing Co.",
      type: "Budgetary",
      amount: 8500,
      validUntil: "2025-11-25",
      status: "Pending Revision",
      mode: "Sea Freight"
    },
    {
      id: "QT-EXP-002",
      enquiryId: "ENQ-EXP-002",
      customer: "Doha Trading LLC",
      type: "Finalized",
      amount: 2800,
      validUntil: "2025-11-30",
      status: "Sent",
      mode: "Air Freight"
    },
    {
      id: "QT-EXP-003",
      enquiryId: "ENQ-EXP-003",
      customer: "Al Khor Industries",
      type: "Finalized",
      amount: 12000,
      validUntil: "2025-11-28",
      status: "Negotiating",
      mode: "Sea Freight"
    }
  ];

  const workOrders = [
    {
      id: "WO-EXP-001",
      jobId: "JOB-M-104",
      customer: "Qatar Manufacturing Co.",
      revenue: 9200,
      estimatedCost: 8650,
      profit: 550,
      profitPercent: 6.0,
      status: "Active",
      owner: "Ahmed Al-Thani",
      mode: "Sea Freight - FCL"
    },
    {
      id: "WO-EXP-002",
      jobId: "JOB-M-105",
      customer: "Doha Trading LLC",
      revenue: 2800,
      estimatedCost: 2680,
      profit: 120,
      profitPercent: 4.3,
      status: "Active",
      owner: "Fatima Hassan",
      mode: "Air Freight - Direct"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Rate Requested":
        return "bg-yellow-100 text-yellow-800";
      case "Quoted":
        return "bg-blue-100 text-blue-800";
      case "Negotiation":
        return "bg-purple-100 text-purple-800";
      case "Confirmed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Export Operations Management</h2>
          <p className="text-gray-600">Complete export workflow from enquiry to shipment</p>
        </div>
        <Badge className="bg-green-100 text-green-800">
          Min File Revenue: QAR 250
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="enquiry">Enquiry & RQ</TabsTrigger>
          <TabsTrigger value="quotation">Quotation</TabsTrigger>
          <TabsTrigger value="workorder">Work Orders</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
          <TabsTrigger value="clearances">Clearances</TabsTrigger>
        </TabsList>

        {/* Enquiry & Rate Request Tab */}
        <TabsContent value="enquiry" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* New Enquiry Form */}
            <Card>
              <CardHeader>
                <CardTitle>Register Export Enquiry</CardTitle>
                <CardDescription>
                  Record enquiry and automatically send Rate Request (R.Q.) to minimum 3 sources
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted && (
                  <Alert className="mb-6 border-green-200 bg-green-50">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Enquiry registered successfully! Rate requests automatically sent to AFL, ICSS, and AFH.
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="customer">Customer Name</Label>
                    <Input id="customer" placeholder="Enter customer name" required />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="origin">Origin</Label>
                      <Input id="origin" placeholder="Doha, Qatar" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="destination">Destination</Label>
                      <Input id="destination" placeholder="Enter destination" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="commodity">Commodity Description</Label>
                    <Input id="commodity" placeholder="e.g., Industrial Machinery" required />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="weight">Weight (kg)</Label>
                      <Input id="weight" type="number" placeholder="0" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="volume">Volume (CBM)</Label>
                      <Input id="volume" type="number" placeholder="0" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredMode">Preferred Mode</Label>
                    <Select>
                      <SelectTrigger id="preferredMode">
                        <SelectValue placeholder="Select mode" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sea">Sea Freight</SelectItem>
                        <SelectItem value="air">Air Freight</SelectItem>
                        <SelectItem value="land">Land Freight</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select>
                      <SelectTrigger id="priority">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High - Urgent</SelectItem>
                        <SelectItem value="medium">Medium - Normal</SelectItem>
                        <SelectItem value="low">Low - Standard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sources">Rate Request Sources (Auto-send to)</Label>
                    <div className="flex gap-2">
                      <Badge>AFL</Badge>
                      <Badge>ICSS</Badge>
                      <Badge>AFH</Badge>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Register Enquiry & Send R.Q.
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Enquiry List */}
            <Card>
              <CardHeader>
                <CardTitle>Active Enquiries</CardTitle>
                <CardDescription>
                  Target Success Rate: 60% conversion to jobs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {enquiries.map((enq) => (
                  <div key={enq.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-900">{enq.id}</span>
                          <Badge className={getStatusColor(enq.status)}>
                            {enq.status}
                          </Badge>
                          {enq.priority === "High" && (
                            <Badge variant="destructive">High Priority</Badge>
                          )}
                        </div>
                        <p className="text-gray-600 mt-1">{enq.customer}</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedEnquiry(enq);
                          setShowEnquiryDetails(true);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-gray-600">
                      <p>To: {enq.destination}</p>
                      <p>{enq.weight} / {enq.volume}</p>
                      <p>Date: {enq.date}</p>
                      <p>Rates: {enq.ratesReceived}/{enq.sources.length}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Rate Comparison Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Rate Request (R.Q.) Process</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-blue-800">
              <p>• <strong>Automatic Distribution:</strong> System sends enquiry to AFL, ICSS, AFH automatically</p>
              <p>• <strong>Minimum Sources:</strong> Obtain buying rates from minimum of 3 sources</p>
              <p>• <strong>Rate Filing:</strong> System files incoming rates in "Rates" program for comparison</p>
              <p>• <strong>Best Selection:</strong> Compare and select best buying rate for estimation</p>
              <p>• <strong>Budgetary Option:</strong> Can provide immediate budgetary quote using rates from last 3 months</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quotation Tab */}
        <TabsContent value="quotation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quote Creation */}
            <Card>
              <CardHeader>
                <CardTitle>Create Quotation</CardTitle>
                <CardDescription>
                  Generate budgetary or finalized quote from estimate
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="selectEnquiry">Select Enquiry</Label>
                    <Select>
                      <SelectTrigger id="selectEnquiry">
                        <SelectValue placeholder="Choose from active enquiries" />
                      </SelectTrigger>
                      <SelectContent>
                        {enquiries.map((enq) => (
                          <SelectItem key={enq.id} value={enq.id}>
                            {enq.id} - {enq.customer}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="p-3 bg-gray-50 rounded border space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="quoteType">Quote Type</Label>
                      <Badge className={budgetaryQuote ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}>
                        {budgetaryQuote ? "Budgetary" : "Finalized"}
                      </Badge>
                    </div>
                    <Select onValueChange={(value) => setBudgetaryQuote(value === "budgetary")}>
                      <SelectTrigger id="quoteType">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="budgetary">Budgetary Quote (Based on last 3 months rates)</SelectItem>
                        <SelectItem value="finalized">Finalized Quote (Current rates confirmed)</SelectItem>
                      </SelectContent>
                    </Select>
                    {budgetaryQuote && (
                      <Alert className="mt-2 border-yellow-200 bg-yellow-50">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <AlertDescription className="text-yellow-800">
                          Budgetary quote must be revised when new rates arrive
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Buying Rates Received</Label>
                    <div className="space-y-2">
                      <div className="p-2 bg-white border rounded flex justify-between">
                        <span>AFL - Sea Freight</span>
                        <span>QAR 7,200</span>
                      </div>
                      <div className="p-2 bg-white border rounded flex justify-between">
                        <span>ICSS - Sea Freight</span>
                        <span>QAR 7,500</span>
                      </div>
                      <div className="p-2 bg-green-50 border border-green-200 rounded flex justify-between">
                        <span>AFH - Sea Freight (Best)</span>
                        <span>QAR 6,950</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sellingRate">Selling Rate (QAR)</Label>
                    <Input id="sellingRate" type="number" placeholder="Enter selling rate" required />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="estimatedProfit">Estimated Profit</Label>
                      <Input id="estimatedProfit" type="number" placeholder="0" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profitPercent">Profit %</Label>
                      <Input id="profitPercent" type="number" placeholder="0" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="validUntil">Quote Valid Until</Label>
                    <Input id="validUntil" type="date" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="terms">Terms & Conditions</Label>
                    <Textarea 
                      id="terms" 
                      rows={3}
                      placeholder="Specify payment terms, transit time, and other conditions"
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Quote
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quote List */}
            <Card>
              <CardHeader>
                <CardTitle>Active Quotations</CardTitle>
                <CardDescription>Track quote status and follow-up</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {quotes.map((quote) => (
                  <div key={quote.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-900">{quote.id}</span>
                          <Badge className={quote.type === "Budgetary" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}>
                            {quote.type}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mt-1">{quote.customer}</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedQuote(quote);
                          setShowQuoteDetails(true);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-gray-600">
                      <p>Amount: QAR {quote.amount.toLocaleString()}</p>
                      <p>Valid: {quote.validUntil}</p>
                      <p>Status: {quote.status}</p>
                      <p>Mode: {quote.mode}</p>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => alert(`Following up on ${quote.id}`)}>
                        Follow Up
                      </Button>
                      {quote.type === "Budgetary" && (
                        <Button size="sm" className="flex-1" onClick={() => alert(`Revising ${quote.id} to finalized quote`)}>
                          Revise to Final
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Follow-up Methods */}
          <Card className="bg-purple-50 border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-900">Quote Follow-up Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-purple-800">
              <p>• <strong>Tele-conversation:</strong> Phone calls for immediate response</p>
              <p>• <strong>Virtual Meetings:</strong> Zoom/Teams for detailed discussions</p>
              <p>• <strong>Physical Meetings:</strong> Face-to-face "flesh-to-flesh" discussions</p>
              <p>• <strong>Email Follow-up:</strong> Documented communication trail</p>
              <p>• <strong>Negotiation:</strong> Final negotiated price supersedes quotation</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Work Orders Tab */}
        <TabsContent value="workorder" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Work Order Creation */}
            <Card>
              <CardHeader>
                <CardTitle>Create Work Order</CardTitle>
                <CardDescription>
                  Financial and accounting plan - Only job owner can create/amend
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Alert className="border-amber-200 bg-amber-50">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      Minimum file revenue: QAR 250. Job will be blocked if revenue is below this threshold.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-2">
                    <Label htmlFor="jobOwner">Job Owner (Negotiator)</Label>
                    <Input id="jobOwner" placeholder="Enter job owner name" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quoteRef">Quote Reference</Label>
                    <Select>
                      <SelectTrigger id="quoteRef">
                        <SelectValue placeholder="Select finalized quote" />
                      </SelectTrigger>
                      <SelectContent>
                        {quotes.filter(q => q.type === "Finalized").map((quote) => (
                          <SelectItem key={quote.id} value={quote.id}>
                            {quote.id} - {quote.customer}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="finalRevenue">Final Revenue (QAR)</Label>
                    <Input id="finalRevenue" type="number" placeholder="Must be ≥ 250" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="estimatedCost">Estimated Total Cost (QAR)</Label>
                    <Input id="estimatedCost" type="number" placeholder="0" required />
                  </div>

                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500">Estimated Profit</p>
                        <p className="text-green-600">QAR 0</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Profit %</p>
                        <p className="text-green-600">0%</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Financial Status Indicator</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select complexity level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="green">Green - Standard Job (Normal rates)</SelectItem>
                        <SelectItem value="yellow">Yellow - Moderate Complexity (Adjusted rates)</SelectItem>
                        <SelectItem value="red">Red - High Complexity (Premium rates)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workInstructions">Work Instructions</Label>
                    <Textarea 
                      id="workInstructions" 
                      rows={4}
                      placeholder="Detailed instructions for operations and accounting staff"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <FileCheck className="w-4 h-4 mr-2" />
                    Create Work Order & Convert to JIP
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Active Work Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Active Work Orders</CardTitle>
                <CardDescription>Guiding documents for all job activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {workOrders.map((wo) => (
                  <div key={wo.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-gray-900">{wo.id}</span>
                        <p className="text-gray-600">{wo.customer}</p>
                        <p className="text-gray-500">Job: {wo.jobId}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">{wo.status}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 rounded">
                      <div>
                        <p className="text-gray-500">Revenue</p>
                        <p className="text-gray-900">QAR {wo.revenue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Cost</p>
                        <p className="text-gray-900">QAR {wo.estimatedCost.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Profit</p>
                        <p className="text-green-600">QAR {wo.profit.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Profit %</p>
                        <p className={wo.profitPercent >= 2 ? "text-green-600" : "text-red-600"}>
                          {wo.profitPercent.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <div className="text-gray-600">
                      <p>Owner: {wo.owner}</p>
                      <p>Mode: {wo.mode}</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => alert(`Only ${wo.owner} can amend this Work Order`)}>
                      View Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Work Order Rules */}
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-900">Work Order Critical Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-red-800">
              <p>• <strong>Job Owner Only:</strong> Only the person who negotiated can create/amend Work Order</p>
              <p>• <strong>Mandatory Creation:</strong> Job becomes "stuck" if Work Order is not created</p>
              <p>• <strong>Guiding Document:</strong> Work Order guides all subsequent activities including accounting</p>
              <p>• <strong>Supersedes Quote:</strong> Final negotiated price in Work Order supersedes quotation</p>
              <p>• <strong>Minimum Revenue:</strong> System blocks jobs below QAR 250 (exemptions require authorization)</p>
              <p>• <strong>No Proxy Input:</strong> Coordinators cannot input Work Order on behalf of owner</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documentation Tab */}
        <TabsContent value="documentation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Export Documentation Workflow</CardTitle>
              <CardDescription>
                Stage 1 and Mode-specific documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="stage1">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="stage1">Stage 1 Docs</TabsTrigger>
                  <TabsTrigger value="sea">Sea Freight</TabsTrigger>
                  <TabsTrigger value="air">Air Freight</TabsTrigger>
                  <TabsTrigger value="land">Land Freight</TabsTrigger>
                </TabsList>

                <TabsContent value="stage1" className="space-y-4 mt-4">
                  <Alert className="border-blue-200 bg-blue-50">
                    <FileText className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      Stage 1 Documentation - Required before mode-specific processing
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="jobSelect">Select Job/Work Order</Label>
                      <Select>
                        <SelectTrigger id="jobSelect">
                          <SelectValue placeholder="Choose active job" />
                        </SelectTrigger>
                        <SelectContent>
                          {workOrders.map((wo) => (
                            <SelectItem key={wo.id} value={wo.id}>
                              {wo.jobId} - {wo.customer}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3 p-4 border rounded-lg bg-gray-50">
                      <h4 className="text-gray-900">Required Documents</h4>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 bg-white rounded border">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-600" />
                            <span>Commercial Invoice</span>
                          </div>
                          <Button size="sm" variant="outline">Generate</Button>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-2">
                              <FileCheck className="w-4 h-4 text-blue-600" />
                              <span>Certificate of Origin (CO)</span>
                            </div>
                            <Button size="sm" variant="outline">Generate</Button>
                          </div>
                          <Alert className="ml-6 border-yellow-200 bg-yellow-50">
                            <AlertDescription className="text-yellow-800">
                              Requires Chamber of Commerce certification
                            </AlertDescription>
                          </Alert>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-white rounded border">
                          <div className="flex items-center gap-2">
                            <Package className="w-4 h-4 text-blue-600" />
                            <span>Packing List</span>
                          </div>
                          <Button size="sm" variant="outline">Generate</Button>
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Complete Stage 1 Documentation
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="sea" className="space-y-4 mt-4">
                  <div className="flex items-center gap-2 p-3 bg-blue-50 rounded border border-blue-200">
                    <Ship className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-900">Sea Freight Documentation</span>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="seaType">Shipment Type</Label>
                      <Select>
                        <SelectTrigger id="seaType">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fcl">FCL (Full Container Load)</SelectItem>
                          <SelectItem value="lcl">LCL (Less than Container Load)</SelectItem>
                          <SelectItem value="bb">Break Bulk</SelectItem>
                          <SelectItem value="roro">RORO</SelectItem>
                          <SelectItem value="heavylift">Heavy Lift</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Alert className="border-green-200 bg-green-50">
                      <Ship className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        <strong>Bill of Lading (B/L) Status:</strong> Original B/L released only upon "On Board" confirmation
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2 p-4 border rounded-lg">
                      <h4 className="text-gray-900">B/L Status Options</h4>
                      <div className="space-y-2">
                        <div className="p-2 bg-green-50 border border-green-200 rounded">
                          <p className="text-green-900">✓ On Board - Cargo loaded on vessel</p>
                        </div>
                        <div className="p-2 bg-yellow-50 border border-yellow-200 rounded">
                          <p className="text-yellow-900">⚠ Received for Shipment - In carrier custody</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Process Flow:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600 mt-2">
                        <li>Stage 1 Documentation completed</li>
                        <li>Customs Clearance (Origin)</li>
                        <li>Deliver cargo to carrier</li>
                        <li>Receive "On Board" confirmation</li>
                        <li>Original B/L issued to customer</li>
                      </ol>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="air" className="space-y-4 mt-4">
                  <div className="flex items-center gap-2 p-3 bg-sky-50 rounded border border-sky-200">
                    <Plane className="w-5 h-5 text-sky-600" />
                    <span className="text-sky-900">Air Freight Documentation</span>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="airType">Shipment Type</Label>
                      <Select>
                        <SelectTrigger id="airType">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="direct">Direct - Single MAWB</SelectItem>
                          <SelectItem value="console">Console - Multiple HAWBs under MAWB</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Alert className="border-sky-200 bg-sky-50">
                      <Plane className="h-4 w-4 text-sky-600" />
                      <AlertDescription className="text-sky-800">
                        <strong>Air Waybill (AWB):</strong> Primary transport document for air freight
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2 p-4 border rounded-lg">
                      <h4 className="text-gray-900">AWB Types</h4>
                      <div className="space-y-2">
                        <div className="p-3 bg-white border rounded">
                          <p className="text-gray-900"><strong>Master AWB (MAWB)</strong></p>
                          <p className="text-gray-600">Issued by airline - covers entire shipment</p>
                        </div>
                        <div className="p-3 bg-white border rounded">
                          <p className="text-gray-900"><strong>House AWB (HAWB)</strong></p>
                          <p className="text-gray-600">Individual shipments in consolidation</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Process Flow:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600 mt-2">
                        <li>Stage 1 Documentation completed</li>
                        <li>Prepare AWB (MAWB/HAWB)</li>
                        <li>Transport cargo to airport</li>
                        <li>Customs Clearance at airport</li>
                        <li>Airline takes custody</li>
                      </ol>
                    </div>

                    <Alert className="border-purple-200 bg-purple-50">
                      <AlertDescription className="text-purple-800">
                        <strong>Consolidation:</strong> Multiple HAWBs booked under one MAWB. Manifest prepared for carrier.
                      </AlertDescription>
                    </Alert>
                  </div>
                </TabsContent>

                <TabsContent value="land" className="space-y-4 mt-4">
                  <div className="flex items-center gap-2 p-3 bg-amber-50 rounded border border-amber-200">
                    <Truck className="w-5 h-5 text-amber-600" />
                    <span className="text-amber-900">Land Freight Documentation</span>
                  </div>

                  <div className="space-y-3">
                    <Alert className="border-amber-200 bg-amber-50">
                      <Truck className="h-4 w-4 text-amber-600" />
                      <AlertDescription className="text-amber-800">
                        <strong>Truck Consignment Note (TCN):</strong> Primary transport document for land freight
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2 p-4 border rounded-lg">
                      <h4 className="text-gray-900">Required Documents</h4>
                      <div className="space-y-2">
                        <div className="p-2 bg-white border rounded flex justify-between items-center">
                          <span>Commercial Invoice</span>
                          <Badge>Required</Badge>
                        </div>
                        <div className="p-2 bg-white border rounded flex justify-between items-center">
                          <span>Packing List</span>
                          <Badge>Required</Badge>
                        </div>
                        <div className="p-2 bg-white border rounded flex justify-between items-center">
                          <span>Truck Consignment Note (TCN)</span>
                          <Badge className="bg-green-100 text-green-800">Primary</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700"><strong>Process Flow:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600 mt-2">
                        <li>Prepare Invoice & Packing List</li>
                        <li>Generate TCN</li>
                        <li>Customs clearance (if cross-border)</li>
                        <li>Load cargo on truck</li>
                        <li>Transport to destination</li>
                      </ol>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Operations Tab */}
        <TabsContent value="operations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delegated Export Operations</CardTitle>
              <CardDescription>
                Child jobs must maintain minimum 2-3% profit margin
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="packing">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="packing">Packing</TabsTrigger>
                  <TabsTrigger value="inspection">Inspection</TabsTrigger>
                  <TabsTrigger value="heat">Heat Treatment</TabsTrigger>
                  <TabsTrigger value="insurance">Insurance</TabsTrigger>
                  <TabsTrigger value="transport">Transport</TabsTrigger>
                </TabsList>

                <TabsContent value="packing" className="space-y-4 mt-4">
                  <Alert className="border-blue-200 bg-blue-50">
                    <Package className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      Packing treated as separate delegated job with revenue requirement
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Packing Type Classification</Label>
                      <div className="space-y-2">
                        <div className="p-3 border rounded">
                          <Label htmlFor="packingA" className="flex items-center gap-2">
                            <input type="checkbox" id="packingA" />
                            <span>Packing A - Standard Packing</span>
                          </Label>
                        </div>
                        <div className="p-3 border rounded">
                          <Label htmlFor="packingB" className="flex items-center gap-2">
                            <input type="checkbox" id="packingB" />
                            <span>Packing B - Heavy Duty Packing</span>
                          </Label>
                        </div>
                        <div className="p-3 border rounded">
                          <Label htmlFor="collection" className="flex items-center gap-2">
                            <input type="checkbox" id="collection" />
                            <span>Collection - From customer location to warehouse</span>
                          </Label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="packingMaterial">Packing Material Selection</Label>
                      <Select>
                        <SelectTrigger id="packingMaterial">
                          <SelectValue placeholder="Choose material type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New Materials (Standard cost)</SelectItem>
                          <SelectItem value="recycled">Recycled Materials (Cost reduction)</SelectItem>
                          <SelectItem value="used">Used Materials (Maximum cost savings)</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-gray-600">Note: Material selection impacts cost and winning chance</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="packingLocation">Packing Location</Label>
                      <Select>
                        <SelectTrigger id="packingLocation">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="customer">On-site at Customer Location (Personal items)</SelectItem>
                          <SelectItem value="warehouse">At Warehouse (Standard)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="packingCost">Packing Cost (QAR)</Label>
                        <Input id="packingCost" type="number" placeholder="Must be ≥ 250" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sellingRate">Selling Rate (QAR)</Label>
                        <Input id="sellingRate" type="number" placeholder="0" />
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      <Package className="w-4 h-4 mr-2" />
                      Create Packing Child Job
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="inspection" className="space-y-4 mt-4">
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Receiving and Inspection - Critical quality control checkpoint
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3 p-4 border rounded-lg">
                    <h4 className="text-gray-900">Inspection Checklist</h4>
                    
                    <div className="space-y-2">
                      <div className="p-3 bg-white border rounded">
                        <Label htmlFor="weight" className="flex items-center gap-2">
                          <input type="checkbox" id="weight" />
                          <span>Weight Verification</span>
                        </Label>
                      </div>
                      <div className="p-3 bg-white border rounded">
                        <Label htmlFor="dimensions" className="flex items-center gap-2">
                          <input type="checkbox" id="dimensions" />
                          <span>Dimension Measurement</span>
                        </Label>
                      </div>
                      <div className="p-3 bg-white border rounded">
                        <Label htmlFor="photos" className="flex items-center gap-2">
                          <input type="checkbox" id="photos" />
                          <span>Six-Sided Photography</span>
                        </Label>
                      </div>
                      <div className="p-3 bg-white border rounded">
                        <Label htmlFor="condition" className="flex items-center gap-2">
                          <input type="checkbox" id="condition" />
                          <span>Packaging Condition Assessment</span>
                        </Label>
                      </div>
                    </div>
                  </div>

                  <Alert className="border-amber-200 bg-amber-50">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      <strong>Certification:</strong> "Received in Apparent Order and Condition" - If packaging weak, request correction or customer assumes responsibility
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="inspectionResult">Inspection Result</Label>
                      <Select>
                        <SelectTrigger id="inspectionResult">
                          <SelectValue placeholder="Select result" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="good">Good Condition - Approve</SelectItem>
                          <SelectItem value="repack">Weak Packaging - Request Repack</SelectItem>
                          <SelectItem value="risk">Customer Assumes Risk - Document</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inspectionNotes">Inspection Notes</Label>
                      <Textarea 
                        id="inspectionNotes" 
                        rows={3}
                        placeholder="Record any observations, damages, or special conditions"
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Complete Inspection & Issue Certificate
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="heat" className="space-y-4 mt-4">
                  <Alert className="border-red-200 bg-red-50">
                    <Thermometer className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                      <strong>Heat Treatment:</strong> Mandatory for regular wood (not plywood) - 100% required for Australia
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Wood Packaging Detection</Label>
                      <div className="p-3 border rounded bg-gray-50">
                        <p className="text-gray-600 mb-2">Does cargo contain regular wood packaging?</p>
                        <div className="flex gap-4">
                          <Label className="flex items-center gap-2">
                            <input type="radio" name="hasWood" value="yes" />
                            <span>Yes - Treatment Required</span>
                          </Label>
                          <Label className="flex items-center gap-2">
                            <input type="radio" name="hasWood" value="no" />
                            <span>No - Skip Treatment</span>
                          </Label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="destination">Destination Country</Label>
                      <Select>
                        <SelectTrigger id="destination">
                          <SelectValue placeholder="Select destination" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="australia">Australia (100% Treatment Mandatory)</SelectItem>
                          <SelectItem value="usa">USA (ISPM 15 Required)</SelectItem>
                          <SelectItem value="eu">EU Countries (ISPM 15 Required)</SelectItem>
                          <SelectItem value="other">Other (Check Requirements)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Alert className="border-blue-200 bg-blue-50">
                      <AlertDescription className="text-blue-800">
                        System will auto-generate heat treatment certificate upon completion
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label htmlFor="treatmentProvider">Treatment Provider</Label>
                      <Input id="treatmentProvider" placeholder="Enter certified provider name" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="treatmentCost">Treatment Cost (QAR)</Label>
                      <Input id="treatmentCost" type="number" placeholder="0" />
                    </div>

                    <Button type="submit" className="w-full">
                      <Thermometer className="w-4 h-4 mr-2" />
                      Schedule Heat Treatment
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="insurance" className="space-y-4 mt-4">
                  <Alert className="border-blue-200 bg-blue-50">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      Insurance auto-generated and sent to insurance company upon selection
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Insurance Required?</Label>
                      <div className="flex gap-4">
                        <Label className="flex items-center gap-2">
                          <input type="radio" name="insurance" value="yes" />
                          <span>Yes</span>
                        </Label>
                        <Label className="flex items-center gap-2">
                          <input type="radio" name="insurance" value="no" />
                          <span>No</span>
                        </Label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="coverageType">Coverage Type</Label>
                      <Select>
                        <SelectTrigger id="coverageType">
                          <SelectValue placeholder="Select coverage" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="premium">Premium Class - Full Coverage</SelectItem>
                          <SelectItem value="standard">Standard - Basic Coverage</SelectItem>
                          <SelectItem value="minimal">Minimal - Transport Risk Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cargoValue">Cargo Value (QAR)</Label>
                        <Input id="cargoValue" type="number" placeholder="0" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="insurancePremium">Premium (QAR)</Label>
                        <Input id="insurancePremium" type="number" placeholder="Auto-calculated" readOnly />
                      </div>
                    </div>

                    <Alert className="border-green-200 bg-green-50">
                      <AlertDescription className="text-green-800">
                        Paperless confirmation will be attached to job automatically
                      </AlertDescription>
                    </Alert>

                    <Button type="submit" className="w-full">
                      <Shield className="w-4 h-4 mr-2" />
                      Request Insurance Coverage
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="transport" className="space-y-4 mt-4">
                  <Alert className="border-purple-200 bg-purple-50">
                    <Truck className="h-4 w-4 text-purple-600" />
                    <AlertDescription className="text-purple-800">
                      Two transport legs: Customer → Warehouse → Port/Airport
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-3 p-4 border rounded-lg">
                      <h4 className="text-gray-900">Leg 1: Collection Transport</h4>
                      
                      <div className="space-y-2">
                        <Label htmlFor="fromLocation">From (Customer Location)</Label>
                        <Input id="fromLocation" placeholder="Enter pickup address" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="toWarehouse">To (Warehouse)</Label>
                        <Input id="toWarehouse" placeholder="Enter warehouse address" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="vehicleCost">Vehicle Cost (QAR)</Label>
                          <Input id="vehicleCost" type="number" placeholder="0" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="driverCost">Driver Cost (QAR)</Label>
                          <Input id="driverCost" type="number" placeholder="0" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 p-4 border rounded-lg">
                      <h4 className="text-gray-900">Leg 2: Port/Airport Transport</h4>
                      
                      <div className="space-y-2">
                        <Label htmlFor="fromWarehouse">From (Warehouse)</Label>
                        <Input id="fromWarehouse" placeholder="Warehouse address" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="toPort">To (Port/Airport)</Label>
                        <Select>
                          <SelectTrigger id="toPort">
                            <SelectValue placeholder="Select destination" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hia">Hamad International Airport</SelectItem>
                            <SelectItem value="doha-port">Doha Port</SelectItem>
                            <SelectItem value="mesaieed">Mesaieed Port</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="leg2Cost">Transport Cost (QAR)</Label>
                        <Input id="leg2Cost" type="number" placeholder="0" />
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-500">Total Cost</p>
                          <p className="text-gray-900">QAR 0</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Selling Rate</p>
                          <Input type="number" placeholder="Add margin" />
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      <Truck className="w-4 h-4 mr-2" />
                      Create Transport Child Jobs
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Clearances Tab */}
        <TabsContent value="clearances" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customs Clearances Management</CardTitle>
              <CardDescription>
                Origin, Destination, and Transshipment clearances
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="origin">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="origin">Origin Clearance</TabsTrigger>
                  <TabsTrigger value="destination">Destination Clearance</TabsTrigger>
                  <TabsTrigger value="transship">Transshipment</TabsTrigger>
                </TabsList>

                <TabsContent value="origin" className="space-y-4 mt-4">
                  <Alert className="border-green-200 bg-green-50">
                    <Globe className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Origin Clearance - Export customs clearance at departure point
                    </AlertDescription>
                  </Alert>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="clearanceJob">Select Job</Label>
                      <Select>
                        <SelectTrigger id="clearanceJob">
                          <SelectValue placeholder="Choose job for clearance" />
                        </SelectTrigger>
                        <SelectContent>
                          {workOrders.map((wo) => (
                            <SelectItem key={wo.id} value={wo.id}>
                              {wo.jobId} - {wo.customer}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Alert className="border-blue-200 bg-blue-50">
                      <AlertDescription className="text-blue-800">
                        Currently handled by Export Desk. Will jump to CCD after cargo entrustment.
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label>Required Documents (Stage 1)</Label>
                      <div className="space-y-2">
                        <div className="p-2 bg-green-50 border border-green-200 rounded flex justify-between">
                          <span>Commercial Invoice</span>
                          <Badge className="bg-green-100 text-green-800">Ready</Badge>
                        </div>
                        <div className="p-2 bg-green-50 border border-green-200 rounded flex justify-between">
                          <span>Certificate of Origin</span>
                          <Badge className="bg-green-100 text-green-800">Certified</Badge>
                        </div>
                        <div className="p-2 bg-green-50 border border-green-200 rounded flex justify-between">
                          <span>Packing List</span>
                          <Badge className="bg-green-100 text-green-800">Ready</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="clearanceType">Clearance Type</Label>
                      <Select>
                        <SelectTrigger id="clearanceType">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Export</SelectItem>
                          <SelectItem value="temporary">Temporary Export</SelectItem>
                          <SelectItem value="reexport">Re-Export</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-gray-700 mb-2"><strong>Process Timeline:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-gray-600">
                        <li>Stage 1 documentation ready</li>
                        <li>Cargo physically entrusted</li>
                        <li>Jump to CCD department</li>
                        <li>Origin customs clearance</li>
                        <li>FOB/FBT status achieved</li>
                        <li>Ready for "On Board" status</li>
                      </ol>
                    </div>

                    <Button type="submit" className="w-full">
                      <Globe className="w-4 h-4 mr-2" />
                      Initiate Origin Clearance
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="destination" className="space-y-4 mt-4">
                  <Alert className="border-purple-200 bg-purple-50">
                    <Globe className="h-4 w-4 text-purple-600" />
                    <AlertDescription className="text-purple-800">
                      Destination Clearance - Import customs at arrival point (handled by agent)
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3 p-4 border rounded-lg">
                    <h4 className="text-gray-900">Destination Agent Coordination</h4>
                    
                    <div className="space-y-2">
                      <Label htmlFor="agent">Destination Agent</Label>
                      <Select>
                        <SelectTrigger id="agent">
                          <SelectValue placeholder="Select agent" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="singapore">Singapore Agent</SelectItem>
                          <SelectItem value="dubai">Dubai Agent</SelectItem>
                          <SelectItem value="mumbai">Mumbai Agent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="documents">Documents Sent to Agent</Label>
                      <div className="space-y-2">
                        <div className="p-2 bg-white border rounded flex justify-between">
                          <span>Original B/L / AWB</span>
                          <Button size="sm" variant="outline">Send</Button>
                        </div>
                        <div className="p-2 bg-white border rounded flex justify-between">
                          <span>Commercial Invoice</span>
                          <Button size="sm" variant="outline">Send</Button>
                        </div>
                        <div className="p-2 bg-white border rounded flex justify-between">
                          <span>Packing List</span>
                          <Button size="sm" variant="outline">Send</Button>
                        </div>
                        <div className="p-2 bg-white border rounded flex justify-between">
                          <span>Certificate of Origin</span>
                          <Button size="sm" variant="outline">Send</Button>
                        </div>
                      </div>
                    </div>

                    <Alert className="border-amber-200 bg-amber-50">
                      <AlertDescription className="text-amber-800">
                        Agent will use Delivery Order (D/O) or HAWB for consignee clearance
                      </AlertDescription>
                    </Alert>
                  </div>
                </TabsContent>

                <TabsContent value="transship" className="space-y-4 mt-4">
                  <Alert className="border-red-200 bg-red-50">
                    <Globe className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                      <strong>Transshipment Clearance:</strong> Required at intermediate ports (Singapore, Dubai) - Complex documentation
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-3 p-4 border rounded-lg">
                    <h4 className="text-gray-900">Transshipment Workflow</h4>
                    
                    <div className="space-y-2">
                      <Label htmlFor="transshipPort">Transshipment Port</Label>
                      <Select>
                        <SelectTrigger id="transshipPort">
                          <SelectValue placeholder="Select port" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="singapore">Singapore</SelectItem>
                          <SelectItem value="dubai">Dubai</SelectItem>
                          <SelectItem value="jebel">Jebel Ali</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="p-3 bg-blue-50 rounded border border-blue-200">
                      <p className="text-blue-900 mb-2"><strong>Bonded System Process:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 text-blue-800">
                        <li>Cargo arrives at intermediate port</li>
                        <li>Agent breaks bulk using Manifest</li>
                        <li>Individual shipments identified</li>
                        <li>Documentation proves arrival & departure</li>
                        <li>Cargo re-routed to final destinations</li>
                      </ol>
                    </div>

                    <Alert className="border-yellow-200 bg-yellow-50">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <AlertDescription className="text-yellow-800">
                        Manifest must be carried by carrier for bulk breaking and re-routing
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label htmlFor="transshipAgent">Transshipment Agent</Label>
                      <Input id="transshipAgent" placeholder="Enter agent name" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="manifestRef">Manifest Reference</Label>
                      <Input id="manifestRef" placeholder="Enter manifest number" />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Clearance Types Info */}
          <Card className="bg-indigo-50 border-indigo-200">
            <CardHeader>
              <CardTitle className="text-indigo-900">Customs Clearance Variations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-indigo-800">
              <p>• <strong>Origin Clearance:</strong> Export clearance at departure (before "On Board" status)</p>
              <p>• <strong>Destination Clearance:</strong> Import clearance at arrival (agent coordinates)</p>
              <p>• <strong>Transshipment Clearance:</strong> Intermediate port clearance in bonded area</p>
              <p>• <strong>Sea vs Air:</strong> Sea requires physical inspection; Air cleared at airport</p>
              <p>• <strong>Manifest Usage:</strong> For consolidation - enables bulk breaking by agent</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Enquiry Details Dialog */}
      {selectedEnquiry && showEnquiryDetails && (
        <Dialog open={true} onOpenChange={() => {
          setShowEnquiryDetails(false);
          setSelectedEnquiry(null);
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Enquiry Details - {selectedEnquiry.id}</DialogTitle>
              <DialogDescription>{selectedEnquiry.customer}</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500">Destination</p>
                  <p className="text-gray-900">{selectedEnquiry.destination}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <Badge className={getStatusColor(selectedEnquiry.status)}>
                    {selectedEnquiry.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-gray-500">Commodity</p>
                  <p className="text-gray-900">{selectedEnquiry.commodity}</p>
                </div>
                <div>
                  <p className="text-gray-500">Priority</p>
                  <Badge variant={selectedEnquiry.priority === "High" ? "destructive" : "secondary"}>
                    {selectedEnquiry.priority}
                  </Badge>
                </div>
                <div>
                  <p className="text-gray-500">Weight</p>
                  <p className="text-gray-900">{selectedEnquiry.weight}</p>
                </div>
                <div>
                  <p className="text-gray-500">Volume</p>
                  <p className="text-gray-900">{selectedEnquiry.volume}</p>
                </div>
              </div>

              <div>
                <p className="text-gray-500 mb-2">Rate Request Sent To:</p>
                <div className="flex gap-2">
                  {selectedEnquiry.sources.map((source: string) => (
                    <Badge key={source}>{source}</Badge>
                  ))}
                </div>
                <p className="text-gray-600 mt-2">
                  Rates Received: {selectedEnquiry.ratesReceived}/{selectedEnquiry.sources.length}
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => alert("Creating quote for " + selectedEnquiry.id)}>
                  Create Quote
                </Button>
                <Button variant="outline" onClick={() => {
                  setShowEnquiryDetails(false);
                  setSelectedEnquiry(null);
                }}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Quote Details Dialog */}
      {selectedQuote && showQuoteDetails && (
        <Dialog open={true} onOpenChange={() => {
          setShowQuoteDetails(false);
          setSelectedQuote(null);
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Quote Details - {selectedQuote.id}</DialogTitle>
              <DialogDescription>{selectedQuote.customer}</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500">Enquiry Reference</p>
                  <p className="text-gray-900">{selectedQuote.enquiryId}</p>
                </div>
                <div>
                  <p className="text-gray-500">Quote Type</p>
                  <Badge className={selectedQuote.type === "Budgetary" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}>
                    {selectedQuote.type}
                  </Badge>
                </div>
                <div>
                  <p className="text-gray-500">Amount</p>
                  <p className="text-gray-900">QAR {selectedQuote.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Valid Until</p>
                  <p className="text-gray-900">{selectedQuote.validUntil}</p>
                </div>
                <div>
                  <p className="text-gray-500">Mode</p>
                  <p className="text-gray-900">{selectedQuote.mode}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <p className="text-gray-900">{selectedQuote.status}</p>
                </div>
              </div>

              {selectedQuote.type === "Budgetary" && (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    This is a budgetary quote based on rates from the last 3 months. Must be revised to finalized quote when new rates are confirmed.
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Button onClick={() => alert("Sending quote to customer")}>
                  Send to Customer
                </Button>
                {selectedQuote.type === "Budgetary" && (
                  <Button variant="outline" onClick={() => alert("Converting to finalized quote")}>
                    Convert to Finalized
                  </Button>
                )}
                <Button variant="outline" onClick={() => {
                  setShowQuoteDetails(false);
                  setSelectedQuote(null);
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
