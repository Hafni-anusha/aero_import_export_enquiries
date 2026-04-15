// Customs Clearance List Data for all DocTypes

export const customsListData: Record<string, any[]> = {
  "JIP": [
    { id: "JIP-2025-0089", customer: "Al Jazeera Trading", blNumber: "BL-2025-123456", eta: "2025-12-01", mode: "Sea", gateway: "Hamad Port", status: "JIP Created", jobColor: "Green" },
    { id: "JIP-2025-0090", customer: "Qatar Imports Co", blNumber: "AWB-2025-456789", eta: "2025-11-28", mode: "Air", gateway: "HIA", status: "Approaching ETA", jobColor: "Yellow" },
    { id: "JIP-2025-0091", customer: "Gulf Trading LLC", blNumber: "BL-2025-789012", eta: "2025-11-30", mode: "Sea", gateway: "Hamad Port", status: "JIP Created", jobColor: "Green" },
    { id: "JIP-2025-0092", customer: "Doha Electronics", blNumber: "LAND-2025-345678", eta: "2025-11-27", mode: "Land", gateway: "Abu Samra", status: "Ready for Conversion", jobColor: "Red" },
    { id: "JIP-2025-0093", customer: "Medical Supplies Co", blNumber: "AWB-2025-567890", eta: "2025-12-02", mode: "Air", gateway: "HIA", status: "JIP Created", jobColor: "Green" },
  ],
  
  "Import-Job-Sea": [
    { id: "IMP-SEA-2025-0089", customer: "Al Jazeera Trading", blNumber: "BL-2025-123456", gateway: "Hamad Port", status: "In Clearance", bayanNumber: "BY-2025-123456", duty: "QAR 2,500" },
    { id: "IMP-SEA-2025-0088", customer: "Qatar Imports Co", blNumber: "BL-2025-123455", gateway: "Hamad Port", status: "Cleared", bayanNumber: "BY-2025-123455", duty: "QAR 3,200" },
    { id: "IMP-SEA-2025-0087", customer: "Gulf Trading LLC", blNumber: "BL-2025-123454", gateway: "Mesaieed Port", status: "Delivered", bayanNumber: "BY-2025-123454", duty: "QAR 1,800" },
  ],
  
  "Import-Job-Air": [
    { id: "IMP-AIR-2025-0089", customer: "Doha Electronics", awbNumber: "AWB-2025-456789", gateway: "HIA", status: "Gate Pass Issued", bayanNumber: "BY-2025-456789", duty: "QAR 4,500" },
    { id: "IMP-AIR-2025-0088", customer: "Tech Solutions Qatar", awbNumber: "AWB-2025-456788", gateway: "HIA", status: "In Inspection", bayanNumber: "BY-2025-456788", duty: "QAR 5,200" },
    { id: "IMP-AIR-2025-0087", customer: "Medical Supplies Co", awbNumber: "AWB-2025-456787", gateway: "HIA", status: "Cleared", bayanNumber: "BY-2025-456787", duty: "QAR 2,100" },
  ],
  
  "Import-Job-Land": [
    { id: "IMP-LAND-2025-0089", customer: "Border Trading Co", truckNumber: "TRK-045", gateway: "Abu Samra", status: "At Border", bayanNumber: "BY-LAND-2025-0089", duty: "QAR 1,500" },
    { id: "IMP-LAND-2025-0088", customer: "GCC Logistics", truckNumber: "TRK-032", gateway: "Abu Samra", status: "Cleared", bayanNumber: "BY-LAND-2025-0088", duty: "QAR 800" },
  ],
  
  "Export-Job-Sea": [
    { id: "EXP-SEA-2025-0089", customer: "Export Traders Qatar", blNumber: "BL-EXP-2025-123456", gateway: "Hamad Port", destination: "Singapore", status: "Cleared", bayanNumber: "BY-EXP-2025-123456", containers: "2" },
    { id: "EXP-SEA-2025-0088", customer: "Marine Exports LLC", blNumber: "BL-EXP-2025-123455", gateway: "Hamad Port", destination: "India", status: "In Process", bayanNumber: "BY-EXP-2025-123455", containers: "1" },
    { id: "EXP-SEA-2025-0087", customer: "Gulf Shipping Co", blNumber: "BL-EXP-2025-123454", gateway: "Mesaieed Port", destination: "China", status: "Stuffing", bayanNumber: "", containers: "3" },
  ],
  
  "Export-Job-Air": [
    { id: "EXP-AIR-2025-0089", customer: "Air Cargo Qatar", awbNumber: "AWB-EXP-2025-456789", gateway: "HIA", destination: "London", status: "Cleared", bayanNumber: "BY-AIR-EXP-2025-456789", weight: "450 kg" },
    { id: "EXP-AIR-2025-0088", customer: "Fast Export Co", awbNumber: "AWB-EXP-2025-456788", gateway: "HIA", destination: "Dubai", status: "In Process", bayanNumber: "BY-AIR-EXP-2025-456788", weight: "235 kg" },
    { id: "EXP-AIR-2025-0087", customer: "Express Logistics", awbNumber: "AWB-EXP-2025-456787", gateway: "HIA", destination: "Frankfurt", status: "X-Ray Inspection", bayanNumber: "", weight: "680 kg" },
  ],
  
  "Export-Job-Land": [
    { id: "EXP-LAND-2025-0089", customer: "Land Transport Exports", truckNumber: "TRK-045", gateway: "Abu Samra", destination: "Saudi Arabia", status: "Cleared", bayanNumber: "BY-LAND-EXP-2025-0089", weight: "12,000 kg" },
    { id: "EXP-LAND-2025-0088", customer: "GCC Trading Co", truckNumber: "TRK-032", gateway: "Abu Samra", destination: "UAE", status: "At Border", bayanNumber: "BY-LAND-EXP-2025-0088", weight: "8,500 kg" },
  ],
  
  "Re-Export-Job": [
    { id: "REEXP-2025-0089", originalImport: "IMP-SEA-2025-0045", customer: "Al Jazeera Trading", reason: "Quality Issue", status: "Transfer Application Filed", bayanNumber: "BY-REEXP-2025-0089", refundAmount: "QAR 5,000" },
    { id: "REEXP-2025-0088", originalImport: "IMP-AIR-2025-0034", customer: "Tech Solutions Qatar", reason: "Wrong Specification", status: "Pending Approval", bayanNumber: "BY-REEXP-2025-0088", refundAmount: "QAR 3,200" },
    { id: "REEXP-2025-0087", originalImport: "IMP-SEA-2025-0033", customer: "Gulf Trading LLC", reason: "Temporary Job Re-export", status: "Cleared", bayanNumber: "BY-REEXP-2025-0087", refundAmount: "QAR 8,500" },
  ],
  
  "Bayan-Declaration": [
    { id: "BY-2025-123456", jobRef: "IMP-SEA-2025-0089", type: "Import", gateway: "Hamad Port", filingDate: "2025-11-25", hsCode: "8517.62.00", status: "Released", duty: "QAR 2,500" },
    { id: "BY-2025-456789", jobRef: "IMP-AIR-2025-0089", type: "Import", gateway: "HIA", filingDate: "2025-11-24", hsCode: "8471.30.00", status: "Pending Inspection", duty: "QAR 4,500" },
    { id: "BY-EXP-2025-123456", jobRef: "EXP-SEA-2025-0089", type: "Export", gateway: "Hamad Port", filingDate: "2025-11-23", hsCode: "2710.19.00", status: "Released", duty: "QAR 0" },
  ],
  
  "Temporary-Import": [
    { id: "TEMP-IMP-2025-0089", importJob: "IMP-SEA-2025-0045", customer: "Exhibition Organizer", depositType: "Bank Guarantee", depositAmount: "QAR 5,000", reExportDeadline: "2026-05-25", status: "Active", refundStatus: "Pending Re-Export", daysRemaining: "162" },
    { id: "TEMP-IMP-2025-0088", importJob: "IMP-AIR-2025-0034", customer: "Trade Show Qatar", depositType: "Cash Deposit", depositAmount: "QAR 3,200", reExportDeadline: "2026-04-15", status: "Active", refundStatus: "Pending Re-Export", daysRemaining: "122" },
    { id: "TEMP-IMP-2025-0087", importJob: "IMP-SEA-2025-0033", customer: "Film Production Co", depositType: "Bank Guarantee", depositAmount: "QAR 8,500", reExportDeadline: "2025-12-31", status: "Re-Export Completed", refundStatus: "Refunded", daysRemaining: "0" },
    { id: "TEMP-IMP-2025-0086", importJob: "IMP-AIR-2025-0032", customer: "Event Management Qatar", depositType: "Cash Deposit", depositAmount: "QAR 12,000", reExportDeadline: "2026-01-15", status: "Active", refundStatus: "Pending Re-Export", daysRemaining: "32" },
    { id: "TEMP-IMP-2025-0085", importJob: "IMP-SEA-2025-0031", customer: "Sports Equipment Rental", depositType: "Bank Guarantee", depositAmount: "QAR 15,500", reExportDeadline: "2026-03-20", status: "Approaching Deadline", refundStatus: "Pending Re-Export", daysRemaining: "96" },
  ],
  
  "EOC-Job": [
    { id: "EOC-2025-0089", customer: "Diplomatic Mission - UK", cargo: "Embassy Equipment", reason: "Diplomatic Exemption", status: "Approved", exemptionAmount: "QAR 12,500", approvalDate: "2025-11-20", bayanNumber: "BY-EOC-2025-0089" },
    { id: "EOC-2025-0088", customer: "Ministry of Health", cargo: "Medical Equipment", reason: "Government Import", status: "In Review", exemptionAmount: "QAR 25,000", approvalDate: "", bayanNumber: "" },
    { id: "EOC-2025-0087", customer: "Hamad Medical Corp", cargo: "Hospital Machinery", reason: "Healthcare Exemption", status: "Approved", exemptionAmount: "QAR 45,000", approvalDate: "2025-11-18", bayanNumber: "BY-EOC-2025-0087" },
  ],
  
  "Transfer-Application": [
    { id: "TRAPP-2025-0089", tempImport: "TEMP-IMP-2025-0089", reExportJob: "REEXP-2025-0089", filingDate: "2025-11-24", status: "Approved", linkStatus: "Import-Export Linked", approvedBy: "Customs Authority" },
    { id: "TRAPP-2025-0088", tempImport: "TEMP-IMP-2025-0088", reExportJob: "REEXP-2025-0088", filingDate: "2025-11-22", status: "Pending Review", linkStatus: "Awaiting Approval", approvedBy: "" },
    { id: "TRAPP-2025-0087", tempImport: "TEMP-IMP-2025-0087", reExportJob: "REEXP-2025-0087", filingDate: "2025-11-20", status: "Approved", linkStatus: "Refund Processed", approvedBy: "Customs Authority" },
  ],
  
  "Duty-Payment-Request": [
    { id: "DPR-2025-0089", jobRef: "IMP-SEA-2025-0089", bayanNumber: "BY-2025-123456", bayanPages: "3", dutyAmount: "QAR 2,500", handlingCharges: "QAR 500", totalAmount: "QAR 3,000", status: "Approved" },
    { id: "DPR-2025-0088", jobRef: "IMP-AIR-2025-0089", bayanNumber: "BY-2025-456789", bayanPages: "5", dutyAmount: "QAR 4,500", handlingCharges: "QAR 800", totalAmount: "QAR 5,300", status: "Pending Approval" },
    { id: "DPR-2025-0087", jobRef: "IMP-LAND-2025-0089", bayanNumber: "BY-LAND-2025-0089", bayanPages: "2", dutyAmount: "QAR 1,500", handlingCharges: "QAR 300", totalAmount: "QAR 1,800", status: "Paid" },
  ],
  
  "Cost-Entry-Customs": [
    { id: "CE-CUST-2025-0234", jobRef: "IMP-SEA-2025-0089", costType: "Port Handling", amount: "QAR 800", vendor: "Mwani Qatar", date: "2025-11-25", status: "Recorded", receipt: "Uploaded" },
    { id: "CE-CUST-2025-0235", jobRef: "IMP-AIR-2025-0089", costType: "QAS Handling", amount: "QAR 1,200", vendor: "Qatar Aviation Services", date: "2025-11-24", status: "Recorded", receipt: "Uploaded" },
    { id: "CE-CUST-2025-0236", jobRef: "IMP-SEA-2025-0088", costType: "Inspection Fee", amount: "QAR 350", vendor: "Customs", date: "2025-11-23", status: "Pending Verification", receipt: "Pending" },
    { id: "CE-CUST-2025-0237", jobRef: "IMP-LAND-2025-0089", costType: "Border Fees", amount: "QAR 450", vendor: "Abu Samra Customs", date: "2025-11-24", status: "Recorded", receipt: "Uploaded" },
    { id: "CE-CUST-2025-0238", jobRef: "EXP-SEA-2025-0089", costType: "Stuffing Charges", amount: "QAR 600", vendor: "Port Services", date: "2025-11-22", status: "Recorded", receipt: "Uploaded" },
  ],
  
  "Performa-Invoice": [
    { id: "PI-CUST-2025-0089", jip: "JIP-2025-0089", customer: "Al Jazeera Trading", estimatedDuty: "QAR 2,500", estimatedHandling: "QAR 1,500", totalEstimate: "QAR 4,000", issueDate: "2025-11-20", status: "Sent" },
    { id: "PI-CUST-2025-0090", jip: "JIP-2025-0090", customer: "Qatar Imports Co", estimatedDuty: "QAR 4,500", estimatedHandling: "QAR 2,000", totalEstimate: "QAR 6,500", issueDate: "2025-11-21", status: "Approved" },
    { id: "PI-CUST-2025-0091", jip: "JIP-2025-0091", customer: "Gulf Trading LLC", estimatedDuty: "QAR 1,800", estimatedHandling: "QAR 1,000", totalEstimate: "QAR 2,800", issueDate: "2025-11-22", status: "Sent" },
  ],
  
  "Customer-Invoice-Customs": [
    { id: "INV-CUST-2025-0089", jobRef: "IMP-SEA-2025-0089", customer: "Al Jazeera Trading", actualDuty: "QAR 2,500", handling: "QAR 800", transport: "QAR 1,200", total: "QAR 4,500", issueDate: "2025-11-26", status: "Paid", paymentDate: "2025-11-28" },
    { id: "INV-CUST-2025-0090", jobRef: "IMP-AIR-2025-0089", customer: "Doha Electronics", actualDuty: "QAR 4,500", handling: "QAR 1,200", transport: "QAR 0", total: "QAR 5,700", issueDate: "2025-11-25", status: "Pending Payment", paymentDate: "" },
    { id: "INV-CUST-2025-0091", jobRef: "EXP-SEA-2025-0089", customer: "Export Traders Qatar", actualDuty: "QAR 0", handling: "QAR 600", transport: "QAR 1,500", total: "QAR 2,100", issueDate: "2025-11-24", status: "Paid", paymentDate: "2025-11-26" },
  ],
  
  "Document-Repository": [
    { id: "DOC-2025-1234", jobRef: "IMP-SEA-2025-0089", documentType: "BL (Bill of Lading)", uploadDate: "2025-11-20", uploadedBy: "Ahmed Hassan", status: "Verified", category: "Shipping Documents" },
    { id: "DOC-2025-1235", jobRef: "IMP-SEA-2025-0089", documentType: "Commercial Invoice", uploadDate: "2025-11-20", uploadedBy: "Ahmed Hassan", status: "Verified", category: "Shipping Documents" },
    { id: "DOC-2025-1236", jobRef: "IMP-AIR-2025-0089", documentType: "AWB (Air Waybill)", uploadDate: "2025-11-21", uploadedBy: "Mohammed Ali", status: "Pending Verification", category: "Shipping Documents" },
    { id: "DOC-2025-1237", jobRef: "IMP-SEA-2025-0089", documentType: "Bayan Declaration", uploadDate: "2025-11-25", uploadedBy: "System", status: "Verified", category: "Customs Documents" },
    { id: "DOC-2025-1238", jobRef: "IMP-SEA-2025-0089", documentType: "Packing List", uploadDate: "2025-11-20", uploadedBy: "Ahmed Hassan", status: "Verified", category: "Shipping Documents" },
  ],
  
  "Delivery-Order-Customs": [
    { id: "DO-CUST-2025-0089", jobRef: "IMP-SEA-2025-0089", issueDate: "2025-11-25", validUntil: "2025-12-05", containerNumber: "CNTR-123456", status: "Active", usedDate: "2025-11-26", fees: "QAR 150" },
    { id: "DO-CUST-2025-0088", jobRef: "IMP-SEA-2025-0088", issueDate: "2025-11-24", validUntil: "2025-12-04", containerNumber: "CNTR-123455", status: "Used", usedDate: "2025-11-25", fees: "QAR 150" },
    { id: "DO-CUST-2025-0087", jobRef: "IMP-SEA-2025-0087", issueDate: "2025-11-23", validUntil: "2025-12-03", containerNumber: "CNTR-123454", status: "Expired", usedDate: "", fees: "QAR 150" },
  ],
  
  "Gate-Pass-Customs": [
    { id: "GP-CUST-2025-0089", jobRef: "IMP-AIR-2025-0089", issueDate: "2025-11-24", vehicle: "TRK-045", driver: "Ahmed Al-Thani", gateway: "HIA", status: "Used", entryTime: "14:30", exitTime: "16:45" },
    { id: "GP-CUST-2025-0088", jobRef: "IMP-AIR-2025-0088", issueDate: "2025-11-25", vehicle: "TRK-032", driver: "Mohammed Hassan", gateway: "HIA", status: "Active", entryTime: "", exitTime: "" },
    { id: "GP-CUST-2025-0087", jobRef: "EXP-AIR-2025-0089", issueDate: "2025-11-23", vehicle: "TRK-019", driver: "Khalid Ahmad", gateway: "HIA", status: "Used", entryTime: "09:15", exitTime: "11:30" },
  ],
  
  "POD": [
    { id: "POD-2025-0089", jobRef: "IMP-SEA-2025-0089", customer: "Al Jazeera Trading", deliveryDate: "2025-11-26", deliveryTime: "10:30", receivedBy: "Ahmed Al-Thani", signatureStatus: "Signed", status: "Completed" },
    { id: "POD-2025-0088", jobRef: "IMP-SEA-2025-0088", customer: "Qatar Imports Co", deliveryDate: "2025-11-25", deliveryTime: "15:45", receivedBy: "Khalid Mohammed", signatureStatus: "Signed", status: "Completed" },
    { id: "POD-2025-0087", jobRef: "IMP-AIR-2025-0087", customer: "Medical Supplies Co", deliveryDate: "2025-11-24", deliveryTime: "08:00", receivedBy: "Dr. Fatima Ali", signatureStatus: "Signed", status: "Completed" },
  ],
  
  "Card-Holder": [
    { id: "CH-001", employeeName: "Ahmed Hassan", cardNumber: "CARD-12345678", authorizedGateways: "All", cardExpiry: "2026-12-31", status: "Active", totalJobs: "156", lastActivity: "2025-11-25" },
    { id: "CH-002", employeeName: "Mohammed Ali", cardNumber: "CARD-23456789", authorizedGateways: "Sea Only", cardExpiry: "2026-06-30", status: "Active", totalJobs: "89", lastActivity: "2025-11-24" },
    { id: "CH-003", employeeName: "Khalid Ahmad", cardNumber: "CARD-34567890", authorizedGateways: "Air Only", cardExpiry: "2025-12-15", status: "Expiring Soon", totalJobs: "67", lastActivity: "2025-11-23" },
  ],
  
  "Card-Transaction": [
    { id: "CT-2025-1234", cardHolder: "Ahmed Hassan", jobRef: "IMP-SEA-2025-0089", bayanNumber: "BY-2025-123456", gateway: "Hamad Port", transactionDate: "2025-11-25", amount: "QAR 2,500", status: "Completed" },
    { id: "CT-2025-1235", cardHolder: "Mohammed Ali", jobRef: "IMP-SEA-2025-0088", bayanNumber: "BY-2025-123455", gateway: "Hamad Port", transactionDate: "2025-11-24", amount: "QAR 3,200", status: "Completed" },
    { id: "CT-2025-1236", cardHolder: "Khalid Ahmad", jobRef: "IMP-AIR-2025-0089", bayanNumber: "BY-2025-456789", gateway: "HIA", transactionDate: "2025-11-24", amount: "QAR 4,500", status: "Pending Verification" },
  ],
  
  "Payment-Tracking": [
    { id: "PT-2025-0089", jobRef: "IMP-SEA-2025-0089", paymentType: "Customs Duty", amount: "QAR 2,500", paymentMethod: "Card", cardHolder: "Ahmed Hassan", paymentDate: "2025-11-25", status: "Verified", receiptUploaded: "Yes" },
    { id: "PT-2025-0090", jobRef: "IMP-AIR-2025-0089", paymentType: "Handling Charges", amount: "QAR 1,200", paymentMethod: "Cash", cardHolder: "N/A", paymentDate: "2025-11-24", status: "Pending Verification", receiptUploaded: "No" },
    { id: "PT-2025-0091", jobRef: "EXP-SEA-2025-0089", paymentType: "Port Fees", amount: "QAR 600", paymentMethod: "Card", cardHolder: "Mohammed Ali", paymentDate: "2025-11-23", status: "Verified", receiptUploaded: "Yes" },
  ],
  
  "Risk-Flag": [
    { id: "RISK-2025-0001", cardHolder: "Khalid Ahmad", issue: "Card Nearing Expiry", severity: "Medium", bayanNumber: "BY-2025-456789", flagDate: "2025-11-23", status: "Open", resolution: "Pending renewal" },
    { id: "RISK-2025-0002", cardHolder: "System Alert", issue: "Bayan without Card Payment", severity: "High", bayanNumber: "BY-LAND-2025-0089", flagDate: "2025-11-22", status: "Investigating", resolution: "Under review" },
    { id: "RISK-2025-0003", cardHolder: "Ahmed Hassan", issue: "Duplicate Payment Attempt", severity: "Low", bayanNumber: "BY-2025-123456", flagDate: "2025-11-20", status: "Resolved", resolution: "Duplicate reversed" },
  ],
};