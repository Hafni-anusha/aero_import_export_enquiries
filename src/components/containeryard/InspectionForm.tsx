import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { ClipboardCheck, CheckCircle, AlertTriangle } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface InspectionFormProps {
  docId?: string | null;
  onNavigate: (view: string, module?: string, docType?: string) => void;
}

export function InspectionForm({ docId, onNavigate }: InspectionFormProps) {
  const isNew = !docId || docId === "new";
  
  const [formData, setFormData] = useState({
    containerNumber: "MSCU1234567",
    liner: "MSC (Mediterranean Shipping Company)",
    inspectionDate: new Date().toISOString().split('T')[0],
    inspector: "",
    yearOfBuild: "2018",
    currentGrade: "B",
    proposedGrade: "B",
    overallCondition: "Good",
    requiresCleaning: false,
    requiresRepair: false,
    
    // Damage checklist
    floorDamage: false,
    panelDamage: false,
    doorDamage: false,
    roofDamage: false,
    cornerPostDamage: false,
    sillDamage: false,
    
    // Specific damage details
    floorDetails: "",
    panelDetails: "",
    doorDetails: "",
    roofDetails: "",
    
    // Contamination
    rust: false,
    charcoalResidue: false,
    tireMarks: false,
    chemicalStains: false,
    
    damageType: "None",
    damageResponsibility: "",
    actionRequired: "",
    remarks: "",
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-determine proposed grade based on year and condition
      if (field === "yearOfBuild" || field === "overallCondition") {
        const year = parseInt(field === "yearOfBuild" ? value as string : newData.yearOfBuild);
        const condition = field === "overallCondition" ? value as string : newData.overallCondition;
        
        if (year > 2015 && condition === "Excellent") {
          newData.proposedGrade = "A";
        } else if (year >= 2010 && year <= 2015 && (condition === "Good" || condition === "Excellent")) {
          newData.proposedGrade = "B";
        } else {
          newData.proposedGrade = "C";
        }
      }
      
      // Downgrade if contamination found
      if (field === "charcoalResidue" || field === "rust" || field === "chemicalStains") {
        if (value === true) {
          newData.proposedGrade = newData.proposedGrade === "A" ? "B" : "C";
        }
      }
      
      // Determine if repair is needed
      const damageFields = ['floorDamage', 'panelDamage', 'doorDamage', 'roofDamage', 'cornerPostDamage', 'sillDamage'];
      if (damageFields.includes(field)) {
        newData.requiresRepair = damageFields.some(f => newData[f as keyof typeof newData]);
      }
      
      return newData;
    });
  };

  const handleSubmit = () => {
    if (!formData.inspector) {
      toast.error("Please enter inspector name");
      return;
    }

    let message = `Inspection completed for ${formData.containerNumber}`;
    let description = `Grade: ${formData.proposedGrade}`;

    if (formData.requiresRepair) {
      description += " - Repair required";
      toast.warning(message, { description });
    } else if (formData.requiresCleaning) {
      description += " - Cleaning required";
      toast.info(message, { description });
    } else {
      toast.success(message, { description });
    }

    onNavigate("list", "containeryard", "CMNR-Inspection");
  };

  const getDamageCount = () => {
    const damages = [
      formData.floorDamage,
      formData.panelDamage,
      formData.doorDamage,
      formData.roofDamage,
      formData.cornerPostDamage,
      formData.sillDamage,
    ];
    return damages.filter(Boolean).length;
  };

  const getContaminationCount = () => {
    const contaminations = [
      formData.rust,
      formData.charcoalResidue,
      formData.tireMarks,
      formData.chemicalStains,
    ];
    return contaminations.filter(Boolean).length;
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-50 rounded-lg">
            <ClipboardCheck className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <h1 className="text-2xl">Container Inspection</h1>
            <p className="text-gray-600">Assess container condition and assign quality grade</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", "containeryard", "CMNR-Inspection")}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Complete Inspection
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Current Grade</div>
          <div className="text-2xl">
            <Badge className="bg-blue-600 text-white text-lg px-3 py-1">
              {formData.currentGrade}
            </Badge>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Proposed Grade</div>
          <div className="text-2xl">
            <Badge 
              className={`text-lg px-3 py-1 ${
                formData.proposedGrade === "A" ? "bg-green-600" :
                formData.proposedGrade === "B" ? "bg-yellow-600" :
                "bg-orange-600"
              } text-white`}
            >
              {formData.proposedGrade}
            </Badge>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Year of Build</div>
          <div className="text-2xl">{formData.yearOfBuild}</div>
        </Card>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Basic Information</h2>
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
              <Label htmlFor="inspectionDate">Inspection Date</Label>
              <Input
                id="inspectionDate"
                type="date"
                value={formData.inspectionDate}
                onChange={(e) => handleChange("inspectionDate", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="inspector">
                Inspector Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="inspector"
                placeholder="Enter inspector name"
                value={formData.inspector}
                onChange={(e) => handleChange("inspector", e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Grading Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Container Grading</h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <Label htmlFor="yearOfBuild">Year of Build</Label>
              <Input
                id="yearOfBuild"
                type="number"
                value={formData.yearOfBuild}
                onChange={(e) => handleChange("yearOfBuild", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="overallCondition">Overall Condition</Label>
              <Select value={formData.overallCondition} onValueChange={(value) => handleChange("overallCondition", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="proposedGrade">Proposed Grade</Label>
              <Select value={formData.proposedGrade} onValueChange={(value) => handleChange("proposedGrade", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Grade A ({'>'}2015, Excellent)</SelectItem>
                  <SelectItem value="B">Grade B (2010-2015, Good)</SelectItem>
                  <SelectItem value="C">Grade C ({'<'}2010, Fair)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="text-sm">
              <strong className="text-blue-900">Grading Guidelines:</strong>
              <ul className="list-disc list-inside mt-2 text-blue-700 space-y-1">
                <li><strong>Grade A:</strong> Built after 2015, excellent condition. Required for Qatar Energy (Q-Chem) melamine cargo</li>
                <li><strong>Grade B:</strong> Built 2010-2015, good condition. Suitable for Qapco and Qafco plants</li>
                <li><strong>Grade C:</strong> Built before 2010, fair condition. General cargo only</li>
                <li>Note: Grades can be downgraded due to contamination (charcoal, rust) or upgraded after painting/repairs</li>
              </ul>
            </div>
          </Card>
        </Card>

        {/* Visual Damage Assessment */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Damage Assessment</h2>
            {getDamageCount() > 0 && (
              <Badge variant="destructive">
                {getDamageCount()} damage point{getDamageCount() !== 1 ? 's' : ''} identified
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Left column - Damage checklist */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="floorDamage"
                  checked={formData.floorDamage}
                  onCheckedChange={(checked) => handleChange("floorDamage", checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="floorDamage" className="cursor-pointer">Floor Damage</Label>
                  {formData.floorDamage && (
                    <Input
                      placeholder="Describe floor damage..."
                      value={formData.floorDetails}
                      onChange={(e) => handleChange("floorDetails", e.target.value)}
                      className="mt-2"
                    />
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="panelDamage"
                  checked={formData.panelDamage}
                  onCheckedChange={(checked) => handleChange("panelDamage", checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="panelDamage" className="cursor-pointer">Panel/Wall Damage</Label>
                  {formData.panelDamage && (
                    <Input
                      placeholder="Describe panel damage..."
                      value={formData.panelDetails}
                      onChange={(e) => handleChange("panelDetails", e.target.value)}
                      className="mt-2"
                    />
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="doorDamage"
                  checked={formData.doorDamage}
                  onCheckedChange={(checked) => handleChange("doorDamage", checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="doorDamage" className="cursor-pointer">Door Damage</Label>
                  {formData.doorDamage && (
                    <Input
                      placeholder="Describe door damage..."
                      value={formData.doorDetails}
                      onChange={(e) => handleChange("doorDetails", e.target.value)}
                      className="mt-2"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right column - More damage types */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Checkbox
                  id="roofDamage"
                  checked={formData.roofDamage}
                  onCheckedChange={(checked) => handleChange("roofDamage", checked as boolean)}
                />
                <Label htmlFor="roofDamage" className="cursor-pointer">Roof Damage</Label>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  id="cornerPostDamage"
                  checked={formData.cornerPostDamage}
                  onCheckedChange={(checked) => handleChange("cornerPostDamage", checked as boolean)}
                />
                <Label htmlFor="cornerPostDamage" className="cursor-pointer">Corner Post Damage</Label>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  id="sillDamage"
                  checked={formData.sillDamage}
                  onCheckedChange={(checked) => handleChange("sillDamage", checked as boolean)}
                />
                <Label htmlFor="sillDamage" className="cursor-pointer">Sill Damage</Label>
              </div>
            </div>
          </div>
        </Card>

        {/* Contamination Assessment */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Contamination Check</h2>
            {getContaminationCount() > 0 && (
              <Badge variant="destructive">
                <AlertTriangle className="w-4 h-4 mr-1" />
                {getContaminationCount()} contamination issue{getContaminationCount() !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Checkbox
                id="rust"
                checked={formData.rust}
                onCheckedChange={(checked) => handleChange("rust", checked as boolean)}
              />
              <Label htmlFor="rust" className="cursor-pointer">Rust/Corrosion</Label>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="charcoalResidue"
                checked={formData.charcoalResidue}
                onCheckedChange={(checked) => handleChange("charcoalResidue", checked as boolean)}
              />
              <Label htmlFor="charcoalResidue" className="cursor-pointer">Charcoal Residue</Label>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="tireMarks"
                checked={formData.tireMarks}
                onCheckedChange={(checked) => handleChange("tireMarks", checked as boolean)}
              />
              <Label htmlFor="tireMarks" className="cursor-pointer">Tire Marks</Label>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="chemicalStains"
                checked={formData.chemicalStains}
                onCheckedChange={(checked) => handleChange("chemicalStains", checked as boolean)}
              />
              <Label htmlFor="chemicalStains" className="cursor-pointer">Chemical Stains</Label>
            </div>
          </div>

          {(formData.charcoalResidue || formData.rust) && (
            <Card className="mt-4 p-3 bg-orange-50 border-orange-200">
              <div className="flex items-start gap-2 text-sm text-orange-800">
                <AlertTriangle className="w-4 h-4 mt-0.5" />
                <span>
                  Charcoal or rust contamination may cause downgrade. Container may require painting and floor repair to restore grade.
                </span>
              </div>
            </Card>
          )}
        </Card>

        {/* Damage Responsibility */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Damage Type & Responsibility</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="damageType">Damage Type</Label>
              <Select value={formData.damageType} onValueChange={(value) => handleChange("damageType", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="None">No Damage</SelectItem>
                  <SelectItem value="Fresh">Fresh Damage (Customer caused)</SelectItem>
                  <SelectItem value="Handling">Handling Damage (Port/yard caused)</SelectItem>
                  <SelectItem value="Wear">General Wear & Tear</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="damageResponsibility">Repair Cost Responsibility</Label>
              <Select 
                value={formData.damageResponsibility} 
                onValueChange={(value) => handleChange("damageResponsibility", value)}
                disabled={formData.damageType === "None"}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select responsibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Customer">Customer (Fresh Damage)</SelectItem>
                  <SelectItem value="Liner">Liner (Handling Damage)</SelectItem>
                  <SelectItem value="Shared">Shared</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Action Required */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Required Actions</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="requiresCleaning"
                  checked={formData.requiresCleaning}
                  onCheckedChange={(checked) => handleChange("requiresCleaning", checked as boolean)}
                />
                <Label htmlFor="requiresCleaning" className="cursor-pointer">
                  Water Wash Required
                </Label>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="requiresRepair"
                  checked={formData.requiresRepair}
                  disabled
                />
                <Label htmlFor="requiresRepair" className="cursor-pointer text-gray-600">
                  Repair Required (auto-detected: {formData.requiresRepair ? "Yes" : "No"})
                </Label>
              </div>
            </div>

            <div>
              <Label htmlFor="remarks">Inspection Remarks</Label>
              <Textarea
                id="remarks"
                placeholder="Additional notes, recommendations, or special observations..."
                value={formData.remarks}
                onChange={(e) => handleChange("remarks", e.target.value)}
                rows={4}
              />
            </div>
          </div>
        </Card>

        {/* Summary */}
        <Card className="p-6 bg-gray-50">
          <h3 className="mb-4">Inspection Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Grade Change:</span>
              <span>
                {formData.currentGrade} → {formData.proposedGrade}
                {formData.currentGrade !== formData.proposedGrade && (
                  <Badge variant="outline" className="ml-2">
                    {formData.proposedGrade > formData.currentGrade ? "Upgraded" : "Downgraded"}
                  </Badge>
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Damage Points:</span>
              <span>{getDamageCount()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Contamination Issues:</span>
              <span>{getContaminationCount()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Next Action:</span>
              <span>
                {formData.requiresRepair ? "Create M&R Estimation" :
                 formData.requiresCleaning ? "Water Wash" :
                 "Ready for Storage"}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}