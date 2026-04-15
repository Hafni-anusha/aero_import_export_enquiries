import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { ArrowDownToLine, AlertCircle, CheckCircle, Printer } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface GateInFormProps {
  docId?: string | null;
  onNavigate: (view: string, module?: string, docType?: string) => void;
}

export function GateInForm({ docId, onNavigate }: GateInFormProps) {
  const isNew = !docId || docId === "new";
  
  const [formData, setFormData] = useState({
    containerNumber: "",
    liner: "",
    containerType: "Dry Container",
    size: "40ft",
    weight: "",
    zone: "",
    deliveryPaperExpiry: "",
    truckNumber: "",
    driverName: "",
    driverContact: "",
    remarks: "",
    detentionFlag: false,
    inspectionStatus: "Pending",
  });

  const liners = [
    "CMA CGM",
    "MSC (Mediterranean Shipping Company)",
    "Hapag-Lloyd",
    "ONE (Ocean Network Express)",
    "Evergreen Line",
    "COSCO Shipping",
    "Yang Ming Marine Transport",
    "Maersk Line",
  ];

  const containerTypes = [
    "Dry Container",
    "Reefer (Refrigerated)",
    "Open Top",
    "Flat Rack",
    "Tank Container",
    "High Cube",
  ];

  const sizes = ["20ft", "40ft", "40ft HC", "45ft"];

  const zones = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3"];

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Check if delivery paper expiry is in the past
      if (field === "deliveryPaperExpiry" && value) {
        const expiryDate = new Date(value as string);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (expiryDate < today) {
          newData.detentionFlag = true;
        } else {
          newData.detentionFlag = false;
        }
      }
      
      return newData;
    });
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.containerNumber || !formData.liner || !formData.zone || !formData.deliveryPaperExpiry) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.detentionFlag) {
      toast.warning("Container is past free time. Ensure liner approval is obtained before proceeding.");
    }

    // Simulate save
    toast.success("Container Gate-In processed successfully", {
      description: `Container ${formData.containerNumber} accepted into Zone ${formData.zone}`,
    });

    // Print Empty Accept form
    setTimeout(() => {
      toast.info("Generating Empty Accept form for driver...");
    }, 500);

    onNavigate("list", "containeryard", "CY-Gate-In");
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-50 rounded-lg">
            <ArrowDownToLine className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl">Gate In - Container Arrival</h1>
            <p className="text-gray-600">Process empty container arrival and acceptance</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "containeryard", "CY-Gate-In")}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Process Gate In
          </Button>
        </div>
      </div>

      {formData.detentionFlag && (
        <Card className="p-4 mb-6 bg-yellow-50 border-yellow-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="text-yellow-900 mb-1">Detention Alert</h3>
              <p className="text-sm text-yellow-700">
                This container has exceeded its free time (14 days). Detention charges apply. 
                Ensure liner approval is obtained before accepting.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-6">
        {/* Container Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Container Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="containerNumber">
                Container Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="containerNumber"
                placeholder="e.g., MSCU1234567"
                value={formData.containerNumber}
                onChange={(e) => handleChange("containerNumber", e.target.value)}
                className="uppercase"
              />
              <p className="text-sm text-gray-500 mt-1">Unique container identification number</p>
            </div>

            <div>
              <Label htmlFor="liner">
                Liner (Owner) <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.liner} onValueChange={(value) => handleChange("liner", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select shipping line" />
                </SelectTrigger>
                <SelectContent>
                  {liners.map((liner) => (
                    <SelectItem key={liner} value={liner}>
                      {liner}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="containerType">Container Type</Label>
              <Select value={formData.containerType} onValueChange={(value) => handleChange("containerType", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {containerTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="size">Size</Label>
              <Select value={formData.size} onValueChange={(value) => handleChange("size", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="e.g., 2300"
                value={formData.weight}
                onChange={(e) => handleChange("weight", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="zone">
                Storage Zone <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.zone} onValueChange={(value) => handleChange("zone", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select zone" />
                </SelectTrigger>
                <SelectContent>
                  {zones.map((zone) => (
                    <SelectItem key={zone} value={zone}>
                      Zone {zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500 mt-1">Separate 20ft and 40ft containers</p>
            </div>
          </div>
        </Card>

        {/* Delivery Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Delivery Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="deliveryPaperExpiry">
                Delivery Paper Expiry Date <span className="text-red-500">*</span>
              </Label>
              <Input
                id="deliveryPaperExpiry"
                type="date"
                value={formData.deliveryPaperExpiry}
                onChange={(e) => handleChange("deliveryPaperExpiry", e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-1">
                Standard free time: 14 days (3 days for reefers)
              </p>
            </div>

            <div>
              <Label htmlFor="truckNumber">Truck Number</Label>
              <Input
                id="truckNumber"
                placeholder="e.g., QAT-12345"
                value={formData.truckNumber}
                onChange={(e) => handleChange("truckNumber", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="driverName">Driver Name</Label>
              <Input
                id="driverName"
                placeholder="Driver's full name"
                value={formData.driverName}
                onChange={(e) => handleChange("driverName", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="driverContact">Driver Contact</Label>
              <Input
                id="driverContact"
                placeholder="+974 XXXX XXXX"
                value={formData.driverContact}
                onChange={(e) => handleChange("driverContact", e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Inspection Status */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Inspection & Remarks</h2>
          <div className="space-y-4">
            <div>
              <Label>Inspection Status</Label>
              <div className="flex gap-2 mt-2">
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  {formData.inspectionStatus}
                </Badge>
                <span className="text-sm text-gray-600">
                  Container flagged for inspection upon arrival
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="remarks">Gate In Remarks</Label>
              <Textarea
                id="remarks"
                placeholder="Any special notes, observations, or instructions..."
                value={formData.remarks}
                onChange={(e) => handleChange("remarks", e.target.value)}
                rows={4}
              />
            </div>
          </div>
        </Card>

        {/* Summary */}
        <Card className="p-6 bg-gray-50">
          <h3 className="mb-4">Process Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Container will be accepted into:</span>
              <span>Zone {formData.zone || "Not selected"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Inspection queue:</span>
              <span>Automatically added</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Storage charges start:</span>
              <span>
                {formData.liner === "MSC (Mediterranean Shipping Company)" ? "After 60 days" : "After 45 days"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Document generated:</span>
              <span>Empty Accept Form</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
