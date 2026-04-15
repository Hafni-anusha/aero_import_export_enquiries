import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { ArrowLeft, Save, X, Ship, Plane, Truck, FileText, AlertCircle, DollarSign } from "lucide-react";

interface JIPFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function JIPForm({ docId, onNavigate }: JIPFormProps) {
  const isNew = docId === "new";
  const [formData, setFormData] = useState({
    // Basic Information
    id: isNew ? "" : docId || "",
    customerName: "",
    customerType: "Credit",
    contactPerson: "",
    contactPhone: "",
    contactEmail: "",
    
    // Job Routing
    jobSource: "Direct",
    originatingDepartment: "",
    responsibleExecutive: "",
    originatingCompany: "",
    
    // Clearance Details
    clearanceMode: "Sea",
    gateway: "",
    clearanceType: "Normal",
    jobColor: "Green",
    
    // Shipment Information
    shipper: "",
    consignee: "",
    blNumber: "",
    invoiceNumber: "",
    eta: "",
    etaTime: "",
    
    // Cargo Details
    cargoDescription: "",
    hsCode: "",
    numberOfPackages: "",
    grossWeight: "",
    netWeight: "",
    volume: "",
    cargoValue: "",
    currency: "QAR",
    
    // Special Flags
    isTemporary: false,
    isEOC: false,
    isFreeZone: false,
    
    // Temporary Import Details
    depositType: "",
    guaranteeAmount: "",
    reExportDeadline: "",
    
    // Financial
    estimatedDuty: "",
    estimatedHandling: "",
    estimatedTotal: "",
    performaGenerated: false,
    
    // Documents
    documentsReceived: false,
    documentsList: "",
    
    // Status
    status: "JIP Created",
    convertedToJob: false,
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${isNew ? "Creating" : "Updating"} JIP: ${formData.id || "New JIP"}`);
    onNavigate("list", "customs-import", "JIP");
  };

  const handleConvertToJob = () => {
    alert("Converting JIP to Import Job: " + docId);
    if (formData.clearanceMode === "Sea") {
      onNavigate("form", "customs-import", "Import-Job-Sea", "new");
    } else if (formData.clearanceMode === "Air") {
      onNavigate("form", "customs-import", "Import-Job-Air", "new");
    } else {
      onNavigate("form", "customs-import", "Import-Job-Land", "new");
    }
  };

  const getModeIcon = () => {
    switch (formData.clearanceMode) {
      case "Sea": return Ship;
      case "Air": return Plane;
      case "Land": return Truck;
      default: return FileText;
    }
  };

  const ModeIcon = getModeIcon();

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("list", "customs-import", "JIP")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New JIP (Job in Progress)" : `JIP ${docId}`}
            </h1>
            <p className="text-gray-500 text-sm">Import Pre-Alert Management</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "customs-import", "JIP")}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Save className="w-4 h-4 mr-2" />
            Save JIP
          </Button>
          {!isNew && !formData.convertedToJob && (
            <Button onClick={handleConvertToJob} className="bg-green-600 hover:bg-green-700">
              Convert to Job
            </Button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Customer Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Customer Name *</Label>
                  <Input
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="Al Jazeera Trading Co"
                  />
                </div>
                <div>
                  <Label>Customer Type *</Label>
                  <Select value={formData.customerType} onValueChange={(value) => setFormData({ ...formData, customerType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Credit">Credit Customer</SelectItem>
                      <SelectItem value="Direct Payment">Direct Payment Customer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Contact Person</Label>
                  <Input
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    placeholder="Ahmed Al-Thani"
                  />
                </div>
                <div>
                  <Label>Contact Phone</Label>
                  <Input
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    placeholder="+974-5555-1234"
                  />
                </div>
                <div className="col-span-2">
                  <Label>Contact Email</Label>
                  <Input
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    placeholder="contact@customer.qa"
                  />
                </div>
              </div>
            </Card>

            {/* Job Routing & Source */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Job Routing & Source</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Job Source *</Label>
                  <Select value={formData.jobSource} onValueChange={(value) => setFormData({ ...formData, jobSource: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Direct">Direct (Clearance Team)</SelectItem>
                      <SelectItem value="Sales">Routed from Sales</SelectItem>
                      <SelectItem value="Transport">Routed from Transport</SelectItem>
                      <SelectItem value="Export">Routed from Export</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Originating Department</Label>
                  <Input
                    value={formData.originatingDepartment}
                    onChange={(e) => setFormData({ ...formData, originatingDepartment: e.target.value })}
                    placeholder="Clearance Department"
                  />
                </div>
                <div>
                  <Label>Responsible Executive</Label>
                  <Input
                    value={formData.responsibleExecutive}
                    onChange={(e) => setFormData({ ...formData, responsibleExecutive: e.target.value })}
                    placeholder="Mohammed Hassan"
                  />
                </div>
                <div>
                  <Label>Originating Company</Label>
                  <Select value={formData.originatingCompany} onValueChange={(value) => setFormData({ ...formData, originatingCompany: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select company" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Aero Freight">Aero Freight</SelectItem>
                      <SelectItem value="Aero Logistics">Aero Logistics</SelectItem>
                      <SelectItem value="Aero Trans">Aero Trans</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Clearance Details */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <ModeIcon className="w-5 h-5 text-blue-600" />
                Clearance Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Clearance Mode *</Label>
                  <Select value={formData.clearanceMode} onValueChange={(value) => setFormData({ ...formData, clearanceMode: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sea">Sea (Hamad Port)</SelectItem>
                      <SelectItem value="Air">Air (HIA Airport)</SelectItem>
                      <SelectItem value="Land">Land (Abu Samra Border)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Gateway *</Label>
                  <Select value={formData.gateway} onValueChange={(value) => setFormData({ ...formData, gateway: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gateway" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.clearanceMode === "Sea" && (
                        <>
                          <SelectItem value="Hamad Port">Hamad Port</SelectItem>
                          <SelectItem value="Mesaieed Port">Mesaieed Port</SelectItem>
                        </>
                      )}
                      {formData.clearanceMode === "Air" && (
                        <>
                          <SelectItem value="HIA">Hamad International Airport</SelectItem>
                          <SelectItem value="Doha Airport">Doha Airport</SelectItem>
                        </>
                      )}
                      {formData.clearanceMode === "Land" && (
                        <SelectItem value="Abu Samra">Abu Samra Border</SelectItem>
                      )}
                      <SelectItem value="Free Zone">Free Zone</SelectItem>
                      <SelectItem value="CFS">CFS (Container Freight Station)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Clearance Type</Label>
                  <Select value={formData.clearanceType} onValueChange={(value) => setFormData({ ...formData, clearanceType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Normal">Normal Import</SelectItem>
                      <SelectItem value="Temporary">Temporary Import</SelectItem>
                      <SelectItem value="EOC">EOC (Exemption)</SelectItem>
                      <SelectItem value="Free Zone">Free Zone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Job Color (Difficulty) *</Label>
                  <Select value={formData.jobColor} onValueChange={(value) => setFormData({ ...formData, jobColor: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Green">Green (Easy)</SelectItem>
                      <SelectItem value="Yellow">Yellow (Moderate)</SelectItem>
                      <SelectItem value="Red">Red (Complex)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Shipment Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Shipment Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Shipper Name</Label>
                  <Input
                    value={formData.shipper}
                    onChange={(e) => setFormData({ ...formData, shipper: e.target.value })}
                    placeholder="ABC Exports Ltd"
                  />
                </div>
                <div>
                  <Label>Consignee Name</Label>
                  <Input
                    value={formData.consignee}
                    onChange={(e) => setFormData({ ...formData, consignee: e.target.value })}
                    placeholder="XYZ Imports Qatar"
                  />
                </div>
                <div>
                  <Label>BL/AWB Number *</Label>
                  <Input
                    value={formData.blNumber}
                    onChange={(e) => setFormData({ ...formData, blNumber: e.target.value })}
                    placeholder="BL-2025-123456"
                  />
                </div>
                <div>
                  <Label>Invoice Number</Label>
                  <Input
                    value={formData.invoiceNumber}
                    onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                    placeholder="INV-2025-7890"
                  />
                </div>
                <div>
                  <Label>ETA (Estimated Time of Arrival) *</Label>
                  <Input
                    type="date"
                    value={formData.eta}
                    onChange={(e) => setFormData({ ...formData, eta: e.target.value })}
                  />
                </div>
                <div>
                  <Label>ETA Time</Label>
                  <Input
                    type="time"
                    value={formData.etaTime}
                    onChange={(e) => setFormData({ ...formData, etaTime: e.target.value })}
                  />
                </div>
              </div>
            </Card>

            {/* Cargo Details */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Cargo Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>Cargo Description *</Label>
                  <Textarea
                    value={formData.cargoDescription}
                    onChange={(e) => setFormData({ ...formData, cargoDescription: e.target.value })}
                    placeholder="Electronics, spare parts, machinery..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label>HS Code</Label>
                  <Input
                    value={formData.hsCode}
                    onChange={(e) => setFormData({ ...formData, hsCode: e.target.value })}
                    placeholder="8517.62.00"
                  />
                </div>
                <div>
                  <Label>Number of Packages</Label>
                  <Input
                    type="number"
                    value={formData.numberOfPackages}
                    onChange={(e) => setFormData({ ...formData, numberOfPackages: e.target.value })}
                    placeholder="50"
                  />
                </div>
                <div>
                  <Label>Gross Weight (kg)</Label>
                  <Input
                    type="number"
                    value={formData.grossWeight}
                    onChange={(e) => setFormData({ ...formData, grossWeight: e.target.value })}
                    placeholder="5000"
                  />
                </div>
                <div>
                  <Label>Net Weight (kg)</Label>
                  <Input
                    type="number"
                    value={formData.netWeight}
                    onChange={(e) => setFormData({ ...formData, netWeight: e.target.value })}
                    placeholder="4500"
                  />
                </div>
                <div>
                  <Label>Volume (CBM)</Label>
                  <Input
                    type="number"
                    value={formData.volume}
                    onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                    placeholder="25.5"
                  />
                </div>
                <div>
                  <Label>Cargo Value</Label>
                  <Input
                    type="number"
                    value={formData.cargoValue}
                    onChange={(e) => setFormData({ ...formData, cargoValue: e.target.value })}
                    placeholder="50000"
                  />
                </div>
                <div>
                  <Label>Currency</Label>
                  <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="QAR">QAR (Qatari Riyal)</SelectItem>
                      <SelectItem value="USD">USD (US Dollar)</SelectItem>
                      <SelectItem value="EUR">EUR (Euro)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Financial Estimates */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-teal-600" />
                Financial Estimates
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Estimated Duty (QAR)</Label>
                  <Input
                    type="number"
                    value={formData.estimatedDuty}
                    onChange={(e) => setFormData({ ...formData, estimatedDuty: e.target.value })}
                    placeholder="2500.00"
                  />
                </div>
                <div>
                  <Label>Estimated Handling (QAR)</Label>
                  <Input
                    type="number"
                    value={formData.estimatedHandling}
                    onChange={(e) => setFormData({ ...formData, estimatedHandling: e.target.value })}
                    placeholder="1500.00"
                  />
                </div>
                <div>
                  <Label>Estimated Total (QAR)</Label>
                  <Input
                    type="number"
                    value={formData.estimatedTotal}
                    onChange={(e) => setFormData({ ...formData, estimatedTotal: e.target.value })}
                    placeholder="4000.00"
                  />
                </div>
              </div>
            </Card>

            {/* Notes */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Additional Notes</h3>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any additional information..."
                rows={4}
              />
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Status Card */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">JIP Status</h4>
              <Badge className="bg-blue-600">{formData.status}</Badge>
              <div className="mt-3 text-xs text-gray-500">
                <p>Created: 3 days before ETA</p>
                <p>Converts to Job at ETA</p>
              </div>
            </Card>

            {/* Job Color Indicator */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Job Difficulty</h4>
              <Badge className={
                formData.jobColor === "Green" ? "bg-green-600" :
                formData.jobColor === "Yellow" ? "bg-yellow-600" :
                "bg-red-600"
              }>
                {formData.jobColor} Job
              </Badge>
              <p className="text-xs text-gray-500 mt-2">
                {formData.jobColor === "Green" && "Easy clearance process"}
                {formData.jobColor === "Yellow" && "Moderate complexity"}
                {formData.jobColor === "Red" && "Complex clearance required"}
              </p>
            </Card>

            {/* Special Flags */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Special Flags</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isTemporary}
                    onChange={(e) => setFormData({ ...formData, isTemporary: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">Temporary Import</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isEOC}
                    onChange={(e) => setFormData({ ...formData, isEOC: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">EOC Job</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFreeZone}
                    onChange={(e) => setFormData({ ...formData, isFreeZone: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">Free Zone</span>
                </label>
              </div>
            </Card>

            {/* Temporary Import Details (if flagged) */}
            {formData.isTemporary && (
              <Card className="p-4 bg-orange-50 border-orange-200">
                <h4 className="text-sm text-gray-900 mb-3">Temporary Import Details</h4>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs">Deposit Type</Label>
                    <Select value={formData.depositType} onValueChange={(value) => setFormData({ ...formData, depositType: value })}>
                      <SelectTrigger className="h-8">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cash">Cash Deposit</SelectItem>
                        <SelectItem value="Guarantee">Bank Guarantee</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">Guarantee Amount (QAR)</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={formData.guaranteeAmount}
                      onChange={(e) => setFormData({ ...formData, guaranteeAmount: e.target.value })}
                      placeholder="5000"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Re-Export Deadline</Label>
                    <Input
                      type="date"
                      className="h-8"
                      value={formData.reExportDeadline}
                      onChange={(e) => setFormData({ ...formData, reExportDeadline: e.target.value })}
                    />
                  </div>
                </div>
              </Card>
            )}

            {/* Document Status */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Document Status</h4>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.documentsReceived}
                  onChange={(e) => setFormData({ ...formData, documentsReceived: e.target.checked })}
                  className="rounded"
                />
                <span className="text-sm text-gray-700">Original Documents Received</span>
              </label>
            </Card>

            {/* Alerts */}
            <Card className="p-4">
              <div className="flex items-start gap-2 p-2 bg-orange-50 rounded border border-orange-200">
                <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                <div>
                  <p className="text-xs text-orange-900">ETA: {formData.eta || "Not Set"}</p>
                  <p className="text-xs text-orange-600 mt-1">Convert to Job 3 days before ETA</p>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Generate Performa Invoice
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Request Credit Approval
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => onNavigate("list", "customs-documents", "Document-Repository")}>
                  <FileText className="w-4 h-4 mr-2" />
                  Upload Documents
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
