import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Wrench, Plus, Trash2, CheckCircle, DollarSign } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface RepairItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface MREstimationFormProps {
  docId?: string | null;
  onNavigate: (view: string, module?: string, docType?: string) => void;
}

export function MREstimationForm({ docId, onNavigate }: MREstimationFormProps) {
  const isNew = !docId || docId === "new";
  
  const [formData, setFormData] = useState({
    containerNumber: "MSCU1234567",
    liner: "MSC (Mediterranean Shipping Company)",
    damageType: "Fresh",
    responsibleParty: "Customer",
    estimationDate: new Date().toISOString().split('T')[0],
    estimator: "",
    status: "Draft",
    approvalDate: "",
    approver: "",
    remarks: "",
  });

  const [repairItems, setRepairItems] = useState<RepairItem[]>([
    {
      id: "1",
      description: "Floor Board Replacement",
      quantity: 1,
      unitPrice: 850,
      total: 850,
    },
  ]);

  // Standard M&R tariff items
  const tariffItems = [
    { description: "Floor Board Replacement", unitPrice: 850 },
    { description: "Panel Repair (per panel)", unitPrice: 450 },
    { description: "Door Repair", unitPrice: 650 },
    { description: "Door Seal Replacement", unitPrice: 280 },
    { description: "Painting (full container)", unitPrice: 1200 },
    { description: "Painting (partial)", unitPrice: 600 },
    { description: "Corner Post Repair", unitPrice: 720 },
    { description: "Roof Patch", unitPrice: 550 },
    { description: "Sill Repair", unitPrice: 380 },
    { description: "Lock Mechanism Replacement", unitPrice: 320 },
    { description: "Water Wash", unitPrice: 45 },
    { description: "Deep Cleaning (charcoal/chemical)", unitPrice: 150 },
  ];

  const handleChange = (field: string, value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-set responsible party based on damage type
      if (field === "damageType") {
        if (value === "Fresh") {
          newData.responsibleParty = "Customer";
        } else if (value === "Handling") {
          newData.responsibleParty = "Liner";
        }
      }
      
      return newData;
    });
  };

  const addRepairItem = () => {
    const newItem: RepairItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0,
    };
    setRepairItems([...repairItems, newItem]);
  };

  const removeRepairItem = (id: string) => {
    setRepairItems(repairItems.filter(item => item.id !== id));
  };

  const updateRepairItem = (id: string, field: keyof RepairItem, value: string | number) => {
    setRepairItems(repairItems.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === "quantity" || field === "unitPrice") {
          updated.total = updated.quantity * updated.unitPrice;
        }
        return updated;
      }
      return item;
    }));
  };

  const selectTariffItem = (id: string, description: string) => {
    const tariffItem = tariffItems.find(t => t.description === description);
    if (tariffItem) {
      updateRepairItem(id, "description", description);
      updateRepairItem(id, "unitPrice", tariffItem.unitPrice);
    }
  };

  const getTotalEstimate = () => {
    return repairItems.reduce((sum, item) => sum + item.total, 0);
  };

  const handleSubmit = () => {
    if (!formData.estimator || repairItems.length === 0) {
      toast.error("Please fill in estimator name and add repair items");
      return;
    }

    if (repairItems.some(item => !item.description)) {
      toast.error("Please complete all repair items");
      return;
    }

    toast.success("M&R Estimation created successfully", {
      description: `Total: QAR ${getTotalEstimate().toFixed(2)} - Status: Pending Approval`,
    });

    onNavigate("list", "containeryard", "CMNR-Estimation");
  };

  const handleSendForApproval = () => {
    toast.info("Estimation sent for approval", {
      description: `Email sent to ${formData.liner} for QAR ${getTotalEstimate().toFixed(2)} estimate`,
    });
    
    setFormData(prev => ({ ...prev, status: "Pending Approval" }));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-50 rounded-lg">
            <Wrench className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h1 className="text-2xl">Maintenance & Repair Estimation</h1>
            <p className="text-gray-600">Create repair cost estimate for damaged container</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "containeryard", "CMNR-Estimation")}>
            Cancel
          </Button>
          {formData.status === "Draft" && (
            <Button variant="outline" onClick={handleSendForApproval}>
              Send for Approval
            </Button>
          )}
          <Button onClick={handleSubmit}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Save Estimation
          </Button>
        </div>
      </div>

      {/* Status Banner */}
      <Card className={`p-4 mb-6 ${
        formData.status === "Approved" ? "bg-green-50 border-green-200" :
        formData.status === "Pending Approval" ? "bg-yellow-50 border-yellow-200" :
        "bg-gray-50 border-gray-200"
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm">Status: </span>
            <Badge className={
              formData.status === "Approved" ? "bg-green-600" :
              formData.status === "Pending Approval" ? "bg-yellow-600" :
              "bg-gray-600"
            }>
              {formData.status}
            </Badge>
          </div>
          <div className="text-2xl">
            Total Estimate: <span className="text-blue-600">QAR {getTotalEstimate().toFixed(2)}</span>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Estimation Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Container Number</Label>
              <Input value={formData.containerNumber} disabled className="bg-gray-50" />
            </div>
            <div>
              <Label>Liner</Label>
              <Input value={formData.liner} disabled className="bg-gray-50" />
            </div>
            <div>
              <Label htmlFor="estimationDate">Estimation Date</Label>
              <Input
                id="estimationDate"
                type="date"
                value={formData.estimationDate}
                onChange={(e) => handleChange("estimationDate", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="estimator">
                Estimator Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="estimator"
                placeholder="Enter estimator name"
                value={formData.estimator}
                onChange={(e) => handleChange("estimator", e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Damage Classification */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Damage Classification</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="damageType">Damage Type</Label>
              <Select value={formData.damageType} onValueChange={(value) => handleChange("damageType", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fresh">Fresh Damage (Customer caused)</SelectItem>
                  <SelectItem value="Handling">Handling Damage (Port/yard caused)</SelectItem>
                  <SelectItem value="Wear">General Wear & Tear</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500 mt-1">
                Determines who is financially responsible
              </p>
            </div>
            <div>
              <Label htmlFor="responsibleParty">Repair Cost Responsibility</Label>
              <Select value={formData.responsibleParty} onValueChange={(value) => handleChange("responsibleParty", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Customer">Customer</SelectItem>
                  <SelectItem value="Liner">Liner</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Repair Items */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Repair Items (M&R Tariff)</h2>
            <Button size="sm" onClick={addRepairItem}>
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </div>

          <div className="space-y-3">
            {repairItems.map((item, index) => (
              <Card key={item.id} className="p-4">
                <div className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-1 text-center text-gray-500">
                    {index + 1}
                  </div>
                  <div className="col-span-5">
                    <Select 
                      value={item.description} 
                      onValueChange={(value) => selectTariffItem(item.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select repair item" />
                      </SelectTrigger>
                      <SelectContent>
                        {tariffItems.map((tariff) => (
                          <SelectItem key={tariff.description} value={tariff.description}>
                            {tariff.description} - QAR {tariff.unitPrice}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => updateRepairItem(item.id, "quantity", parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      placeholder="Unit Price"
                      value={item.unitPrice}
                      onChange={(e) => updateRepairItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div className="col-span-1 text-right">
                    QAR {item.total.toFixed(2)}
                  </div>
                  <div className="col-span-1 text-right">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => removeRepairItem(item.id)}
                      disabled={repairItems.length === 1}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between items-center text-xl">
              <span>Total Estimation</span>
              <span className="text-blue-600">
                QAR {getTotalEstimate().toFixed(2)}
              </span>
            </div>
          </div>
        </Card>

        {/* Approval Section */}
        {formData.status !== "Draft" && (
          <Card className="p-6">
            <h2 className="text-xl mb-4">Approval Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="approvalDate">Approval Date</Label>
                <Input
                  id="approvalDate"
                  type="date"
                  value={formData.approvalDate}
                  onChange={(e) => handleChange("approvalDate", e.target.value)}
                  disabled={formData.status !== "Approved"}
                />
              </div>
              <div>
                <Label htmlFor="approver">Approver Name/Email</Label>
                <Input
                  id="approver"
                  placeholder="Who approved this estimate"
                  value={formData.approver}
                  onChange={(e) => handleChange("approver", e.target.value)}
                  disabled={formData.status !== "Approved"}
                />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Approval typically received via email from {formData.responsibleParty === "Customer" ? "customer" : "liner"}
            </p>
          </Card>
        )}

        {/* Remarks */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Estimation Remarks</h2>
          <Textarea
            placeholder="Additional notes, justifications, or special considerations..."
            value={formData.remarks}
            onChange={(e) => handleChange("remarks", e.target.value)}
            rows={4}
          />
        </Card>

        {/* Business Rules Info */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="text-sm">
            <strong className="text-blue-900">M&R Business Rules:</strong>
            <ul className="list-disc list-inside mt-2 text-blue-700 space-y-1">
              <li>Fresh Damage: Repair costs billed to customer who caused the damage</li>
              <li>Handling Damage: Repair costs billed to liner (container owner)</li>
              <li>Work cannot commence until approval received (typically via email)</li>
              <li>All estimates based on standard M&R tariff rates</li>
              <li>Upon approval, status changes to "Approved" and work can begin</li>
              <li>Completed work generates invoice for the responsible party</li>
            </ul>
          </div>
        </Card>

        {/* Summary */}
        <Card className="p-6 bg-gray-50">
          <h3 className="mb-4">Estimation Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Container:</span>
              <span>{formData.containerNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Damage Type:</span>
              <span>{formData.damageType} Damage</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bill To:</span>
              <span>{formData.responsibleParty}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Number of Items:</span>
              <span>{repairItems.length}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span className="text-gray-600">Total Amount:</span>
              <span>QAR {getTotalEstimate().toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Next Action:</span>
              <span>
                {formData.status === "Draft" ? "Send for Approval" :
                 formData.status === "Pending Approval" ? "Await Approval" :
                 "Commence Repair Work"}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
