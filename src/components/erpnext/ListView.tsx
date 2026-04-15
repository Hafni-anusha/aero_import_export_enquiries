import { useState } from "react";
import { Plus, RefreshCw, Download, Search, Filter, ChevronDown, MoreVertical } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { ExportInquiryList } from "../freight/ExportInquiryList";
import { ContainerListView } from "../containeryard/ContainerListView";

interface ListViewProps {
  docType: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ListView({ docType, onNavigate }: ListViewProps) {
  // Special handling for Container Yard DocTypes
  if (docType.startsWith("CY-") || docType.startsWith("CMNR-")) {
    return <ContainerListView docType={docType} onNavigate={onNavigate} />;
  }

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data based on DocType
  const getListData = () => {
    switch (docType) {
      case "Customer-Order":
        return [
          { id: "ORD-2025-0234", customer: "Al Jazeera Trading", priority: "10-Hour", status: "Pre-Allocated", date: "2025-11-25", items: "2", method: "FIFO" },
          { id: "ORD-2025-0235", customer: "Qatar Imports", priority: "Next Day", status: "Pending", date: "2025-11-24", items: "5", method: "FEFO" },
          { id: "ORD-2025-0236", customer: "Gulf Trading Co", priority: "Normal", status: "Completed", date: "2025-11-23", items: "3", method: "LIFO" },
        ];
      case "Stock-Preallocation":
        return [
          { id: "PREALLOC-2025-0089", order: "ORD-2025-0234", method: "FIFO", status: "Allocated", date: "2025-11-25", items: "2", feasibility: "Confirmed" },
          { id: "PREALLOC-2025-0088", order: "ORD-2025-0235", method: "FEFO", status: "Allocated", date: "2025-11-24", items: "5", feasibility: "Confirmed" },
        ];
      case "Pick-List":
        return [
          { id: "PICK-2025-0456", order: "ORD-2025-0234", picker: "Ahmed Al-Thani", status: "In Progress", date: "2025-11-25", items: "2", picked: "1/2" },
          { id: "PICK-2025-0455", order: "ORD-2025-0235", picker: "Mohammed Hassan", status: "Completed", date: "2025-11-25", items: "5", picked: "5/5" },
        ];
      case "Load-Consolidation":
        return [
          { id: "CONS-2025-0089", truck: "TRK-2025-045", loads: "3", status: "Ready", date: "2025-11-25", weight: "530 kg", volume: "5.2 CBM" },
          { id: "CONS-2025-0088", truck: "TRK-2025-044", loads: "2", status: "Dispatched", date: "2025-11-24", weight: "420 kg", volume: "4.1 CBM" },
        ];
      case "Delivery-Order":
        return [
          { id: "DO-2025-0089", truck: "TRK-2025-045", customer: "Al Jazeera Trading", status: "Ready for Dispatch", date: "2025-11-25", loads: "3" },
          { id: "DO-2025-0088", truck: "TRK-2025-044", customer: "Qatar Imports", status: "Dispatched", date: "2025-11-24", loads: "2" },
        ];
      case "Goods-Dispatch":
        return [
          { id: "DISP-2025-0089", delivery: "DO-2025-0089", truck: "TRK-2025-045", status: "Dispatched", date: "2025-11-25", time: "18:00" },
          { id: "DISP-2025-0088", delivery: "DO-2025-0088", truck: "TRK-2025-044", status: "Delivered", date: "2025-11-24", time: "16:30" },
        ];
      case "Internal-Transfer":
        return [
          { id: "ITR-2025-0123", item: "ITEM-0045", from: "A1-R01-S03", to: "B2-R03-S05", status: "In Progress", date: "2025-11-25", qty: "200 kg" },
          { id: "ITR-2025-0122", item: "ITEM-0046", from: "C1-R02-S01", to: "A1-R04-S02", status: "Completed", date: "2025-11-24", qty: "100 boxes" },
        ];
      case "ASN":
        return [
          { id: "ASN-2025-0089", customer: "Al Jazeera Trading", warehouse: "QFZ - Sieger", status: "Received", date: "2025-11-25", items: "2", integration: "EDI/XML" },
          { id: "ASN-2025-0088", customer: "Qatar Imports", warehouse: "QFZ - Nova", status: "Pending", date: "2025-11-24", items: "5", integration: "API" },
          { id: "ASN-2025-0087", customer: "Gulf Trading Co", warehouse: "Main - Toyota VNA", status: "In Transit", date: "2025-11-23", items: "3", integration: "Manual" },
        ];
      case "Receiving-Tally":
        return [
          { id: "RTS-2025-0089", asn: "ASN-2025-0089", customer: "Al Jazeera Trading", status: "In Progress", date: "2025-11-26", discrepancies: "1", items: "2" },
          { id: "RTS-2025-0088", asn: "ASN-2025-0088", customer: "Qatar Imports", status: "Completed", date: "2025-11-25", discrepancies: "0", items: "5" },
        ];
      case "LPN-Generation":
        return [
          { id: "LPN-BATCH-2025-089", rts: "RTS-2025-0089", warehouse: "QFZ - Sieger", type: "3PL", status: "Generated", date: "2025-11-26", lpns: "2" },
          { id: "LPN-BATCH-2025-088", rts: "RTS-2025-0088", warehouse: "QFZ - Nova", type: "E-commerce", status: "Generated", date: "2025-11-25", lpns: "5" },
        ];
      case "Put-Away-List":
        return [
          { id: "PWA-2025-0567", job: "JOB-2025-0234", warehouse: "QFZ - Sieger ASRS", status: "In Progress", date: "2025-11-26", items: "2", asrs: "Automated" },
          { id: "PWA-2025-0566", job: "JOB-2025-0233", warehouse: "QFZ - Nova ASRS", status: "Completed", date: "2025-11-25", items: "5", asrs: "Automated" },
          { id: "PWA-2025-0565", job: "JOB-2025-0232", warehouse: "Main - Toyota VNA", status: "Pending", date: "2025-11-25", items: "3", asrs: "Manual" },
        ];
      case "NCR":
        return [
          { id: "NCR-2025-0045", rts: "RTS-2025-0089", type: "Shortage", item: "ITEM-0045", status: "Pending", date: "2025-11-26", severity: "Critical" },
          { id: "NCR-2025-0044", rts: "RTS-2025-0087", type: "Damage", item: "ITEM-0034", status: "Resolved", date: "2025-11-24", severity: "Medium" },
        ];
      case "Quarantine":
        return [
          { id: "QTN-2025-0023", item: "ITEM-0045", ncr: "NCR-2025-0045", quantity: "2 kg", status: "In Quarantine", date: "2025-11-26", decision: "Pending" },
        ];
      case "GRN":
        return [
          { id: "GRN-2025-0890", rts: "RTS-2025-0088", customer: "Qatar Imports", status: "Generated", date: "2025-11-25", value: "QAR 67,300", items: "5" },
          { id: "GRN-2025-0889", rts: "RTS-2025-0087", customer: "Gulf Trading Co", status: "Posted", date: "2025-11-24", value: "QAR 45,890", items: "3" },
        ];
      case "Enquiry":
        return [
          { id: "ENQ-2025-0089", customer: "Al Jazeera Trading", service: "Air Export", status: "Open", date: "2025-11-25", value: "QAR 45,600" },
          { id: "ENQ-2025-0088", customer: "Qatar Investments", service: "Sea Import", status: "Quoted", date: "2025-11-24", value: "QAR 87,300" },
          { id: "ENQ-2025-0087", customer: "Doha Logistics", service: "Customs Clearance", status: "Converted", date: "2025-11-23", value: "QAR 12,450" },
          { id: "ENQ-2025-0086", customer: "Gulf Freight Co", service: "Transport", status: "Open", date: "2025-11-22", value: "QAR 23,890" },
        ];
      case "Job":
        return [
          { id: "JOB-2025-0234", customer: "Emirates Trading", type: "Mother", status: "In Progress", date: "2025-11-24", revenue: "QAR 125,400", health: "Green" },
          { id: "JOB-2025-0233", customer: "Qatar Steel", type: "Child", status: "Completed", date: "2025-11-23", revenue: "QAR 45,600", health: "Green" },
          { id: "JOB-2025-0232", customer: "Doha Construction", type: "Mother", status: "In Progress", date: "2025-11-22", revenue: "QAR 89,700", health: "Yellow" },
          { id: "JOB-2025-0231", customer: "Gulf Petrochemicals", type: "Child", status: "Pending", date: "2025-11-21", revenue: "QAR 34,200", health: "Red" },
        ];
      case "Work-Order":
        return [
          { id: "WO-2025-0445", job: "JOB-2025-0234", department: "Export", assignee: "Ahmed Al-Thani", status: "Completed", date: "2025-11-24" },
          { id: "WO-2025-0444", job: "JOB-2025-0233", department: "Transport", assignee: "Mohammed Hassan", status: "In Progress", date: "2025-11-23" },
          { id: "WO-2025-0443", job: "JOB-2025-0232", department: "Warehouse", assignee: "Fatima Al-Kuwari", status: "Pending", date: "2025-11-22" },
        ];
      case "Warehouse-Receipt":
        return [
          { id: "WHR-2025-0089", supplier: "Al Jazeera Suppliers", location: "Main Warehouse - A1", items: "45", status: "Completed", date: "2025-11-25", value: "QAR 89,450" },
          { id: "WHR-2025-0088", supplier: "Qatar Imports", location: "Main Warehouse - B2", items: "32", status: "In Progress", date: "2025-11-24", value: "QAR 67,300" },
          { id: "WHR-2025-0087", supplier: "Gulf Trading Co", location: "Cold Storage - C1", items: "18", status: "Pending", date: "2025-11-23", value: "QAR 45,890" },
        ];
      case "Inventory":
        return [
          { id: "ITEM-0001", name: "Carton Boxes (Large)", location: "Main Warehouse - A1", quantity: "2,450", unit: "pcs", value: "QAR 12,250", status: "In Stock" },
          { id: "ITEM-0002", name: "Pallet Wrap Rolls", location: "Main Warehouse - B3", quantity: "450", unit: "rolls", value: "QAR 22,500", status: "Low Stock" },
          { id: "ITEM-0003", name: "Wooden Pallets", location: "Yard Storage - Y1", quantity: "890", unit: "pcs", value: "QAR 44,500", status: "In Stock" },
          { id: "ITEM-0004", name: "Strapping Bands", location: "Main Warehouse - A2", quantity: "120", unit: "boxes", value: "QAR 6,000", status: "Critical" },
        ];
      case "Stock-Transfer":
        return [
          { id: "WHT-2025-0234", from: "Main Warehouse - A1", to: "Distribution Center - D1", items: "23", status: "In Transit", date: "2025-11-24", value: "QAR 34,560" },
          { id: "WHT-2025-0233", from: "Cold Storage - C1", to: "Main Warehouse - B2", items: "15", status: "Completed", date: "2025-11-23", value: "QAR 45,890" },
          { id: "WHT-2025-0232", from: "Yard Storage - Y1", to: "Main Warehouse - A3", items: "40", status: "Pending", date: "2025-11-22", value: "QAR 28,900" },
        ];
      // Transport Module DocTypes
      case "Truck-Trailer-Master":
        return [
          { id: "TRK-045", type: "Tractor", make: "Volvo FH16", registration: "123-456", status: "LIVE", pool: "Pool A", mileage: "245,000 km", lastService: "2025-10-15" },
          { id: "TRL-032", type: "Trailer 40ft", make: "Schmitz Cargobull", registration: "789-012", status: "LIVE", pool: "Pool A", mileage: "180,000 km", lastService: "2025-11-01" },
          { id: "TRK-019", type: "Truck 10T", make: "Mercedes Actros", registration: "345-678", status: "REPAIR", pool: "Pool B", mileage: "312,000 km", lastService: "2025-09-20" },
          { id: "TRK-028", type: "Truck 7T", make: "Isuzu FTR", registration: "901-234", status: "LIVE", pool: "Pool B", mileage: "156,000 km", lastService: "2025-11-10" },
        ];
      case "Driver-Master":
        return [
          { id: "DRV-001", name: "Ahmed Al-Thani", license: "QA-12345678", expiry: "2026-05-15", pool: "Pool A", status: "On Duty", violations: "0", phone: "+974-5555-1234" },
          { id: "DRV-002", name: "Mohammed Hassan", license: "QA-23456789", expiry: "2025-12-20", pool: "Pool A", status: "On Duty", violations: "1", phone: "+974-5555-2345" },
          { id: "DRV-003", name: "Ali Rashid", license: "QA-34567890", expiry: "2026-08-30", pool: "Pool B", status: "Available", violations: "0", phone: "+974-5555-3456" },
          { id: "DRV-004", name: "Khalid Ahmad", license: "QA-45678901", expiry: "2025-11-25", pool: "Pool B", status: "On Duty", violations: "2", phone: "+974-5555-4567" },
        ];
      case "Trip":
        return [
          { id: "TRP-2025-0089", driver: "Ahmed Al-Thani", vehicle: "TRK-045", route: "Doha → Al Wakrah", status: "In Transit", progress: "65%", date: "2025-11-25", type: "Local" },
          { id: "TRP-2025-0088", driver: "Mohammed Hassan", vehicle: "TRK-032", route: "Hamad Port → Industrial Area", status: "Loading", progress: "15%", date: "2025-11-25", type: "Local" },
          { id: "TRP-2025-0087", driver: "Ali Rashid", vehicle: "TRK-019", route: "CY → Customer Site", status: "Delayed", progress: "80%", date: "2025-11-25", type: "Local" },
          { id: "TRP-2025-0086", driver: "Khalid Ahmad", vehicle: "TRK-028", route: "Doha → Abu Dhabi", status: "Completed", progress: "100%", date: "2025-11-24", type: "International" },
        ];
      case "Trip-Inquiry":
        return [
          { id: "TIN-2025-0156", customer: "Al Jazeera Trading", loadType: "Container 40ft", origin: "Hamad Port", destination: "Industrial Area", status: "Pending Assessment", date: "2025-11-25", priority: "Normal" },
          { id: "TIN-2025-0155", customer: "Qatar Imports", loadType: "Loose Cargo", origin: "Airport", destination: "Doha", status: "Assessed", date: "2025-11-25", priority: "Urgent" },
          { id: "TIN-2025-0154", customer: "Gulf Trading Co", loadType: "Container 20ft", origin: "CY", destination: "Al Khor", status: "Trip Created", date: "2025-11-24", priority: "Normal" },
        ];
      case "Console-Job":
        return [
          { id: "CON-2025-0089", workOrder: "WO-2025-0445", containers: "12", status: "In Progress", date: "2025-11-25", type: "Empty Return", completedSubJobs: "8/12" },
          { id: "CON-2025-0088", workOrder: "WO-2025-0444", containers: "8", status: "Completed", date: "2025-11-24", type: "Export Delivery", completedSubJobs: "8/8" },
        ];
      case "Third-Party-Trip":
        return [
          { id: "TPT-2025-0045", vendor: "Gulf Transport LLC", vehicle: "Vendor-TRK-123", route: "Doha → Mesaieed", status: "In Transit", date: "2025-11-25", cost: "QAR 1,200" },
          { id: "TPT-2025-0044", vendor: "Qatar Movers", vehicle: "Vendor-TRK-456", route: "Airport → Warehouse", status: "Completed", date: "2025-11-24", cost: "QAR 800" },
        ];
      case "MNR-Job":
        return [
          { id: "MNR-2025-0089", vehicle: "TRK-045", type: "Brake Service", status: "In Progress", startDate: "2025-11-25", estimatedCost: "QAR 2,500", technician: "Workshop Team A" },
          { id: "MNR-2025-0088", vehicle: "TRK-032", type: "Engine Repair", status: "Quality Check", startDate: "2025-11-24", estimatedCost: "QAR 8,900", technician: "Workshop Team B" },
          { id: "MNR-2025-0087", vehicle: "TRL-019", type: "Tire Replacement", status: "Completed", startDate: "2025-11-23", estimatedCost: "QAR 3,200", technician: "Workshop Team A" },
        ];
      case "Scheduled-Maintenance":
        return [
          { id: "SCH-2025-0234", vehicle: "TRK-045", type: "Regular Service", dueDate: "2025-11-28", lastService: "2025-10-15", mileage: "245,000 km", status: "Scheduled" },
          { id: "SCH-2025-0233", vehicle: "TRK-028", type: "Oil Change", dueDate: "2025-11-30", lastService: "2025-11-10", mileage: "156,000 km", status: "Scheduled" },
          { id: "SCH-2025-0232", vehicle: "TRL-032", type: "Annual Inspection", dueDate: "2025-11-27", lastService: "2024-11-27", mileage: "180,000 km", status: "Overdue" },
        ];
      case "MNR-Inquiry":
        return [
          { id: "MNRI-2025-0089", vehicle: "TRK-019", reportedBy: "Ahmed Al-Thani", issue: "Brake noise", status: "Pending Assessment", date: "2025-11-25", priority: "High" },
          { id: "MNRI-2025-0088", vehicle: "TRK-045", reportedBy: "Workshop", issue: "Routine inspection", status: "Assessed", date: "2025-11-24", priority: "Normal" },
        ];
      case "Tire-Management":
        return [
          { id: "TIRE-2025-1234", specification: "315/80R22.5 Michelin", vehicle: "TRK-045", position: "Front Left", mileage: "45,000 km", status: "Active", installDate: "2025-06-15" },
          { id: "TIRE-2025-1235", specification: "315/80R22.5 Michelin", vehicle: "TRK-045", position: "Front Right", mileage: "45,000 km", status: "Active", installDate: "2025-06-15" },
          { id: "TIRE-2025-1236", specification: "385/65R22.5 Bridgestone", vehicle: "TRL-032", position: "Rear Axle 1 - Left", mileage: "32,000 km", status: "Rotation Due", installDate: "2025-08-20" },
        ];
      case "Fuel-Fleet-Card":
        return [
          { id: "FUEL-2025-11-045", vehicle: "TRK-045", date: "2025-11-25", litres: "150", cost: "QAR 255", odometer: "245,120 km", efficiency: "3.2 km/L" },
          { id: "FUEL-2025-11-032", vehicle: "TRK-032", date: "2025-11-24", litres: "120", cost: "QAR 204", odometer: "180,450 km", efficiency: "3.5 km/L" },
          { id: "FUEL-2025-11-019", vehicle: "TRK-019", date: "2025-11-23", litres: "135", cost: "QAR 230", odometer: "312,890 km", efficiency: "2.9 km/L" },
        ];
      case "Gate-Pass-Request":
        return [
          { id: "GP-2025-0234", driver: "Ahmed Al-Thani", vehicle: "TRK-045", site: "Hamad Port", validFrom: "2025-11-20", validTo: "2025-12-20", status: "Active" },
          { id: "GP-2025-0233", driver: "Mohammed Hassan", vehicle: "TRK-032", site: "Industrial Area Zone A", validFrom: "2025-11-15", validTo: "2025-12-15", status: "Active" },
          { id: "GP-2025-0232", driver: "Ali Rashid", vehicle: "TRK-019", site: "QFZ Customs", validFrom: "2025-10-01", validTo: "2025-11-30", status: "Expiring Soon" },
        ];
      case "Traffic-Violation":
        return [
          { id: "VIO-2025-0089", driver: "Mohammed Hassan", vehicle: "TRK-032", violation: "Speeding", fine: "QAR 500", date: "2025-11-23", status: "Pending Payment", deductFromSalary: "Yes" },
          { id: "VIO-2025-0088", driver: "Khalid Ahmad", vehicle: "TRK-028", violation: "Parking Violation", fine: "QAR 200", date: "2025-11-20", status: "Paid", deductFromSalary: "Yes" },
        ];
      case "Driver-Handover":
        return [
          { id: "DHO-2025-0045", fromDriver: "Ahmed Al-Thani", toDriver: "Ali Rashid", vehicle: "TRK-045", date: "2025-11-25", reason: "Shift Change", status: "Completed" },
          { id: "DHO-2025-0044", fromDriver: "Mohammed Hassan", toDriver: "Khalid Ahmad", vehicle: "TRK-032", date: "2025-11-24", reason: "Leave", status: "Pending" },
        ];
      case "License-Renewal":
        return [
          { id: "LIC-RNW-2025-045", driver: "Mohammed Hassan", currentExpiry: "2025-12-20", renewalDue: "2025-11-20", status: "In Progress", licenseNumber: "QA-23456789" },
          { id: "LIC-RNW-2025-044", driver: "Khalid Ahmad", currentExpiry: "2025-11-25", renewalDue: "2025-10-25", status: "Urgent", licenseNumber: "QA-45678901" },
        ];
      case "Registration-Renewal":
        return [
          { id: "REG-RNW-2025-089", vehicle: "TRK-045", currentExpiry: "2025-12-15", renewalDue: "2025-11-15", status: "Scheduled", registrationNo: "123-456" },
          { id: "REG-RNW-2025-088", vehicle: "TRL-032", currentExpiry: "2025-12-20", renewalDue: "2025-11-20", status: "Pending", registrationNo: "789-012" },
        ];
      case "Insurance-Tracking":
        return [
          { id: "INS-2025-045", vehicle: "TRK-045", provider: "Qatar Insurance", policyNo: "QIC-2025-12345", expiry: "2025-12-31", gracePeriod: "2026-01-31", status: "Active" },
          { id: "INS-2025-032", vehicle: "TRK-032", provider: "Doha Insurance", policyNo: "DIC-2025-67890", expiry: "2025-11-30", gracePeriod: "2025-12-30", status: "Expiring Soon" },
        ];
      case "Road-Permit":
        return [
          { id: "PRM-2025-089", vehicle: "TRK-045", permitType: "International", countries: "UAE, Saudi Arabia", expiry: "2026-06-30", status: "Active" },
          { id: "PRM-2025-088", vehicle: "TRK-019", permitType: "Domestic", zones: "All Qatar", expiry: "2025-12-31", status: "Active" },
        ];
      case "Workshop-Inventory":
        return [
          { id: "WSINV-0001", itemName: "Engine Oil 15W-40", quantity: "45", unit: "liters", reorderLevel: "20", status: "In Stock", cost: "QAR 25/liter" },
          { id: "WSINV-0002", itemName: "Brake Pads - Heavy Duty", quantity: "8", unit: "sets", reorderLevel: "10", status: "Low Stock", cost: "QAR 450/set" },
          { id: "WSINV-0003", itemName: "Air Filter", quantity: "2", unit: "pcs", reorderLevel: "5", status: "Critical", cost: "QAR 120/pc" },
          { id: "WSINV-0004", itemName: "Tires 315/80R22.5", quantity: "12", unit: "pcs", reorderLevel: "8", status: "In Stock", cost: "QAR 850/pc" },
        ];
      
      default:
        return [];
    }
  };

  const listData = getListData();

  const getColumns = () => {
    switch (docType) {
      case "Customer-Order":
        return ["ID", "Customer", "Priority", "Status", "Date", "Items", "Method", "Actions"];
      case "Stock-Preallocation":
        return ["ID", "Order", "Method", "Status", "Date", "Items", "Feasibility", "Actions"];
      case "Pick-List":
        return ["ID", "Order", "Picker", "Status", "Date", "Items", "Picked", "Actions"];
      case "Load-Consolidation":
        return ["ID", "Truck", "Loads", "Status", "Date", "Weight", "Volume", "Actions"];
      case "Delivery-Order":
        return ["ID", "Truck", "Customer", "Status", "Date", "Loads", "Actions"];
      case "Goods-Dispatch":
        return ["ID", "Delivery", "Truck", "Status", "Date", "Time", "Actions"];
      case "Internal-Transfer":
        return ["ID", "Item", "From", "To", "Status", "Date", "Qty", "Actions"];
      case "ASN":
        return ["ID", "Customer", "Warehouse", "Status", "Date", "Items", "Integration", "Actions"];
      case "Receiving-Tally":
        return ["ID", "ASN", "Customer", "Status", "Date", "Discrepancies", "Items", "Actions"];
      case "LPN-Generation":
        return ["Batch ID", "RTS", "Warehouse", "Type", "Status", "Date", "LPNs", "Actions"];
      case "Put-Away-List":
        return ["ID", "Job", "Warehouse", "Status", "Date", "Items", "ASRS", "Actions"];
      case "NCR":
        return ["ID", "RTS", "Type", "Item", "Status", "Date", "Severity", "Actions"];
      case "Quarantine":
        return ["ID", "Item", "NCR", "Quantity", "Status", "Date", "Decision", "Actions"];
      case "GRN":
        return ["ID", "RTS", "Customer", "Status", "Date", "Value", "Items", "Actions"];
      case "Enquiry":
        return ["ID", "Customer", "Service", "Status", "Date", "Est. Value", "Actions"];
      case "Job":
        return ["Job ID", "Customer", "Type", "Status", "Date", "Revenue", "Health", "Actions"];
      case "Work-Order":
        return ["WO ID", "Job", "Department", "Assignee", "Status", "Date", "Actions"];
      case "Warehouse-Receipt":
        return ["Receipt ID", "Supplier", "Location", "Items", "Status", "Date", "Value", "Actions"];
      case "Inventory":
        return ["Item ID", "Name", "Location", "Quantity", "Unit", "Value", "Status", "Actions"];
      case "Stock-Transfer":
        return ["Transfer ID", "From", "To", "Items", "Status", "Date", "Value", "Actions"];
      // Transport Module DocTypes
      case "Truck-Trailer-Master":
        return ["ID", "Type", "Make", "Registration", "Status", "Pool", "Mileage", "Last Service", "Actions"];
      case "Driver-Master":
        return ["ID", "Name", "License", "Expiry", "Pool", "Status", "Violations", "Phone", "Actions"];
      case "Trip":
        return ["ID", "Driver", "Vehicle", "Route", "Status", "Progress", "Date", "Type", "Actions"];
      case "Trip-Inquiry":
        return ["ID", "Customer", "Load Type", "Origin", "Destination", "Status", "Date", "Priority", "Actions"];
      case "Console-Job":
        return ["ID", "Work Order", "Containers", "Status", "Date", "Type", "Completed Sub Jobs", "Actions"];
      case "Third-Party-Trip":
        return ["ID", "Vendor", "Vehicle", "Route", "Status", "Date", "Cost", "Actions"];
      case "MNR-Job":
        return ["ID", "Vehicle", "Type", "Status", "Start Date", "Estimated Cost", "Technician", "Actions"];
      case "Scheduled-Maintenance":
        return ["ID", "Vehicle", "Type", "Due Date", "Last Service", "Mileage", "Status", "Actions"];
      case "MNR-Inquiry":
        return ["ID", "Vehicle", "Reported By", "Issue", "Status", "Date", "Priority", "Actions"];
      case "Tire-Management":
        return ["ID", "Specification", "Vehicle", "Position", "Mileage", "Status", "Install Date", "Actions"];
      case "Fuel-Fleet-Card":
        return ["ID", "Vehicle", "Date", "Litres", "Cost", "Odometer", "Efficiency", "Actions"];
      case "Gate-Pass-Request":
        return ["ID", "Driver", "Vehicle", "Site", "Valid From", "Valid To", "Status", "Actions"];
      case "Traffic-Violation":
        return ["ID", "Driver", "Vehicle", "Violation", "Fine", "Date", "Status", "Deduct From Salary", "Actions"];
      case "Driver-Handover":
        return ["ID", "From Driver", "To Driver", "Vehicle", "Date", "Reason", "Status", "Actions"];
      case "License-Renewal":
        return ["ID", "Driver", "Current Expiry", "Renewal Due", "Status", "License Number", "Actions"];
      case "Registration-Renewal":
        return ["ID", "Vehicle", "Current Expiry", "Renewal Due", "Status", "Registration No", "Actions"];
      case "Insurance-Tracking":
        return ["ID", "Vehicle", "Provider", "Policy No", "Expiry", "Grace Period", "Status", "Actions"];
      case "Road-Permit":
        return ["ID", "Vehicle", "Permit Type", "Countries/Zones", "Expiry", "Status", "Actions"];
      case "Workshop-Inventory":
        return ["ID", "Item Name", "Quantity", "Unit", "Reorder Level", "Status", "Cost", "Actions"];
      default:
        return ["ID", "Name", "Status", "Date", "Actions"];
    }
  };

  const columns = getColumns();

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "in stock":
        return "default";
      case "in progress":
      case "in transit":
      case "quoted":
        return "secondary";
      case "pending":
      case "open":
      case "low stock":
        return "outline";
      case "critical":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getHealthBadge = (health: string) => {
    const colors = {
      Green: "bg-green-100 text-green-800 border-green-300",
      Yellow: "bg-yellow-100 text-yellow-800 border-yellow-300",
      Red: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[health as keyof typeof colors] || "";
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">{docType.replace("-", " ")}</h1>
          <p className="text-gray-600">{listData.length} records</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button 
            size="sm"
            onClick={() => onNavigate("form", undefined, docType, "new")}
          >
            <Plus className="w-4 h-4 mr-2" />
            New {docType.replace("-", " ")}
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="p-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder={`Search ${docType.replace("-", " ")}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
            </SelectContent>
          </Select>
          {docType === "Job" && (
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by health" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Health Status</SelectItem>
                <SelectItem value="green">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    Green (Healthy)
                  </div>
                </SelectItem>
                <SelectItem value="yellow">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    Yellow (Warning)
                  </div>
                </SelectItem>
                <SelectItem value="red">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    Red (Critical)
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          )}
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>
      </Card>

      {/* List Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              {columns.map((col, index) => (
                <TableHead key={index} className="text-gray-700">
                  {col}
                  {index < columns.length - 1 && <ChevronDown className="inline w-3 h-3 ml-1" />}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {listData.map((row: any, rowIndex) => (
              <TableRow 
                key={rowIndex}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  // Special handling for Job docType - navigate to detail view instead of form
                  if (docType === "Job") {
                    onNavigate("detail", undefined, docType, row.id);
                  } else {
                    onNavigate("form", undefined, docType, row.id);
                  }
                }}
              >
                {Object.keys(row).slice(0, -1).map((key, colIndex) => {
                  const value = row[key];
                  
                  if (key === "status") {
                    return (
                      <TableCell key={colIndex}>
                        <Badge variant={getStatusBadgeVariant(value)}>
                          {value}
                        </Badge>
                      </TableCell>
                    );
                  }
                  
                  if (key === "health") {
                    return (
                      <TableCell key={colIndex}>
                        <Badge className={getHealthBadge(value)}>
                          {value}
                        </Badge>
                      </TableCell>
                    );
                  }
                  
                  if (key === "type") {
                    return (
                      <TableCell key={colIndex}>
                        <Badge variant={value === "Mother" ? "default" : "secondary"}>
                          {value}
                        </Badge>
                      </TableCell>
                    );
                  }
                  
                  return (
                    <TableCell key={colIndex} className="text-gray-900">
                      {value}
                    </TableCell>
                  );
                })}
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        onNavigate("form", undefined, docType, row.id);
                      }}>
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        onNavigate("form", undefined, docType, row.id);
                      }}>
                        Edit
                      </DropdownMenuItem>
                      {docType === "Job" && (
                        <DropdownMenuItem onClick={(e) => {
                          e.stopPropagation();
                          onNavigate("detail", undefined, docType, row.id);
                        }}>
                          View Job Hierarchy (Mother/Child)
                        </DropdownMenuItem>
                      )}
                      {docType === "Enquiry" && (
                        <>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            alert("Converting to Quotation: " + row.id);
                          }}>
                            Convert to Quotation
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            alert("Creating Job from Enquiry: " + row.id);
                          }}>
                            Create Job
                          </DropdownMenuItem>
                        </>
                      )}
                      {(docType === "Customer-Order" || docType === "ASN") && (
                        <DropdownMenuItem onClick={(e) => {
                          e.stopPropagation();
                          alert("Viewing tracking for: " + row.id);
                        }}>
                          Track Status
                        </DropdownMenuItem>
                      )}
                      {docType === "Internal-Transfer" && (
                        <>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            alert("Viewing transfer slip for: " + row.id);
                          }}>
                            View Transfer Slip
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            alert("Viewing custodian chain for: " + row.id);
                          }}>
                            View Custodian Chain
                          </DropdownMenuItem>
                        </>
                      )}
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        alert("Duplicating: " + row.id);
                      }}>
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        alert("Printing: " + row.id);
                      }}>
                        Print
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        alert("Exporting: " + row.id);
                      }}>
                        Export
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-red-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm("Are you sure you want to delete this record?")) {
                            alert("Deleting: " + row.id);
                          }
                        }}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}