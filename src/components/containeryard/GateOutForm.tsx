import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { ArrowUpFromLine, CheckCircle, Printer, Search } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface GateOutFormProps {
  docId?: string | null;
  onNavigate: (view: string, module?: string, docType?: string) => void;
}

export function GateOutForm({ docId, onNavigate }: GateOutFormProps) {
  const isNew = !docId || docId === "new";
  
  const [formData, setFormData] = useState({
    containerNumber: "",
    liner: "MSC (Mediterranean Shipping Company)",
    containerType: "Dry Container",
    size: "40ft",
    grade: "A",
    currentZone: "A1",
    dwellTime: "42",
    vehicleNumber: "",
    trailerNumber: "",
    driverName: "",
    driverContact: "",
    deliveryLocation: "",
    sealNumber: "",
    requiresWaterWash: false,
    remarks: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const deliveryLocations = [
    "Qatar Energy - Q-Chem Plant",
    "Qatar Energy - Qapco Plant",
    "Qatar Energy - Qafco Plant",
    "Qatalum",
    "Halliburton",
    "Hamad Port",
    "Mesaieed Industrial Area",
    "Doha Port",
  ];

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSearchContainer = () => {
    if (!searchQuery) {
      toast.error("Please enter a container number to search");
      return;
    }

    // Simulate container search
    toast.success("Container found in system", {
      description: `${searchQuery} - Grade A, Zone A1, 42 days in yard`,
    });

    setFormData({
      ...formData,
      containerNumber: searchQuery,
      liner: "MSC (Mediterranean Shipping Company)",
      containerType: "Dry Container",
      size: "40ft",
      grade: "A",
      currentZone: "A1",
      dwellTime: "42",
    });
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.containerNumber || !formData.vehicleNumber || !formData.driverName || !formData.deliveryLocation) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Check if water wash is required for Qatar Energy
    if (formData.deliveryLocation.includes("Qatar Energy") && formData.grade === "A" && !formData.requiresWaterWash) {
      toast.warning("Water wash recommended for Qatar Energy Grade A containers");
    }

    // Simulate save
    toast.success("Container Gate-Out processed successfully", {
      description: `Container ${formData.containerNumber} released from Zone ${formData.currentZone}`,
    });

    // Generate gate pass
    setTimeout(() => {
      toast.info("Generating Gate Pass for driver...");
    }, 500);

    onNavigate("list", "containeryard", "CY-Gate-Out");
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <ArrowUpFromLine className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl">Gate Out - Container Release</h1>
            <p className="text-gray-600">Process container departure for export shipment</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "containeryard", "CY-Gate-Out")}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Process Gate Out
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Container Search */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Find Container</h2>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Enter container number to search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.toUpperCase())}
                className="uppercase"
              />
            </div>
            <Button onClick={handleSearchContainer}>
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
          {formData.containerNumber && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Liner:</span>
                  <div>{formData.liner}</div>
                </div>
                <div>
                  <span className="text-gray-600">Type/Size:</span>
                  <div>{formData.containerType} - {formData.size}</div>
                </div>
                <div>
                  <span className="text-gray-600">Grade:</span>
                  <Badge className="bg-green-600 text-white">{formData.grade}</Badge>
                </div>
                <div>
                  <span className="text-gray-600">Dwell Time:</span>
                  <div>{formData.dwellTime} days (Zone {formData.currentZone})</div>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Vehicle & Driver Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Vehicle & Driver Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="vehicleNumber">
                Vehicle Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="vehicleNumber"
                placeholder="e.g., QAT-12345"
                value={formData.vehicleNumber}
                onChange={(e) => handleChange("vehicleNumber", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="trailerNumber">Trailer Number</Label>
              <Input
                id="trailerNumber"
                placeholder="e.g., TRL-5678"
                value={formData.trailerNumber}
                onChange={(e) => handleChange("trailerNumber", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="driverName">
                Driver Name <span className="text-red-500">*</span>
              </Label>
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

        {/* Delivery Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Delivery Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="deliveryLocation">
                Delivery Location <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.deliveryLocation} onValueChange={(value) => handleChange("deliveryLocation", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent>
                  {deliveryLocations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="sealNumber">Seal Number</Label>
              <Input
                id="sealNumber"
                placeholder="Bottle/Strap seal number"
                value={formData.sealNumber}
                onChange={(e) => handleChange("sealNumber", e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-1">
                Required for Qatalum and sensitive cargo
              </p>
            </div>

            <div className="flex items-center gap-2 pt-6">
              <Checkbox
                id="requiresWaterWash"
                checked={formData.requiresWaterWash}
                onCheckedChange={(checked) => handleChange("requiresWaterWash", checked as boolean)}
              />
              <Label htmlFor="requiresWaterWash" className="cursor-pointer">
                Water Wash Completed
              </Label>
            </div>
          </div>

          {formData.deliveryLocation.includes("Qatar Energy") && formData.grade === "A" && (
            <Card className="mt-4 p-4 bg-blue-50 border-blue-200">
              <div className="text-sm">
                <strong className="text-blue-900">Qatar Energy Requirements:</strong>
                <ul className="list-disc list-inside mt-2 text-blue-700 space-y-1">
                  <li>Grade A containers only (strict cleanliness for melamine cargo)</li>
                  <li>Water wash mandatory before dispatch</li>
                  <li>Q-Chem plant will reject Grade B or C containers</li>
                </ul>
              </div>
            </Card>
          )}
        </Card>

        {/* Remarks */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Release Remarks</h2>
          <Textarea
            placeholder="Any special instructions or notes for gate out..."
            value={formData.remarks}
            onChange={(e) => handleChange("remarks", e.target.value)}
            rows={4}
          />
        </Card>

        {/* Summary */}
        <Card className="p-6 bg-gray-50">
          <h3 className="mb-4">Gate Out Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Container:</span>
              <span>{formData.containerNumber || "Not selected"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Release from:</span>
              <span>Zone {formData.currentZone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total dwell time:</span>
              <span>{formData.dwellTime} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Destination:</span>
              <span>{formData.deliveryLocation || "Not selected"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Document generated:</span>
              <span>Gate Pass</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">EDI transmission:</span>
              <span>Scheduled (next batch at 16:00)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
