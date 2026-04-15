import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { FileText, ArrowLeft, Save, X } from "lucide-react";
import { properties, propertyUnits } from "../../lib/realEstateData";

interface LeaseContractFormProps {
  propertyId?: string;
  unitId?: string;
  leaseId?: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
  onClose?: () => void;
}

export function LeaseContractForm({ propertyId, unitId, leaseId, onNavigate, onClose }: LeaseContractFormProps) {
  const [formData, setFormData] = useState({
    contractNo: `LC-2025-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`,
    propertyId: propertyId || "",
    unitId: unitId || "",
    tenantName: "",
    tenantCompany: "",
    tenantContact: "",
    tenantEmail: "",
    leaseStart: "",
    leaseEnd: "",
    leaseDuration: "12",
    monthlyRent: "",
    securityDeposit: "",
    utilitiesIncluded: "no",
    paymentTerms: "monthly",
    specialTerms: "",
    status: "pending",
  });

  const selectedProperty = properties.find(p => p.id === formData.propertyId);
  const availableUnits = propertyUnits.filter(u => 
    u.propertyId === formData.propertyId && u.status === "Available"
  );
  const selectedUnit = propertyUnits.find(u => u.id === formData.unitId);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      
      // Auto-calculate security deposit (1 month rent)
      if (field === "monthlyRent" && value) {
        updated.securityDeposit = value;
      }
      
      // Auto-set monthly rent from selected unit
      if (field === "unitId" && value) {
        const unit = propertyUnits.find(u => u.id === value);
        if (unit) {
          updated.monthlyRent = unit.ratePerMonth.toString();
          updated.securityDeposit = unit.ratePerMonth.toString();
        }
      }
      
      // Calculate lease end date
      if (field === "leaseStart" || field === "leaseDuration") {
        if (updated.leaseStart && updated.leaseDuration) {
          const startDate = new Date(updated.leaseStart);
          const months = parseInt(updated.leaseDuration);
          const endDate = new Date(startDate.setMonth(startDate.getMonth() + months));
          updated.leaseEnd = endDate.toISOString().split('T')[0];
        }
      }
      
      return updated;
    });
  };

  const handleSubmit = () => {
    // In a real app, this would save to database
    alert(`Lease Contract ${formData.contractNo} created successfully!\n\nTenant: ${formData.tenantName}\nProperty: ${selectedProperty?.propertyName}\nUnit: ${selectedUnit?.unitCode}\nMonthly Rent: QAR ${formData.monthlyRent}`);
    if (onClose) {
      onClose();
    } else {
      onNavigate("list", "real-estate", "Lease Contract");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">Create Lease Contract</h1>
            <p className="text-gray-600">{formData.contractNo}</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => onClose ? onClose() : onNavigate("workspace", "real-estate")}
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button 
              className="bg-green-600 hover:bg-green-700"
              onClick={handleSubmit}
              disabled={!formData.propertyId || !formData.unitId || !formData.tenantName || !formData.leaseStart}
            >
              <Save className="w-4 h-4 mr-2" />
              Create Lease
            </Button>
          </div>
        </div>

        <Badge className="bg-yellow-100 text-yellow-800">
          <FileText className="w-4 h-4 mr-1" />
          Pending
        </Badge>
      </div>

      {/* Form Content */}
      <div className="grid grid-cols-2 gap-6">
        {/* Property & Unit Selection */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Property & Unit Details</h3>
          <div className="space-y-4">
            <div>
              <Label>Property</Label>
              <Select value={formData.propertyId} onValueChange={(val) => handleChange("propertyId", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select property" />
                </SelectTrigger>
                <SelectContent>
                  {properties.map(property => (
                    <SelectItem key={property.id} value={property.id}>
                      {property.propertyCode} - {property.propertyName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedProperty && (
                <div className="mt-2 text-sm text-gray-600">
                  {selectedProperty.location} | {selectedProperty.availableUnits} units available
                </div>
              )}
            </div>

            <div>
              <Label>Unit</Label>
              <Select 
                value={formData.unitId} 
                onValueChange={(val) => handleChange("unitId", val)}
                disabled={!formData.propertyId}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  {availableUnits.length > 0 ? (
                    availableUnits.map(unit => (
                      <SelectItem key={unit.id} value={unit.id}>
                        {unit.unitCode} - {unit.unitType} ({unit.area} sqm) - QAR {unit.ratePerMonth}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>No available units</SelectItem>
                  )}
                </SelectContent>
              </Select>
              {selectedUnit && (
                <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm text-gray-900">{selectedUnit.unitType}</div>
                  <div className="text-sm text-gray-600">
                    {selectedUnit.floor} | {selectedUnit.area} sqm | QAR {selectedUnit.ratePerMonth}/month
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Tenant Information */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Tenant Information</h3>
          <div className="space-y-4">
            <div>
              <Label>Tenant Name *</Label>
              <Input
                value={formData.tenantName}
                onChange={(e) => handleChange("tenantName", e.target.value)}
                placeholder="Enter tenant name"
              />
            </div>

            <div>
              <Label>Company Name</Label>
              <Input
                value={formData.tenantCompany}
                onChange={(e) => handleChange("tenantCompany", e.target.value)}
                placeholder="Enter company name (optional)"
              />
            </div>

            <div>
              <Label>Contact Number</Label>
              <Input
                value={formData.tenantContact}
                onChange={(e) => handleChange("tenantContact", e.target.value)}
                placeholder="+974 XXXX XXXX"
              />
            </div>

            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                value={formData.tenantEmail}
                onChange={(e) => handleChange("tenantEmail", e.target.value)}
                placeholder="tenant@email.com"
              />
            </div>
          </div>
        </Card>

        {/* Lease Terms */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Lease Terms</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Lease Start Date *</Label>
                <Input
                  type="date"
                  value={formData.leaseStart}
                  onChange={(e) => handleChange("leaseStart", e.target.value)}
                />
              </div>

              <div>
                <Label>Lease Duration (months)</Label>
                <Select value={formData.leaseDuration} onValueChange={(val) => handleChange("leaseDuration", val)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6">6 months</SelectItem>
                    <SelectItem value="12">12 months (1 year)</SelectItem>
                    <SelectItem value="24">24 months (2 years)</SelectItem>
                    <SelectItem value="36">36 months (3 years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Lease End Date</Label>
              <Input
                type="date"
                value={formData.leaseEnd}
                readOnly
                className="bg-gray-50"
              />
            </div>

            <div>
              <Label>Payment Terms</Label>
              <Select value={formData.paymentTerms} onValueChange={(val) => handleChange("paymentTerms", val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly in advance</SelectItem>
                  <SelectItem value="quarterly">Quarterly in advance</SelectItem>
                  <SelectItem value="semi-annual">Semi-annual in advance</SelectItem>
                  <SelectItem value="annual">Annual in advance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="utilities"
                checked={formData.utilitiesIncluded === "yes"}
                onChange={(e) => handleChange("utilitiesIncluded", e.target.checked ? "yes" : "no")}
                className="w-4 h-4"
              />
              <Label htmlFor="utilities" className="cursor-pointer">
                Utilities Included (Water & Electricity)
              </Label>
            </div>
          </div>
        </Card>

        {/* Financial Terms */}
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Financial Terms</h3>
          <div className="space-y-4">
            <div>
              <Label>Monthly Rent (QAR) *</Label>
              <Input
                type="number"
                value={formData.monthlyRent}
                onChange={(e) => handleChange("monthlyRent", e.target.value)}
                placeholder="0"
              />
            </div>

            <div>
              <Label>Security Deposit (QAR)</Label>
              <Input
                type="number"
                value={formData.securityDeposit}
                onChange={(e) => handleChange("securityDeposit", e.target.value)}
                placeholder="0"
              />
              <div className="mt-1 text-sm text-gray-500">
                Typically 1 month rent
              </div>
            </div>

            {formData.monthlyRent && formData.leaseDuration && (
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Total Contract Value</div>
                <div className="text-2xl text-gray-900">
                  QAR {(parseFloat(formData.monthlyRent) * parseInt(formData.leaseDuration)).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {formData.leaseDuration} months × QAR {parseFloat(formData.monthlyRent).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Special Terms */}
        <Card className="p-6 col-span-2">
          <h3 className="text-gray-900 mb-4">Special Terms & Conditions</h3>
          <Textarea
            value={formData.specialTerms}
            onChange={(e) => handleChange("specialTerms", e.target.value)}
            placeholder="Enter any special terms, conditions, or notes..."
            className="min-h-[120px]"
          />
        </Card>
      </div>
    </div>
  );
}
