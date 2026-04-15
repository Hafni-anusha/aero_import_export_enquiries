import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { ArrowLeft, Save, X, Upload, Calendar, AlertCircle } from "lucide-react";

interface TruckTrailerMasterFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function TruckTrailerMasterForm({ docId, onNavigate }: TruckTrailerMasterFormProps) {
  const isNew = docId === "new";
  const [formData, setFormData] = useState({
    id: isNew ? "" : docId || "",
    type: "Tractor",
    make: "",
    model: "",
    year: "",
    registration: "",
    chassisNumber: "",
    engineNumber: "",
    status: "LIVE",
    pool: "Pool A",
    purchaseType: "Local",
    purchaseDate: "",
    landedCost: "",
    currentMileage: "",
    lastServiceDate: "",
    lastServiceMileage: "",
    nextServiceDue: "",
    // Registration & Insurance
    registrationNumber: "",
    registrationExpiry: "",
    insuranceProvider: "",
    insurancePolicy: "",
    insuranceExpiry: "",
    insuranceGracePeriod: "",
    roadPermitType: "",
    roadPermitExpiry: "",
    // Technical Specifications
    fuelType: "Diesel",
    fuelCapacity: "",
    maxLoadCapacity: "",
    tareWeight: "",
    dimensions: "",
    axleCount: "",
    // Tire Configuration
    tireCount: "",
    tireSize: "",
    // Notes
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${isNew ? "Creating" : "Updating"} Truck/Trailer: ${formData.id || "New Vehicle"}`);
    onNavigate("list", "transport-fleet", "Truck-Trailer-Master");
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("list", "transport-fleet", "Truck-Trailer-Master")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Truck/Trailer" : `Truck/Trailer ${docId}`}
            </h1>
            <p className="text-gray-500 text-sm">Asset Registry and Configuration</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "transport-fleet", "Truck-Trailer-Master")}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Vehicle ID</Label>
                  <Input
                    value={formData.id}
                    onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                    placeholder="TRK-045"
                    disabled={!isNew}
                  />
                </div>
                <div>
                  <Label>Vehicle Type *</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tractor">Tractor Unit</SelectItem>
                      <SelectItem value="Trailer 20ft">Trailer 20ft</SelectItem>
                      <SelectItem value="Trailer 40ft">Trailer 40ft</SelectItem>
                      <SelectItem value="Skeletal 20ft">Skeletal 20ft</SelectItem>
                      <SelectItem value="Skeletal 40ft">Skeletal 40ft</SelectItem>
                      <SelectItem value="Flatbed">Flatbed</SelectItem>
                      <SelectItem value="Lowbed">Lowbed</SelectItem>
                      <SelectItem value="Truck 10T">Truck 10 Ton</SelectItem>
                      <SelectItem value="Truck 7T">Truck 7 Ton</SelectItem>
                      <SelectItem value="Truck 5T">Truck 5 Ton</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Make *</Label>
                  <Input
                    value={formData.make}
                    onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                    placeholder="Volvo, Mercedes, Isuzu"
                  />
                </div>
                <div>
                  <Label>Model *</Label>
                  <Input
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    placeholder="FH16, Actros, FTR"
                  />
                </div>
                <div>
                  <Label>Year of Manufacture *</Label>
                  <Input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2020"
                  />
                </div>
                <div>
                  <Label>Registration Number *</Label>
                  <Input
                    value={formData.registration}
                    onChange={(e) => setFormData({ ...formData, registration: e.target.value })}
                    placeholder="123-456"
                  />
                </div>
                <div>
                  <Label>Chassis Number</Label>
                  <Input
                    value={formData.chassisNumber}
                    onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value })}
                    placeholder="VIN/Chassis Number"
                  />
                </div>
                <div>
                  <Label>Engine Number</Label>
                  <Input
                    value={formData.engineNumber}
                    onChange={(e) => setFormData({ ...formData, engineNumber: e.target.value })}
                    placeholder="Engine Serial Number"
                  />
                </div>
              </div>
            </Card>

            {/* Operational Configuration */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Operational Configuration</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Operational Status *</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LIVE">LIVE - Available</SelectItem>
                      <SelectItem value="REPAIR">REPAIR - In Workshop</SelectItem>
                      <SelectItem value="IDLE">IDLE - Not in Use</SelectItem>
                      <SelectItem value="FOR RENTAL">FOR RENTAL - Rented Out</SelectItem>
                      <SelectItem value="RESERVED">RESERVED - Allocated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Vehicle Pool *</Label>
                  <Select value={formData.pool} onValueChange={(value) => setFormData({ ...formData, pool: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pool A">Pool A - HDV (Heavy Duty)</SelectItem>
                      <SelectItem value="Pool B">Pool B - Trucks</SelectItem>
                      <SelectItem value="Pool C">Pool C - LMV (Light Motor)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Purchase Information */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Purchase Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Purchase Type *</Label>
                  <Select value={formData.purchaseType} onValueChange={(value) => setFormData({ ...formData, purchaseType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Local">Local Purchase (Qatar)</SelectItem>
                      <SelectItem value="Import">Import (International)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Purchase Date</Label>
                  <Input
                    type="date"
                    value={formData.purchaseDate}
                    onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Landed Cost (QAR)</Label>
                  <Input
                    type="number"
                    value={formData.landedCost}
                    onChange={(e) => setFormData({ ...formData, landedCost: e.target.value })}
                    placeholder="Total acquisition cost"
                  />
                </div>
              </div>
            </Card>

            {/* Compliance & Documents */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Compliance & Documents</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Registration Expiry *</Label>
                  <Input
                    type="date"
                    value={formData.registrationExpiry}
                    onChange={(e) => setFormData({ ...formData, registrationExpiry: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Insurance Provider</Label>
                  <Input
                    value={formData.insuranceProvider}
                    onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                    placeholder="Qatar Insurance Company"
                  />
                </div>
                <div>
                  <Label>Insurance Policy Number</Label>
                  <Input
                    value={formData.insurancePolicy}
                    onChange={(e) => setFormData({ ...formData, insurancePolicy: e.target.value })}
                    placeholder="QIC-2025-12345"
                  />
                </div>
                <div>
                  <Label>Insurance Expiry *</Label>
                  <Input
                    type="date"
                    value={formData.insuranceExpiry}
                    onChange={(e) => setFormData({ ...formData, insuranceExpiry: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Insurance Grace Period (End Date)</Label>
                  <Input
                    type="date"
                    value={formData.insuranceGracePeriod}
                    onChange={(e) => setFormData({ ...formData, insuranceGracePeriod: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Road Permit Type</Label>
                  <Select value={formData.roadPermitType} onValueChange={(value) => setFormData({ ...formData, roadPermitType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select permit type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Domestic">Domestic Only</SelectItem>
                      <SelectItem value="International">International (GCC)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Road Permit Expiry</Label>
                  <Input
                    type="date"
                    value={formData.roadPermitExpiry}
                    onChange={(e) => setFormData({ ...formData, roadPermitExpiry: e.target.value })}
                  />
                </div>
              </div>
            </Card>

            {/* Technical Specifications */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Technical Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Fuel Type</Label>
                  <Select value={formData.fuelType} onValueChange={(value) => setFormData({ ...formData, fuelType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Diesel">Diesel</SelectItem>
                      <SelectItem value="Petrol">Petrol</SelectItem>
                      <SelectItem value="CNG">CNG</SelectItem>
                      <SelectItem value="Electric">Electric</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Fuel Capacity (Liters)</Label>
                  <Input
                    type="number"
                    value={formData.fuelCapacity}
                    onChange={(e) => setFormData({ ...formData, fuelCapacity: e.target.value })}
                    placeholder="400"
                  />
                </div>
                <div>
                  <Label>Max Load Capacity (Tons)</Label>
                  <Input
                    type="number"
                    value={formData.maxLoadCapacity}
                    onChange={(e) => setFormData({ ...formData, maxLoadCapacity: e.target.value })}
                    placeholder="30"
                  />
                </div>
                <div>
                  <Label>Tare Weight (Tons)</Label>
                  <Input
                    type="number"
                    value={formData.tareWeight}
                    onChange={(e) => setFormData({ ...formData, tareWeight: e.target.value })}
                    placeholder="8.5"
                  />
                </div>
                <div>
                  <Label>Dimensions (L x W x H)</Label>
                  <Input
                    value={formData.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    placeholder="12m x 2.5m x 4m"
                  />
                </div>
                <div>
                  <Label>Axle Count</Label>
                  <Input
                    type="number"
                    value={formData.axleCount}
                    onChange={(e) => setFormData({ ...formData, axleCount: e.target.value })}
                    placeholder="3"
                  />
                </div>
                <div>
                  <Label>Tire Count</Label>
                  <Input
                    type="number"
                    value={formData.tireCount}
                    onChange={(e) => setFormData({ ...formData, tireCount: e.target.value })}
                    placeholder="6"
                  />
                </div>
                <div>
                  <Label>Tire Size Specification</Label>
                  <Input
                    value={formData.tireSize}
                    onChange={(e) => setFormData({ ...formData, tireSize: e.target.value })}
                    placeholder="315/80R22.5"
                  />
                </div>
              </div>
            </Card>

            {/* Maintenance Tracking */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Maintenance Tracking</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Current Mileage (km)</Label>
                  <Input
                    type="number"
                    value={formData.currentMileage}
                    onChange={(e) => setFormData({ ...formData, currentMileage: e.target.value })}
                    placeholder="245000"
                  />
                </div>
                <div>
                  <Label>Last Service Date</Label>
                  <Input
                    type="date"
                    value={formData.lastServiceDate}
                    onChange={(e) => setFormData({ ...formData, lastServiceDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Last Service Mileage (km)</Label>
                  <Input
                    type="number"
                    value={formData.lastServiceMileage}
                    onChange={(e) => setFormData({ ...formData, lastServiceMileage: e.target.value })}
                    placeholder="240000"
                  />
                </div>
                <div>
                  <Label>Next Service Due Date</Label>
                  <Input
                    type="date"
                    value={formData.nextServiceDue}
                    onChange={(e) => setFormData({ ...formData, nextServiceDue: e.target.value })}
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
                placeholder="Any additional information about this vehicle..."
                rows={4}
              />
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Status Card */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Current Status</h4>
              <Badge className={
                formData.status === "LIVE" ? "bg-green-600" :
                formData.status === "REPAIR" ? "bg-orange-600" :
                formData.status === "IDLE" ? "bg-gray-600" :
                "bg-blue-600"
              }>
                {formData.status}
              </Badge>
            </Card>

            {/* Compliance Alerts */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Compliance Alerts</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2 p-2 bg-red-50 rounded border border-red-200">
                  <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-red-900">Registration expires in 30 days</p>
                    <p className="text-xs text-red-600 mt-1">Action required</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Maintenance
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Documents
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => onNavigate("list", "transport-fleet", "Tire-Management")}
                >
                  View Tire History
                </Button>
              </div>
            </Card>

            {/* Documents */}
            <Card className="p-4">
              <h4 className="text-sm text-gray-600 mb-3">Documents</h4>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Registration
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Insurance
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Road Permit
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
