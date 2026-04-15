import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { ArrowLeft, Save, X } from "lucide-react";

interface GenericTransportFormProps {
  docType: string;
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function GenericTransportForm({ docType, docId, onNavigate }: GenericTransportFormProps) {
  const isNew = docId === "new";
  
  // Get module for navigation
  const getModule = () => {
    if (["Driver-Master", "Driver-Handover", "Traffic-Violation", "License-Renewal"].includes(docType)) {
      return "transport-drivers";
    }
    if (["Trip", "Console-Job", "Third-Party-Trip"].includes(docType)) {
      return "transport-trips";
    }
    if (["MNR-Job", "Scheduled-Maintenance", "MNR-Inquiry", "Workshop-Inventory"].includes(docType)) {
      return "transport-maintenance";
    }
    if (["Tire-Management", "Fuel-Fleet-Card", "Gate-Pass-Request"].includes(docType)) {
      return "transport-fleet";
    }
    if (["Registration-Renewal", "Insurance-Tracking", "Road-Permit"].includes(docType)) {
      return "transport-compliance";
    }
    return "transport";
  };

  const module = getModule();
  
  const [formData, setFormData] = useState<Record<string, any>>({
    id: isNew ? "" : docId || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${isNew ? "Creating" : "Updating"} ${docType}: ${formData.id || "New Record"}`);
    onNavigate("list", module, docType);
  };

  const getFormFields = () => {
    switch (docType) {
      case "Driver-Master":
        return (
          <>
            <div>
              <Label>Driver ID</Label>
              <Input placeholder="DRV-001" />
            </div>
            <div>
              <Label>Full Name *</Label>
              <Input placeholder="Ahmed Al-Thani" />
            </div>
            <div>
              <Label>License Number *</Label>
              <Input placeholder="QA-12345678" />
            </div>
            <div>
              <Label>License Expiry *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Pool Assignment *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select pool" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pool A">Pool A - HDV</SelectItem>
                  <SelectItem value="Pool B">Pool B - Trucks</SelectItem>
                  <SelectItem value="Pool C">Pool C - LMV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Contact Phone</Label>
              <Input placeholder="+974-5555-1234" />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" placeholder="driver@aerofreight.qa" />
            </div>
            <div>
              <Label>Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="On Duty">On Duty</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Off Duty">Off Duty</SelectItem>
                  <SelectItem value="On Leave">On Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );
      
      case "Trip":
        return (
          <>
            <div>
              <Label>Trip ID</Label>
              <Input placeholder="TRP-2025-0089" disabled={!isNew} />
            </div>
            <div>
              <Label>Driver *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select driver" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="DRV-001">Ahmed Al-Thani</SelectItem>
                  <SelectItem value="DRV-002">Mohammed Hassan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Vehicle *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRK-045">TRK-045 - Volvo FH16</SelectItem>
                  <SelectItem value="TRK-032">TRK-032 - Mercedes Actros</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Trailer (if applicable)</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select trailer" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRL-032">TRL-032 - 40ft Trailer</SelectItem>
                  <SelectItem value="TRL-019">TRL-019 - 20ft Trailer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Origin *</Label>
              <Input placeholder="Hamad Port" />
            </div>
            <div>
              <Label>Destination *</Label>
              <Input placeholder="Industrial Area" />
            </div>
            <div>
              <Label>Start Odometer (km)</Label>
              <Input type="number" placeholder="245000" />
            </div>
            <div>
              <Label>Trip Type</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Local">Local</SelectItem>
                  <SelectItem value="International">International</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "MNR-Job":
        return (
          <>
            <div>
              <Label>MNR Job ID</Label>
              <Input placeholder="MNR-2025-0089" disabled={!isNew} />
            </div>
            <div>
              <Label>Vehicle *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRK-045">TRK-045</SelectItem>
                  <SelectItem value="TRK-032">TRK-032</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Maintenance Type *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Brake Service">Brake Service</SelectItem>
                  <SelectItem value="Engine Repair">Engine Repair</SelectItem>
                  <SelectItem value="Tire Replacement">Tire Replacement</SelectItem>
                  <SelectItem value="Oil Change">Oil Change</SelectItem>
                  <SelectItem value="General Service">General Service</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Reported Issue</Label>
              <Textarea placeholder="Describe the issue..." rows={3} />
            </div>
            <div>
              <Label>Estimated Cost (QAR)</Label>
              <Input type="number" placeholder="2500.00" />
            </div>
            <div>
              <Label>Assigned Technician</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select technician" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Team A">Workshop Team A</SelectItem>
                  <SelectItem value="Team B">Workshop Team B</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Quality Check">Quality Check</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "Traffic-Violation":
        return (
          <>
            <div>
              <Label>Violation ID</Label>
              <Input placeholder="VIO-2025-0089" disabled={!isNew} />
            </div>
            <div>
              <Label>Driver *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select driver" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="DRV-001">Ahmed Al-Thani</SelectItem>
                  <SelectItem value="DRV-002">Mohammed Hassan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Vehicle *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRK-045">TRK-045</SelectItem>
                  <SelectItem value="TRK-032">TRK-032</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Violation Type *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Speeding">Speeding</SelectItem>
                  <SelectItem value="Parking">Parking Violation</SelectItem>
                  <SelectItem value="Red Light">Red Light</SelectItem>
                  <SelectItem value="No Seat Belt">No Seat Belt</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Fine Amount (QAR) *</Label>
              <Input type="number" placeholder="500" />
            </div>
            <div>
              <Label>Violation Date *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Deduct from Salary?</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select option" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending Payment">Pending Payment</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Disputed">Disputed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "Fuel-Fleet-Card":
        return (
          <>
            <div>
              <Label>Vehicle *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRK-045">TRK-045</SelectItem>
                  <SelectItem value="TRK-032">TRK-032</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Date *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Litres *</Label>
              <Input type="number" placeholder="150" />
            </div>
            <div>
              <Label>Cost (QAR) *</Label>
              <Input type="number" placeholder="255.00" />
            </div>
            <div>
              <Label>Odometer Reading (km) *</Label>
              <Input type="number" placeholder="245120" />
            </div>
            <div>
              <Label>Fuel Station</Label>
              <Input placeholder="Woqod - Doha Branch" />
            </div>
            <div className="col-span-2">
              <Label>Notes</Label>
              <Textarea placeholder="Any additional notes..." rows={2} />
            </div>
          </>
        );

      case "Gate-Pass-Request":
        return (
          <>
            <div>
              <Label>Request ID</Label>
              <Input placeholder="GP-2025-0234" disabled={!isNew} />
            </div>
            <div>
              <Label>Driver *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select driver" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="DRV-001">Ahmed Al-Thani</SelectItem>
                  <SelectItem value="DRV-002">Mohammed Hassan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Vehicle *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRK-045">TRK-045</SelectItem>
                  <SelectItem value="TRK-032">TRK-032</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Site/Location *</Label>
              <Input placeholder="Hamad Port" />
            </div>
            <div>
              <Label>Valid From *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Valid To *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Access Zone</Label>
              <Input placeholder="Gate 3, Area A" />
            </div>
            <div>
              <Label>Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Pending">Pending Approval</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      default:
        return (
          <div className="col-span-2">
            <p className="text-gray-500">Form fields for {docType} are being loaded...</p>
          </div>
        );
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("list", module, docType)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? `New ${docType.replace(/-/g, " ")}` : `${docType} ${docId}`}
            </h1>
            <p className="text-gray-500 text-sm">Transport Management</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("list", module, docType)}>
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
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {getFormFields()}
          </div>
        </Card>
      </form>
    </div>
  );
}
