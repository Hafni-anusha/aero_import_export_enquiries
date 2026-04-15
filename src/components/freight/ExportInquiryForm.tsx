import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  Save,
  Send,
  FileText,
  User,
  Package,
  MapPin,
  Calendar,
  DollarSign,
  Ship,
  Plane,
  Truck,
  AlertCircle,
  CheckCircle
} from "lucide-react";

interface ExportInquiryFormProps {
  inquiryId: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ExportInquiryForm({ inquiryId, onNavigate }: ExportInquiryFormProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const isNew = inquiryId === "new";

  // Mock data for existing inquiry
  const inquiryData = isNew ? null : {
    id: "ENQ-EXP-2025-0089",
    status: "Quotation Sent",
    customer: "Al-Khaleej Trading LLC",
    contactPerson: "Mohammed Al-Mansouri",
    email: "mohammed@alkhaleej.qa",
    phone: "+974 4444 5555",
    commodity: "Electronics Equipment",
    hsCode: "8471.30.00",
    mode: "Sea",
    shipmentType: "FCL",
    containerType: "40ft HC",
    origin: "Doha, Qatar",
    originAddress: "Industrial Area, Street 45, Doha",
    destination: "Jebel Ali, UAE",
    destinationAddress: "Free Zone, Dubai",
    expectedDate: "2025-12-15",
    cargoReadyDate: "2025-12-10",
    weight: "12000",
    volume: "28",
    packages: "1",
    packagingType: "Container",
    incoterms: "FOB",
    paymentType: "Credit Agreement",
    creditDays: "30",
    specialInstructions: "Handle with care - fragile electronics",
    salesperson: "Ahmed Al-Mansouri",
    createdDate: "2025-11-25",
    services: {
      freight: true,
      insurance: true,
      customs: true,
      transport: true,
      packing: false
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "freight", "Export-Inquiries")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Inquiries
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Export Inquiry" : inquiryData?.id}
            </h1>
            {!isNew && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline">{inquiryData?.status}</Badge>
                <span className="text-sm text-gray-500">Created: {inquiryData?.createdDate}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Print
          </Button>
          {!isNew && (
            <Button variant="outline">
              <Send className="w-4 h-4 mr-2" />
              Send to Customer
            </Button>
          )}
          <Button variant="default">
            <Save className="w-4 h-4 mr-2" />
            {isNew ? "Create Inquiry" : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab("basic")}
            className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "basic"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Basic Information
          </button>
          <button
            onClick={() => setActiveTab("shipment")}
            className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "shipment"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Shipment Details
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "services"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Services & Charges
          </button>
          {!isNew && (
            <>
              <button
                onClick={() => setActiveTab("rates")}
                className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "rates"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Rate Requests
              </button>
              <button
                onClick={() => setActiveTab("quotation")}
                className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "quotation"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Quotation
              </button>
            </>
          )}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "basic" && (
        <div className="space-y-6">
          {/* Customer Information */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-blue-600" />
              <h3 className="text-gray-900">Customer Information</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Customer *</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.customer || ""}
                >
                  <option value="">Select Customer</option>
                  <option value="Al-Khaleej Trading LLC">Al-Khaleej Trading LLC</option>
                  <option value="Qatar Manufacturing Co.">Qatar Manufacturing Co.</option>
                  <option value="Global Pharma Qatar">Global Pharma Qatar</option>
                  <option value="Al-Noor Trading">Al-Noor Trading</option>
                  <option value="Qatar Foods International">Qatar Foods International</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Contact Person *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.contactPerson || ""}
                  placeholder="Enter contact name"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Phone *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.phone || ""}
                  placeholder="+974 XXXX XXXX"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email *</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.email || ""}
                  placeholder="customer@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Payment Type *</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.paymentType || ""}
                >
                  <option value="">Select Payment Type</option>
                  <option value="Credit Agreement">Credit Agreement</option>
                  <option value="Direct Payment">Direct Payment (Cash/Card/Online)</option>
                  <option value="LPO">LPO (Local Purchase Order)</option>
                  <option value="Letter of Credit">Letter of Credit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Credit Days</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.creditDays || ""}
                  placeholder="30"
                />
              </div>
            </div>

            {/* Credit Limit Check */}
            {!isNew && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <div className="text-sm text-green-900">Credit Limit: Approved</div>
                  <div className="text-xs text-green-700">Available Credit: QAR 450,000 | Current Exposure: QAR 125,000</div>
                </div>
              </div>
            )}
          </Card>

          {/* Salesperson Information */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Sales Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Salesperson *</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.salesperson || ""}
                >
                  <option value="">Select Salesperson</option>
                  <option value="Ahmed Al-Mansouri">Ahmed Al-Mansouri</option>
                  <option value="Fatima Hassan">Fatima Hassan</option>
                  <option value="Mohammed Al-Thani">Mohammed Al-Thani</option>
                  <option value="Hassan Al-Kuwari">Hassan Al-Kuwari</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Reference Number</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-gray-50"
                  value={inquiryData?.id || "Auto-generated"}
                  disabled
                />
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === "shipment" && (
        <div className="space-y-6">
          {/* Commodity Details */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Commodity Details</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Commodity Description *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.commodity || ""}
                  placeholder="Enter commodity description"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">HS Code</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.hsCode || ""}
                  placeholder="XXXX.XX.XX"
                />
              </div>
            </div>
          </Card>

          {/* Transport Mode */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Ship className="w-5 h-5 text-blue-600" />
              <h3 className="text-gray-900">Transport Mode & Type</h3>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Mode *</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.mode || ""}
                >
                  <option value="">Select Mode</option>
                  <option value="Air">Air Freight</option>
                  <option value="Sea">Sea Freight</option>
                  <option value="Land">Land Freight</option>
                  <option value="Aero Mobility">Aero Mobility (Personal Effects)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Shipment Type *</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.shipmentType || ""}
                >
                  <option value="">Select Type</option>
                  <option value="FCL">FCL (Full Container Load)</option>
                  <option value="LCL">LCL (Less than Container Load)</option>
                  <option value="FTL">FTL (Full Truck Load)</option>
                  <option value="LTL">LTL (Less than Truck Load)</option>
                  <option value="General Cargo">General Cargo</option>
                  <option value="Temperature Controlled">Temperature Controlled</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Container Type</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.containerType || ""}
                >
                  <option value="">Select Container</option>
                  <option value="20ft">20ft Standard</option>
                  <option value="40ft">40ft Standard</option>
                  <option value="40ft HC">40ft High Cube</option>
                  <option value="20ft RF">20ft Reefer</option>
                  <option value="40ft RF">40ft Reefer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Incoterms</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.incoterms || ""}
                >
                  <option value="">Select Incoterms</option>
                  <option value="EXW">EXW (Ex Works)</option>
                  <option value="FOB">FOB (Free on Board)</option>
                  <option value="CIF">CIF (Cost, Insurance & Freight)</option>
                  <option value="CFR">CFR (Cost and Freight)</option>
                  <option value="DDP">DDP (Delivered Duty Paid)</option>
                  <option value="DAP">DAP (Delivered at Place)</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Route Information */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-green-600" />
              <h3 className="text-gray-900">Route Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Origin City/Country *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                    defaultValue={inquiryData?.origin || ""}
                    placeholder="Doha, Qatar"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Origin Address</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                    rows={3}
                    defaultValue={inquiryData?.originAddress || ""}
                    placeholder="Full pickup address"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Destination City/Country *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                    defaultValue={inquiryData?.destination || ""}
                    placeholder="Dubai, UAE"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Destination Address</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                    rows={3}
                    defaultValue={inquiryData?.destinationAddress || ""}
                    placeholder="Full delivery address"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Cargo Details */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Cargo Details</h3>
            </div>
            <div className="grid grid-cols-5 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Gross Weight (kg) *</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.weight || ""}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Volume (CBM) *</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.volume || ""}
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Number of Packages *</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.packages || ""}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Packaging Type</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.packagingType || ""}
                >
                  <option value="">Select Type</option>
                  <option value="Pallets">Pallets</option>
                  <option value="Boxes">Boxes</option>
                  <option value="Crates">Crates</option>
                  <option value="Bags">Bags</option>
                  <option value="Container">Container</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Chargeable Weight</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-gray-50"
                  value="12000 kg"
                  disabled
                />
              </div>
            </div>
          </Card>

          {/* Dates */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-gray-900">Important Dates</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Cargo Ready Date *</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.cargoReadyDate || ""}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Expected Shipment Date *</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  defaultValue={inquiryData?.expectedDate || ""}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Required Delivery Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
            </div>
          </Card>

          {/* Special Instructions */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Special Instructions</h3>
            </div>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={4}
              defaultValue={inquiryData?.specialInstructions || ""}
              placeholder="Enter any special handling instructions, dangerous goods information, or customer requirements..."
            />
          </Card>
        </div>
      )}

      {activeTab === "services" && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-green-600" />
              <h3 className="text-gray-900">Requested Services</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="freight"
                  className="w-4 h-4"
                  defaultChecked={inquiryData?.services.freight}
                />
                <label htmlFor="freight" className="flex-1 text-sm text-gray-900">
                  Freight Forwarding (Main Service)
                </label>
                <Badge>Required</Badge>
              </div>
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="customs"
                  className="w-4 h-4"
                  defaultChecked={inquiryData?.services.customs}
                />
                <label htmlFor="customs" className="flex-1 text-sm text-gray-900">
                  Customs Clearance at Origin
                </label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="transport"
                  className="w-4 h-4"
                  defaultChecked={inquiryData?.services.transport}
                />
                <label htmlFor="transport" className="flex-1 text-sm text-gray-900">
                  Transport to Port/Airport
                </label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="insurance"
                  className="w-4 h-4"
                  defaultChecked={inquiryData?.services.insurance}
                />
                <label htmlFor="insurance" className="flex-1 text-sm text-gray-900">
                  Cargo Insurance
                </label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="packing"
                  className="w-4 h-4"
                  defaultChecked={inquiryData?.services.packing}
                />
                <label htmlFor="packing" className="flex-1 text-sm text-gray-900">
                  Packing Services (Mandatory for Aero Mobility)
                </label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="documentation"
                  className="w-4 h-4"
                />
                <label htmlFor="documentation" className="flex-1 text-sm text-gray-900">
                  Documentation (Commercial Invoice, Packing List, Certificate of Origin)
                </label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                <input 
                  type="checkbox" 
                  id="warehousing"
                  className="w-4 h-4"
                />
                <label htmlFor="warehousing" className="flex-1 text-sm text-gray-900">
                  Temporary Warehousing/Storage
                </label>
              </div>
            </div>
          </Card>

          {!isNew && (
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Estimated Charges (Pre-Rate Request)</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Freight Charges (Estimated)</span>
                  <span className="text-gray-900">QAR 35,000</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Customs Clearance</span>
                  <span className="text-gray-900">QAR 2,500</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Transport to Port</span>
                  <span className="text-gray-900">QAR 1,500</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Insurance (1% of cargo value)</span>
                  <span className="text-gray-900">QAR 1,200</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Documentation Charges</span>
                  <span className="text-gray-900">QAR 800</span>
                </div>
                <div className="flex justify-between py-3 border-t-2 border-gray-300">
                  <span className="font-medium text-gray-900">Total Estimated</span>
                  <span className="font-medium text-gray-900">QAR 41,000</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-blue-900">
                <AlertCircle className="w-4 h-4 inline mr-2" />
                This is a preliminary estimate. Actual quotation will be provided after rate request to carriers/agents.
              </div>
            </Card>
          )}
        </div>
      )}

      {activeTab === "rates" && !isNew && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Rate Requests Sent</h3>
              <Button variant="default" size="sm">
                <Send className="w-4 h-4 mr-2" />
                Send Rate Request to Agents
              </Button>
            </div>
            
            <div className="space-y-3">
              <div className="p-4 border border-gray-200 rounded">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Ship className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">Maersk Line</div>
                      <div className="text-xs text-gray-500">Sent: 2025-11-25 10:30 | Contact: sales@maersk.com</div>
                    </div>
                  </div>
                  <Badge>Response Received</Badge>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-3 pt-3 border-t">
                  <div>
                    <div className="text-xs text-gray-600">Freight Rate</div>
                    <div className="text-sm font-medium text-gray-900">USD 1,200</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Transit Time</div>
                    <div className="text-sm font-medium text-gray-900">5 days</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Validity</div>
                    <div className="text-sm font-medium text-gray-900">15 days</div>
                  </div>
                  <div>
                    <Button variant="outline" size="sm" className="w-full">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Select
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Ship className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">MSC (Mediterranean Shipping)</div>
                      <div className="text-xs text-gray-500">Sent: 2025-11-25 10:30 | Contact: quotes@msc.com</div>
                    </div>
                  </div>
                  <Badge variant="default">Lowest Rate</Badge>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-3 pt-3 border-t">
                  <div>
                    <div className="text-xs text-gray-600">Freight Rate</div>
                    <div className="text-sm font-medium text-green-900">USD 1,050</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Transit Time</div>
                    <div className="text-sm font-medium text-gray-900">6 days</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Validity</div>
                    <div className="text-sm font-medium text-gray-900">14 days</div>
                  </div>
                  <div>
                    <Button variant="default" size="sm" className="w-full">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Selected
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Ship className="w-5 h-5 text-purple-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">CMA CGM</div>
                      <div className="text-xs text-gray-500">Sent: 2025-11-25 10:30 | Contact: info@cma-cgm.com</div>
                    </div>
                  </div>
                  <Badge variant="secondary">Pending Response</Badge>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === "quotation" && !isNew && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Customer Quotation</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="default" size="sm">
                  <Send className="w-4 h-4 mr-2" />
                  Send to Customer
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded">
                <div>
                  <div className="text-xs text-gray-600">Quotation Number</div>
                  <div className="text-sm font-medium text-gray-900">QTN-EXP-2025-0089</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Valid Until</div>
                  <div className="text-sm font-medium text-gray-900">2025-12-10</div>
                </div>
              </div>

              <div className="border border-gray-200 rounded">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Service Description</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">Unit</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">Rate</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">Amount (QAR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Sea Freight - Doha to Jebel Ali (40ft Container)</td>
                      <td className="px-4 py-3 text-sm text-gray-600 text-right">1 Container</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">3,800</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">3,800</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Customs Clearance - Export</td>
                      <td className="px-4 py-3 text-sm text-gray-600 text-right">1 Shipment</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">2,500</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">2,500</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Transport to Hamad Port</td>
                      <td className="px-4 py-3 text-sm text-gray-600 text-right">1 Trip</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">1,500</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">1,500</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Cargo Insurance (1% of USD 120,000)</td>
                      <td className="px-4 py-3 text-sm text-gray-600 text-right">1 Policy</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">1,200</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">1,200</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Documentation (Invoice, Packing List, COO)</td>
                      <td className="px-4 py-3 text-sm text-gray-600 text-right">1 Set</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">800</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">800</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">VGM & SI Submission</td>
                      <td className="px-4 py-3 text-sm text-gray-600 text-right">1 Submission</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">300</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">300</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td colSpan={3} className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Subtotal:</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">10,100</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td colSpan={3} className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Markup (10%):</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">1,010</td>
                    </tr>
                    <tr className="bg-blue-50">
                      <td colSpan={3} className="px-4 py-3 text-sm font-bold text-gray-900 text-right">Total Quotation:</td>
                      <td className="px-4 py-3 text-sm font-bold text-blue-900 text-right">QAR 11,110</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                <div className="text-sm text-yellow-900 mb-2 font-medium">Terms & Conditions:</div>
                <ul className="text-xs text-yellow-800 space-y-1 list-disc list-inside">
                  <li>Quotation valid for 15 days from date of issue</li>
                  <li>Prices subject to change based on carrier rate fluctuations</li>
                  <li>Payment terms: 30 days credit as per agreement</li>
                  <li>Customs duties and taxes are excluded and payable by customer</li>
                  <li>Insurance subject to customer approval and cargo declaration</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => onNavigate("form", "freight", "Export-Job", "new")}>
                  Convert to Job
                </Button>
                <Button variant="default" className="flex-1">
                  <Send className="w-4 h-4 mr-2" />
                  Send Quotation to Customer
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
