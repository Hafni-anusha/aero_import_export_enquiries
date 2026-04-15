import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Building2, ArrowLeft, Save, X } from "lucide-react";
import { properties } from "../../lib/realEstateData";

interface PropertyEditFormProps {
  propertyId: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
  onClose?: () => void;
}

export function PropertyEditForm({ propertyId, onNavigate, onClose }: PropertyEditFormProps) {
  const property = properties.find(p => p.id === propertyId);
  
  const [formData, setFormData] = useState({
    propertyCode: property?.propertyCode || "",
    propertyName: property?.propertyName || "",
    propertyType: property?.propertyType || "Commercial",
    category: property?.category || "Office",
    location: property?.location || "",
    zone: property?.zone || "",
    buildingNo: property?.buildingNo || "",
    street: property?.street || "",
    area: property?.area.toString() || "",
    totalUnits: property?.totalUnits.toString() || "",
    floors: property?.floors || "",
    ratePerMonth: property?.ratePerMonth?.toString() || "",
    ratePerSqm: property?.ratePerSqm?.toString() || "",
    status: property?.status || "Available",
    description: property?.description || "",
    mapLink: property?.mapLink || "",
    amenities: property?.amenities?.join(", ") || "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // In a real app, this would save to database
    alert(`Property ${formData.propertyCode} updated successfully!\n\nProperty: ${formData.propertyName}\nType: ${formData.propertyType}\nLocation: ${formData.location}`);
    if (onClose) {
      onClose();
    } else {
      onNavigate("form", "real-estate", "Property", propertyId);
    }
  };

  if (!property) {
    return (
      <div className="p-6">
        <Card className="p-8 text-center">
          <p className="text-gray-600">Property not found</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">Edit Property</h1>
            <p className="text-gray-600">{formData.propertyCode}</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => onClose ? onClose() : onNavigate("form", "real-estate", "Property", propertyId)}
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleSubmit}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        <Badge className="bg-blue-100 text-blue-800">
          <Building2 className="w-4 h-4 mr-1" />
          Editing
        </Badge>
      </div>

      {/* Form Content */}
      <div className="grid grid-cols-2 gap-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <Label>Property Code</Label>
              <Input
                value={formData.propertyCode}
                onChange={(e) => handleChange("propertyCode", e.target.value)}
                placeholder="e.g., WLP-001"
              />
            </div>

            <div>
              <Label>Property Name</Label>
              <Input
                value={formData.propertyName}
                onChange={(e) => handleChange("propertyName", e.target.value)}
                placeholder="Enter property name"
              />
            </div>

            <div>
              <Label>Property Type</Label>
              <Select value={formData.propertyType} onValueChange={(val) => handleChange("propertyType", val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                  <SelectItem value="Residential">Residential</SelectItem>
                  <SelectItem value="Industrial">Industrial</SelectItem>
                  <SelectItem value="Mixed-Use">Mixed-Use</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Category</Label>
              <Select value={formData.category} onValueChange={(val) => handleChange("category", val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Office">Office</SelectItem>
                  <SelectItem value="Shop">Shop</SelectItem>
                  <SelectItem value="Accommodation">Accommodation</SelectItem>
                  <SelectItem value="Warehouse">Warehouse</SelectItem>
                  <SelectItem value="Workshop">Workshop</SelectItem>
                  <SelectItem value="Apartment">Apartment</SelectItem>
                  <SelectItem value="Storage">Storage</SelectItem>
                  <SelectItem value="Open Yard">Open Yard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(val) => handleChange("status", val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Occupied">Occupied</SelectItem>
                  <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                  <SelectItem value="Reserved">Reserved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Location Details */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Location Details</h3>
          <div className="space-y-4">
            <div>
              <Label>Location</Label>
              <Input
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="e.g., Wakrah Logistics Park"
              />
            </div>

            <div>
              <Label>Zone</Label>
              <Input
                value={formData.zone}
                onChange={(e) => handleChange("zone", e.target.value)}
                placeholder="e.g., Zone-92"
              />
            </div>

            <div>
              <Label>Building Number</Label>
              <Input
                value={formData.buildingNo}
                onChange={(e) => handleChange("buildingNo", e.target.value)}
                placeholder="e.g., 32"
              />
            </div>

            <div>
              <Label>Street</Label>
              <Input
                value={formData.street}
                onChange={(e) => handleChange("street", e.target.value)}
                placeholder="e.g., Street-54"
              />
            </div>

            <div>
              <Label>Google Maps Link</Label>
              <Input
                value={formData.mapLink}
                onChange={(e) => handleChange("mapLink", e.target.value)}
                placeholder="https://maps.app.goo.gl/..."
              />
            </div>
          </div>
        </Card>

        {/* Property Specifications */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Property Specifications</h3>
          <div className="space-y-4">
            <div>
              <Label>Total Area (sqm)</Label>
              <Input
                type="number"
                value={formData.area}
                onChange={(e) => handleChange("area", e.target.value)}
                placeholder="0"
              />
            </div>

            <div>
              <Label>Total Units</Label>
              <Input
                type="number"
                value={formData.totalUnits}
                onChange={(e) => handleChange("totalUnits", e.target.value)}
                placeholder="0"
              />
            </div>

            <div>
              <Label>Floors</Label>
              <Input
                value={formData.floors}
                onChange={(e) => handleChange("floors", e.target.value)}
                placeholder="e.g., G+2"
              />
            </div>
          </div>
        </Card>

        {/* Pricing */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Pricing</h3>
          <div className="space-y-4">
            <div>
              <Label>Rate Per Month (QAR)</Label>
              <Input
                type="number"
                value={formData.ratePerMonth}
                onChange={(e) => handleChange("ratePerMonth", e.target.value)}
                placeholder="0"
              />
              <div className="mt-1 text-sm text-gray-500">
                Leave 0 if rates vary by unit
              </div>
            </div>

            <div>
              <Label>Rate Per Sqm (QAR)</Label>
              <Input
                type="number"
                value={formData.ratePerSqm}
                onChange={(e) => handleChange("ratePerSqm", e.target.value)}
                placeholder="0"
              />
              <div className="mt-1 text-sm text-gray-500">
                Optional, for industrial properties
              </div>
            </div>

            {formData.ratePerMonth && formData.ratePerMonth !== "0" && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Monthly Rate</div>
                <div className="text-2xl text-gray-900">
                  QAR {parseFloat(formData.ratePerMonth).toLocaleString()}
                </div>
                {formData.ratePerSqm && formData.ratePerSqm !== "0" && (
                  <div className="text-sm text-gray-600 mt-1">
                    QAR {parseFloat(formData.ratePerSqm).toLocaleString()} per sqm
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>

        {/* Description */}
        <Card className="p-6 col-span-2">
          <h3 className="text-gray-900 mb-4">Description</h3>
          <Textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Enter property description..."
            className="min-h-[100px]"
          />
        </Card>

        {/* Amenities */}
        <Card className="p-6 col-span-2">
          <h3 className="text-gray-900 mb-4">Amenities & Features</h3>
          <Textarea
            value={formData.amenities}
            onChange={(e) => handleChange("amenities", e.target.value)}
            placeholder="Enter amenities separated by commas (e.g., Elevator, Split AC, Parking)"
            className="min-h-[80px]"
          />
          <div className="mt-2 text-sm text-gray-500">
            Separate multiple amenities with commas
          </div>
        </Card>
      </div>
    </div>
  );
}
