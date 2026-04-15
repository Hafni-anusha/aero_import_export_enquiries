import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { ArrowLeft, Save, X, MapPin, Package, Truck } from "lucide-react";

interface TripInquiryFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function TripInquiryForm({ docId, onNavigate }: TripInquiryFormProps) {
  const isNew = docId === "new";
  const [formData, setFormData] = useState({
    id: isNew ? "" : docId || "",
    customerType: "Direct",
    customerName: "",
    contactPerson: "",
    contactPhone: "",
    tripType: "Local",
    loadType: "Container 40ft",
    cargoDescription: "",
    cargoWeight: "",
    cargoDimensions: "",
    specialRequirements: "",
    pickupLocation: "",
    pickupDate: "",
    pickupTime: "",
    deliveryLocation: "",
    deliveryDate: "",
    deliveryTime: "",
    priority: "Normal",
    status: "Pending Assessment",
    estimatedCost: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${isNew ? "Creating" : "Updating"} Trip Inquiry: ${formData.id || "New Inquiry"}`);
    onNavigate("list", "transport-trips", "Trip-Inquiry");
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("list", "transport-trips", "Trip-Inquiry")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Trip Inquiry" : `Trip Inquiry ${docId}`}
            </h1>
            <p className="text-gray-500 text-sm">Transport Request Assessment</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "transport-trips", "Trip-Inquiry")}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          {!isNew && (
            <Button onClick={() => {
              alert("Creating Trip from Inquiry: " + docId);
              onNavigate("form", "transport-trips", "Trip", "new");
            }}>
              Create Trip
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
                  <Label>Customer Type *</Label>
                  <Select value={formData.customerType} onValueChange={(value) => setFormData({ ...formData, customerType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Direct">Direct Customer</SelectItem>
                      <SelectItem value="Intercompany">Intercompany</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Customer Name *</Label>
                  <Input
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="Al Jazeera Trading"
                  />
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
              </div>
            </Card>

            {/* Trip Details */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Trip Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Trip Type *</Label>
                  <Select value={formData.tripType} onValueChange={(value) => setFormData({ ...formData, tripType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Local">Local (Domestic)</SelectItem>
                      <SelectItem value="International">International (Cross-border)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Load Type *</Label>
                  <Select value={formData.loadType} onValueChange={(value) => setFormData({ ...formData, loadType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Container 20ft">Container 20ft</SelectItem>
                      <SelectItem value="Container 40ft">Container 40ft</SelectItem>
                      <SelectItem value="Loose Cargo">Loose Cargo</SelectItem>
                      <SelectItem value="Palletized">Palletized Cargo</SelectItem>
                      <SelectItem value="Refrigerated">Refrigerated Cargo</SelectItem>
                      <SelectItem value="Hazardous">Hazardous Materials</SelectItem>
                      <SelectItem value="Oversized">Oversized/Heavy Cargo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2">
                  <Label>Cargo Description *</Label>
                  <Textarea
                    value={formData.cargoDescription}
                    onChange={(e) => setFormData({ ...formData, cargoDescription: e.target.value })}
                    placeholder="Detailed description of cargo..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Cargo Weight (kg) *</Label>
                  <Input
                    type="number"
                    value={formData.cargoWeight}
                    onChange={(e) => setFormData({ ...formData, cargoWeight: e.target.value })}
                    placeholder="5000"
                  />
                </div>
                <div>
                  <Label>Cargo Dimensions (L x W x H)</Label>
                  <Input
                    value={formData.cargoDimensions}
                    onChange={(e) => setFormData({ ...formData, cargoDimensions: e.target.value })}
                    placeholder="12m x 2.5m x 2.8m"
                  />
                </div>
                <div className="col-span-2">
                  <Label>Special Requirements</Label>
                  <Textarea
                    value={formData.specialRequirements}
                    onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                    placeholder="Temperature control, special handling, etc..."
                    rows={2}
                  />
                </div>
              </div>
            </Card>

            {/* Pickup & Delivery Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Pickup & Delivery Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>Pickup Location *</Label>
                  <Input
                    value={formData.pickupLocation}
                    onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    placeholder="Hamad Port, Gate 3"
                  />
                </div>
                <div>
                  <Label>Pickup Date *</Label>
                  <Input
                    type="date"
                    value={formData.pickupDate}
                    onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Pickup Time</Label>
                  <Input
                    type="time"
                    value={formData.pickupTime}
                    onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                  />
                </div>
                <div className="col-span-2">
                  <Label>Delivery Location *</Label>
                  <Input
                    value={formData.deliveryLocation}
                    onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
                    placeholder="Industrial Area, Zone 45"
                  />
                </div>
                <div>
                  <Label>Delivery Date *</Label>
                  <Input
                    type="date"
                    value={formData.deliveryDate}
                    onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Delivery Time</Label>
                  <Input
                    type="time"
                    value={formData.deliveryTime}
                    onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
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
              <h4 className="text-sm text-gray-600 mb-3">Inquiry Status</h4>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending Assessment">Pending Assessment</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Assessed">Assessed</SelectItem>
                  <SelectItem value="Quoted">Quoted</SelectItem>
                  <SelectItem value="Trip Created">Trip Created</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Badge className="mt-3" variant={
                formData.status === "Trip Created" ? "default" :
                formData.status === "Quoted" ? "secondary" :
                "outline"
              }>
                {formData.status}
              </Badge>
            </Card>

            {/* Priority */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Priority</h4>
              <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Urgent">Urgent</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </Card>

            {/* Cost Estimate */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Cost Estimate</h4>
              <div>
                <Label>Estimated Cost (QAR)</Label>
                <Input
                  type="number"
                  value={formData.estimatedCost}
                  onChange={(e) => setFormData({ ...formData, estimatedCost: e.target.value })}
                  placeholder="2500.00"
                />
              </div>
            </Card>

            {/* Vehicle Recommendation */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Recommended Vehicle</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-blue-900">Tractor + Trailer 40ft</p>
                    <p className="text-xs text-blue-600">Based on cargo specs</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Check Vehicle Availability
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Calculate Route
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Generate Quotation
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
