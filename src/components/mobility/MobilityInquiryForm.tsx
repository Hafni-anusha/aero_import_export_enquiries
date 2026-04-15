import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft, 
  Save, 
  Package,
  Calendar,
  MapPin,
  User,
  Phone,
  Mail,
  FileText,
  Ship,
  Plane,
  Home,
  ClipboardList,
  DollarSign
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface MobilityInquiryFormProps {
  inquiryId: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function MobilityInquiryForm({ inquiryId, onNavigate }: MobilityInquiryFormProps) {
  const isNew = inquiryId === "new";
  
  const [formData, setFormData] = useState({
    // Customer Information
    customerName: "",
    contactPerson: "",
    email: "",
    phone: "",
    
    // Inquiry Details
    inquiryDate: new Date().toISOString().split('T')[0],
    serviceType: "Export",
    shipmentMode: "Air",
    
    // Origin & Destination
    originCountry: "Qatar",
    originCity: "Doha",
    originAddress: "",
    
    destinationCountry: "",
    destinationCity: "",
    destinationAddress: "",
    
    // Shipment Details
    moveType: "Full HHG",
    estimatedVolume: "",
    volumeUnit: "CBM",
    numberOfRooms: "",
    
    // Services Required
    requiresSurvey: true,
    requiresPacking: true,
    requiresUnpacking: false,
    requiresStorage: false,
    storageDuration: "",
    requiresInsurance: true,
    insuranceValue: "",
    
    // Special Requirements
    fragileCargo: false,
    highValueItems: false,
    specialHandling: "",
    
    // Dates
    preferredSurveyDate: "",
    preferredMoveDate: "",
    requiredDeliveryDate: "",
    
    // Additional Information
    remarks: "",
    referenceNumber: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.customerName) {
      toast.error("Please enter customer name");
      return;
    }
    
    if (!formData.contactPerson) {
      toast.error("Please enter contact person");
      return;
    }
    
    if (!formData.email) {
      toast.error("Please enter email address");
      return;
    }
    
    if (!formData.phone) {
      toast.error("Please enter phone number");
      return;
    }
    
    if (!formData.destinationCountry || !formData.destinationCity) {
      toast.error("Please enter destination details");
      return;
    }

    // Success
    const inquiryNumber = isNew ? `MOB-INQ-${Date.now().toString().slice(-6)}` : inquiryId;
    toast.success(isNew ? `Mobility inquiry ${inquiryNumber} created successfully!` : `Inquiry ${inquiryId} updated successfully!`);
    
    // Navigate back to mobility workspace
    setTimeout(() => {
      onNavigate("workspace", "mobility");
    }, 1500);
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("workspace", "mobility")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Mobility
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Mobility Inquiry" : `Mobility Inquiry ${inquiryId}`}
            </h1>
            <p className="text-gray-600">Personal Effects & Household Goods Relocation</p>
          </div>
        </div>
        <Badge className="bg-purple-600">
          {formData.serviceType} - {formData.shipmentMode}
        </Badge>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Customer Information */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Customer Information</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Customer Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => handleChange("customerName", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  placeholder="Enter customer name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Contact Person <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.contactPerson}
                  onChange={(e) => handleChange("contactPerson", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  placeholder="Enter contact person"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="email@example.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="+974 XXXX XXXX"
                    required
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Inquiry Type */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ClipboardList className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Inquiry Type</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Service Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => handleChange("serviceType", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  required
                >
                  <option value="Export">Export (From Qatar)</option>
                  <option value="Import">Import (To Qatar)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Shipment Mode <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.shipmentMode}
                  onChange={(e) => handleChange("shipmentMode", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  required
                >
                  <option value="Air">Air Freight</option>
                  <option value="Sea">Sea Freight (FCL)</option>
                  <option value="Sea-LCL">Sea Freight (LCL)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Move Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.moveType}
                  onChange={(e) => handleChange("moveType", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  required
                >
                  <option value="Full HHG">Full Household Goods</option>
                  <option value="Partial HHG">Partial Household Goods</option>
                  <option value="Personal Effects">Personal Effects Only</option>
                  <option value="Office Move">Office Move</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Origin & Destination */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Origin & Destination</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {/* Origin */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-900">Origin (From)</h3>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Country</label>
                  <input
                    type="text"
                    value={formData.originCountry}
                    onChange={(e) => handleChange("originCountry", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    value={formData.originCity}
                    onChange={(e) => handleChange("originCity", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Address</label>
                  <textarea
                    value={formData.originAddress}
                    onChange={(e) => handleChange("originAddress", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    rows={3}
                    placeholder="Full origin address"
                  />
                </div>
              </div>
              
              {/* Destination */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-900">Destination (To)</h3>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.destinationCountry}
                    onChange={(e) => handleChange("destinationCountry", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.destinationCity}
                    onChange={(e) => handleChange("destinationCity", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Address</label>
                  <textarea
                    value={formData.destinationAddress}
                    onChange={(e) => handleChange("destinationAddress", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    rows={3}
                    placeholder="Full destination address"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Shipment Details */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Shipment Details</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Estimated Volume</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={formData.estimatedVolume}
                    onChange={(e) => handleChange("estimatedVolume", e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="0"
                  />
                  <select
                    value={formData.volumeUnit}
                    onChange={(e) => handleChange("volumeUnit", e.target.value)}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  >
                    <option value="CBM">CBM</option>
                    <option value="CFT">CFT</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Number of Rooms</label>
                <input
                  type="number"
                  value={formData.numberOfRooms}
                  onChange={(e) => handleChange("numberOfRooms", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  placeholder="Bedroom + Living + Kitchen"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Insurance Value (QAR)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="number"
                    value={formData.insuranceValue}
                    onChange={(e) => handleChange("insuranceValue", e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="Declared value"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Services Required */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ClipboardList className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Services Required</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="requiresSurvey"
                    checked={formData.requiresSurvey}
                    onChange={(e) => handleChange("requiresSurvey", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="requiresSurvey" className="text-sm text-gray-900">
                    Pre-Move Survey (Recommended)
                  </label>
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="requiresPacking"
                    checked={formData.requiresPacking}
                    onChange={(e) => handleChange("requiresPacking", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="requiresPacking" className="text-sm text-gray-900">
                    Professional Packing Services (Mandatory for Export)
                  </label>
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="requiresUnpacking"
                    checked={formData.requiresUnpacking}
                    onChange={(e) => handleChange("requiresUnpacking", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="requiresUnpacking" className="text-sm text-gray-900">
                    Unpacking & Installation at Destination
                  </label>
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="requiresInsurance"
                    checked={formData.requiresInsurance}
                    onChange={(e) => handleChange("requiresInsurance", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="requiresInsurance" className="text-sm text-gray-900">
                    Comprehensive Insurance Coverage
                  </label>
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="requiresStorage"
                    checked={formData.requiresStorage}
                    onChange={(e) => handleChange("requiresStorage", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="requiresStorage" className="text-sm text-gray-900">
                    Temporary Storage Required
                  </label>
                </div>
                
                {formData.requiresStorage && (
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Storage Duration (Days)</label>
                    <input
                      type="number"
                      value={formData.storageDuration}
                      onChange={(e) => handleChange("storageDuration", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="Number of days"
                    />
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Special Requirements */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Special Requirements</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="fragileCargo"
                    checked={formData.fragileCargo}
                    onChange={(e) => handleChange("fragileCargo", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="fragileCargo" className="text-sm text-gray-900">
                    Fragile Items (Artwork, Glassware, etc.)
                  </label>
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="highValueItems"
                    checked={formData.highValueItems}
                    onChange={(e) => handleChange("highValueItems", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="highValueItems" className="text-sm text-gray-900">
                    High-Value Items (Jewelry, Electronics, etc.)
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Special Handling Instructions</label>
                <textarea
                  value={formData.specialHandling}
                  onChange={(e) => handleChange("specialHandling", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  rows={3}
                  placeholder="Any special instructions for handling, packing, or transportation"
                />
              </div>
            </div>
          </Card>

          {/* Important Dates */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Important Dates</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Preferred Survey Date</label>
                <input
                  type="date"
                  value={formData.preferredSurveyDate}
                  onChange={(e) => handleChange("preferredSurveyDate", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Preferred Move Date</label>
                <input
                  type="date"
                  value={formData.preferredMoveDate}
                  onChange={(e) => handleChange("preferredMoveDate", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Required Delivery Date</label>
                <input
                  type="date"
                  value={formData.requiredDeliveryDate}
                  onChange={(e) => handleChange("requiredDeliveryDate", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>
            </div>
          </Card>

          {/* Additional Information */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-purple-600" />
              <h2 className="text-gray-900">Additional Information</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Reference Number (Optional)</label>
                <input
                  type="text"
                  value={formData.referenceNumber}
                  onChange={(e) => handleChange("referenceNumber", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  placeholder="Customer reference or PO number"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Remarks</label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => handleChange("remarks", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  rows={4}
                  placeholder="Any additional information or special requests"
                />
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onNavigate("workspace", "mobility")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Save className="w-4 h-4 mr-2" />
              {isNew ? "Create Inquiry" : "Update Inquiry"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
