import { MobilityInquiryForm } from "../mobility/MobilityInquiryForm";
import { GateInForm } from "../containeryard/GateInForm";
import { GateOutForm } from "../containeryard/GateOutForm";
import { InspectionForm } from "../containeryard/InspectionForm";
import { MREstimationForm } from "../containeryard/MREstimationForm";
import { PropertyFormView } from "../realestate/PropertyFormView";
import { PropertyEditForm } from "../realestate/PropertyEditForm";
import { LeaseContractForm } from "../realestate/LeaseContractForm";
import { ASNForm } from "../warehouse/ASNForm";
import { ReceivingTallyForm } from "../warehouse/ReceivingTallyForm";
import { LPNGenerationForm } from "../warehouse/LPNGenerationForm";
import { PutAwayForm } from "../warehouse/PutAwayForm";
import { GRNForm } from "../warehouse/GRNForm";
import { NCRForm } from "../warehouse/NCRForm";
import { QuarantineForm } from "../warehouse/QuarantineForm";
import { CustomerOrderForm } from "../warehouse/CustomerOrderForm";
import { StockPreallocationForm } from "../warehouse/StockPreallocationForm";
import { PickListForm } from "../warehouse/PickListForm";
import { LoadConsolidationForm } from "../warehouse/LoadConsolidationForm";
import { DeliveryOrderForm } from "../warehouse/DeliveryOrderForm";
import { GoodsDispatchForm } from "../warehouse/GoodsDispatchForm";
import { InternalTransferForm } from "../warehouse/InternalTransferForm";
import { ExportInquiryForm } from "../freight/ExportInquiryForm";
import { TruckTrailerMasterForm } from "../transport/TruckTrailerMasterForm";
import { TripInquiryForm } from "../transport/TripInquiryForm";
import { GenericTransportForm } from "../transport/GenericTransportForm";
import { JIPForm } from "../customs/JIPForm";
import { GenericCustomsForm } from "../customs/GenericCustomsForm";

interface FormViewProps {
  docType: string;
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function FormView({ docType, docId, onNavigate }: FormViewProps) {
  // Real Estate Forms
  if (docType === "Property" && docId) {
    return <PropertyFormView propertyId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Property-Edit" && docId) {
    return <PropertyEditForm propertyId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Lease Contract") {
    return <LeaseContractForm leaseId={docId} onNavigate={onNavigate} />;
  }

  // Warehouse Forms - Inbound Operations
  if (docType === "ASN") {
    return <ASNForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Receiving-Tally") {
    return <ReceivingTallyForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "LPN-Generation") {
    return <LPNGenerationForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Put-Away") {
    return <PutAwayForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "GRN") {
    return <GRNForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "NCR") {
    return <NCRForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Quarantine") {
    return <QuarantineForm docId={docId} onNavigate={onNavigate} />;
  }

  // Warehouse Forms - Outbound Operations
  if (docType === "Customer-Order") {
    return <CustomerOrderForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Stock-Preallocation") {
    return <StockPreallocationForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Pick-List") {
    return <PickListForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Load-Consolidation") {
    return <LoadConsolidationForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Delivery-Order") {
    return <DeliveryOrderForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Goods-Dispatch") {
    return <GoodsDispatchForm docId={docId} onNavigate={onNavigate} />;
  }

  // Warehouse Forms - Internal Operations
  if (docType === "Internal-Transfer") {
    return <InternalTransferForm docId={docId} onNavigate={onNavigate} />;
  }

  // Freight Forwarding Forms
  if (docType === "Export-Inquiry") {
    return <ExportInquiryForm inquiryId={docId || "new"} onNavigate={onNavigate} />;
  }

  if (docType === "Import-Inquiry") {
    return <ExportInquiryForm inquiryId={docId || "new"} onNavigate={onNavigate} />;
  }

  if (docType === "Export-Job") {
    return <ExportInquiryForm inquiryId={docId || "new"} onNavigate={onNavigate} />;
  }

  if (docType === "Import-Job") {
    return <ExportInquiryForm inquiryId={docId || "new"} onNavigate={onNavigate} />;
  }

  // Mobility Forms
  if (docType === "Mobility-Inquiry") {
    return <MobilityInquiryForm inquiryId={docId || "new"} onNavigate={onNavigate} />;
  }

  // Container Yard Forms
  if (docType === "CY-Gate-In") {
    return <GateInForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "CY-Gate-Out") {
    return <GateOutForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "CMNR-Inspection") {
    return <InspectionForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "CMNR-Estimation") {
    return <MREstimationForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "CMNR-Project") {
    return <MREstimationForm docId={docId} onNavigate={onNavigate} />;
  }

  // Transport Forms
  if (docType === "Truck-Trailer-Master") {
    return <TruckTrailerMasterForm docId={docId} onNavigate={onNavigate} />;
  }

  if (docType === "Trip-Inquiry") {
    return <TripInquiryForm docId={docId} onNavigate={onNavigate} />;
  }

  // All other Transport DocTypes use GenericTransportForm
  if (["Driver-Master", "Trip", "Console-Job", "Third-Party-Trip", 
       "MNR-Job", "Scheduled-Maintenance", "MNR-Inquiry", "Workshop-Inventory",
       "Tire-Management", "Fuel-Fleet-Card", "Gate-Pass-Request",
       "Traffic-Violation", "Driver-Handover", "License-Renewal",
       "Registration-Renewal", "Insurance-Tracking", "Road-Permit"].includes(docType)) {
    return <GenericTransportForm docType={docType} docId={docId} onNavigate={onNavigate} />;
  }

  // Customs Forms
  if (docType === "JIP") {
    return <JIPForm docId={docId} onNavigate={onNavigate} />;
  }

  // All other Customs DocTypes use GenericCustomsForm
  if (["Customs-Declaration", "Customs-Invoice", "Customs-Permit"].includes(docType)) {
    return <GenericCustomsForm docType={docType} docId={docId} onNavigate={onNavigate} />;
  }

  // Default form for all other DocTypes
  return (
    <div className="p-6">
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">Form for {docType} is not yet implemented</div>
        <div className="text-sm text-gray-400">This form will be available soon</div>
      </div>
    </div>
  );
}