import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { ArrowLeft, Save, X } from "lucide-react";

interface GenericCustomsFormProps {
  docType: string;
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function GenericCustomsForm({ docType, docId, onNavigate }: GenericCustomsFormProps) {
  const isNew = docId === "new";
  
  const getModule = () => {
    if (["Import-Job-Sea", "Import-Job-Air", "Import-Job-Land"].includes(docType)) {
      return "customs-import";
    }
    if (["Export-Job-Sea", "Export-Job-Air", "Export-Job-Land", "Re-Export-Job"].includes(docType)) {
      return "customs-export";
    }
    if (["Bayan-Declaration", "Temporary-Import", "EOC-Job", "Transfer-Application"].includes(docType)) {
      return "customs-bayan";
    }
    if (["Document-Repository", "Delivery-Order-Customs", "Gate-Pass-Customs", "POD"].includes(docType)) {
      return "customs-documents";
    }
    if (["Duty-Payment-Request", "Cost-Entry-Customs", "Performa-Invoice", "Customer-Invoice-Customs"].includes(docType)) {
      return "customs-finance";
    }
    if (["Card-Holder", "Card-Transaction", "Payment-Tracking", "Risk-Flag"].includes(docType)) {
      return "customs-cardholder";
    }
    return "customs";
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
      case "Import-Job-Sea":
      case "Import-Job-Air":
      case "Import-Job-Land":
        return (
          <>
            <div>
              <Label>Job ID</Label>
              <Input placeholder="IMP-SEA-2025-0089" disabled={!isNew} />
            </div>
            <div>
              <Label>JIP Reference</Label>
              <Input placeholder="JIP-2025-0089" />
            </div>
            <div>
              <Label>Customer Name *</Label>
              <Input placeholder="Al Jazeera Trading" />
            </div>
            <div>
              <Label>BL/AWB Number *</Label>
              <Input placeholder="BL-2025-123456" />
            </div>
            <div>
              <Label>Gateway *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select gateway" /></SelectTrigger>
                <SelectContent>
                  {docType === "Import-Job-Sea" && (
                    <>
                      <SelectItem value="Hamad Port">Hamad Port</SelectItem>
                      <SelectItem value="Mesaieed Port">Mesaieed Port</SelectItem>
                    </>
                  )}
                  {docType === "Import-Job-Air" && (
                    <SelectItem value="HIA">Hamad International Airport</SelectItem>
                  )}
                  {docType === "Import-Job-Land" && (
                    <SelectItem value="Abu Samra">Abu Samra Border</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Clearance Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bayan Filed">Bayan Filed</SelectItem>
                  <SelectItem value="In Inspection">In Inspection</SelectItem>
                  <SelectItem value="Cleared">Cleared</SelectItem>
                  <SelectItem value="Ready for Delivery">Ready for Delivery</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label>Cargo Description</Label>
              <Textarea placeholder="Electronics, machinery..." rows={3} />
            </div>
          </>
        );

      case "Bayan-Declaration":
        return (
          <>
            <div>
              <Label>Bayan Number *</Label>
              <Input placeholder="BY-2025-123456" />
            </div>
            <div>
              <Label>Job Reference *</Label>
              <Input placeholder="IMP-SEA-2025-0089" />
            </div>
            <div>
              <Label>Bayan Type</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Import">Import Declaration</SelectItem>
                  <SelectItem value="Export">Export Declaration</SelectItem>
                  <SelectItem value="Re-Export">Re-Export Declaration</SelectItem>
                  <SelectItem value="Temporary">Temporary Import</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Filing Date *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>HS Code</Label>
              <Input placeholder="8517.62.00" />
            </div>
            <div>
              <Label>Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Filed">Filed</SelectItem>
                  <SelectItem value="Pending Inspection">Pending Inspection</SelectItem>
                  <SelectItem value="Released">Released</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label>Shipment Details</Label>
              <Textarea placeholder="Container details, cargo information..." rows={3} />
            </div>
          </>
        );

      case "Duty-Payment-Request":
        return (
          <>
            <div>
              <Label>Request ID</Label>
              <Input placeholder="DPR-2025-0089" disabled={!isNew} />
            </div>
            <div>
              <Label>Job Reference *</Label>
              <Input placeholder="IMP-SEA-2025-0089" />
            </div>
            <div>
              <Label>Bayan Number *</Label>
              <Input placeholder="BY-2025-123456" />
            </div>
            <div>
              <Label>Number of Bayan Pages</Label>
              <Input type="number" placeholder="3" />
            </div>
            <div>
              <Label>Customs Duty (QAR) *</Label>
              <Input type="number" placeholder="2500.00" />
            </div>
            <div>
              <Label>Handling Charges (QAR)</Label>
              <Input type="number" placeholder="500.00" />
            </div>
            <div>
              <Label>Total Amount (QAR) *</Label>
              <Input type="number" placeholder="3000.00" />
            </div>
            <div>
              <Label>Payment Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending Approval">Pending Approval</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label>Justification</Label>
              <Textarea placeholder="Reason for payment request..." rows={2} />
            </div>
          </>
        );

      case "Card-Holder":
        return (
          <>
            <div>
              <Label>Card Holder ID</Label>
              <Input placeholder="CH-001" disabled={!isNew} />
            </div>
            <div>
              <Label>Employee Name *</Label>
              <Input placeholder="Ahmed Al-Thani" />
            </div>
            <div>
              <Label>Card Number *</Label>
              <Input placeholder="CARD-12345678" />
            </div>
            <div>
              <Label>Card Expiry</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Authorized Gateways</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select gateways" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Gateways</SelectItem>
                  <SelectItem value="Sea Only">Sea Only</SelectItem>
                  <SelectItem value="Air Only">Air Only</SelectItem>
                  <SelectItem value="Land Only">Land Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Card Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Total Jobs Handled</Label>
              <Input type="number" placeholder="156" disabled />
            </div>
            <div>
              <Label>Last Activity Date</Label>
              <Input type="date" disabled />
            </div>
          </>
        );

      case "Temporary-Import":
        return (
          <>
            <div>
              <Label>Temporary Job ID</Label>
              <Input placeholder="TEMP-IMP-2025-0089" disabled={!isNew} />
            </div>
            <div>
              <Label>Original Import Job</Label>
              <Input placeholder="IMP-SEA-2025-0089" />
            </div>
            <div>
              <Label>Deposit Type *</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cash">Cash Deposit</SelectItem>
                  <SelectItem value="Guarantee">Bank Guarantee</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Deposit Amount (QAR) *</Label>
              <Input type="number" placeholder="5000.00" />
            </div>
            <div>
              <Label>Re-Export Deadline *</Label>
              <Input type="date" />
            </div>
            <div>
              <Label>Transfer Application Filed?</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Refund Status</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending Re-Export">Pending Re-Export</SelectItem>
                  <SelectItem value="Re-Export Completed">Re-Export Completed</SelectItem>
                  <SelectItem value="Refund Initiated">Refund Initiated</SelectItem>
                  <SelectItem value="Refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Refund Amount (QAR)</Label>
              <Input type="number" placeholder="5000.00" />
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
            <p className="text-gray-500 text-sm">Customs Clearance Management</p>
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
