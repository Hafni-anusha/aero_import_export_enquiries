// CCQ - Container City Qatar List Data for all DocTypes

export const ccqListData: Record<string, any[]> = {
  "Container-Unit": [
    { id: "CCQ-CNT-001", containerSize: "20ft", type: "Self-Storage", climateControl: "No", location: "Zone A - Row 1", status: "Occupied", customer: "Ahmed Al-Thani", monthlyRate: "QAR 800", leaseEnd: "2026-03-15" },
    { id: "CCQ-CNT-002", containerSize: "40ft", type: "Self-Storage", climateControl: "Yes", location: "Zone A - Row 2", status: "Occupied", customer: "Sara Mohammed", monthlyRate: "QAR 1,800", leaseEnd: "2026-06-20" },
    { id: "CCQ-CNT-003", containerSize: "20ft", type: "Vehicle Storage", climateControl: "No", location: "Zone B - Row 1", status: "Occupied", customer: "John Smith", monthlyRate: "QAR 1,200", leaseEnd: "2026-01-10" },
    { id: "CCQ-CNT-004", containerSize: "40ft", type: "Self-Storage", climateControl: "Yes", location: "Zone A - Row 3", status: "Available", customer: "", monthlyRate: "QAR 1,800", leaseEnd: "" },
    { id: "CCQ-CNT-005", containerSize: "20ft", type: "Self-Storage", climateControl: "No", location: "Zone C - Row 1", status: "Occupied", customer: "Fatima Al-Kuwari", monthlyRate: "QAR 800", leaseEnd: "2025-12-31" },
    { id: "CCQ-CNT-006", containerSize: "40ft", type: "Vehicle Storage", climateControl: "No", location: "Zone B - Row 2", status: "Available", customer: "", monthlyRate: "QAR 1,500", leaseEnd: "" },
    { id: "CCQ-CNT-007", containerSize: "20ft", type: "Self-Storage", climateControl: "Yes", location: "Zone A - Row 4", status: "Occupied", customer: "Michael Brown", monthlyRate: "QAR 1,200", leaseEnd: "2026-04-22" },
    { id: "CCQ-CNT-008", containerSize: "40ft", type: "Self-Storage", climateControl: "No", location: "Zone C - Row 2", status: "Maintenance", customer: "", monthlyRate: "QAR 1,400", leaseEnd: "" },
  ],

  "Commercial-Unit": [
    { id: "CCQ-COM-001", containerSize: "40ft", businessType: "Retail Shop", businessName: "Fresh Mart", location: "Commercial Zone 1", status: "Occupied", tenant: "Fresh Mart LLC", monthlyRent: "QAR 4,500", leaseEnd: "2026-12-31", licenseStatus: "Active" },
    { id: "CCQ-COM-002", containerSize: "20ft", businessType: "Office", businessName: "Tech Solutions", location: "Commercial Zone 1", status: "Occupied", tenant: "Tech Solutions WLL", monthlyRent: "QAR 3,200", leaseEnd: "2026-08-15", licenseStatus: "Active" },
    { id: "CCQ-COM-003", containerSize: "40ft", businessType: "Pharmacy", businessName: "Health Plus Pharmacy", location: "Commercial Zone 2", status: "Occupied", tenant: "Health Plus Co", monthlyRent: "QAR 5,500", leaseEnd: "2027-01-10", licenseStatus: "Active" },
    { id: "CCQ-COM-004", containerSize: "20ft", businessType: "Cafe", businessName: "Coffee Corner", location: "Commercial Zone 1", status: "Occupied", tenant: "Coffee Corner Qatar", monthlyRent: "QAR 3,800", leaseEnd: "2026-05-20", licenseStatus: "Active" },
    { id: "CCQ-COM-005", containerSize: "40ft", businessType: "Service Center", businessName: "Auto Repair Hub", location: "Commercial Zone 3", status: "Occupied", tenant: "Auto Hub Services", monthlyRent: "QAR 4,200", leaseEnd: "2026-10-30", licenseStatus: "Active" },
    { id: "CCQ-COM-006", containerSize: "20ft", businessType: "Retail Shop", businessName: "", location: "Commercial Zone 2", status: "Available", tenant: "", monthlyRent: "QAR 3,500", leaseEnd: "", licenseStatus: "" },
    { id: "CCQ-COM-007", containerSize: "40ft", businessType: "Office", businessName: "", location: "Commercial Zone 1", status: "Available", tenant: "", monthlyRent: "QAR 4,000", leaseEnd: "", licenseStatus: "" },
  ],

  "Storage-Lease": [
    { id: "SL-2025-0089", customer: "Ahmed Al-Thani", containerUnit: "CCQ-CNT-001", containerSize: "20ft", climateControl: "No", startDate: "2025-03-15", endDate: "2026-03-15", monthlyRate: "QAR 800", status: "Active", paymentStatus: "Paid", autoRenew: "Yes" },
    { id: "SL-2025-0088", customer: "Sara Mohammed", containerUnit: "CCQ-CNT-002", containerSize: "40ft", climateControl: "Yes", startDate: "2024-06-20", endDate: "2026-06-20", monthlyRate: "QAR 1,800", status: "Active", paymentStatus: "Paid", autoRenew: "Yes" },
    { id: "SL-2025-0087", customer: "Fatima Al-Kuwari", containerUnit: "CCQ-CNT-005", containerSize: "20ft", climateControl: "No", startDate: "2024-12-31", endDate: "2025-12-31", monthlyRate: "QAR 800", status: "Expiring Soon", paymentStatus: "Paid", autoRenew: "No" },
    { id: "SL-2025-0086", customer: "Michael Brown", containerUnit: "CCQ-CNT-007", containerSize: "20ft", climateControl: "Yes", startDate: "2025-04-22", endDate: "2026-04-22", monthlyRate: "QAR 1,200", status: "Active", paymentStatus: "Overdue", autoRenew: "Yes" },
    { id: "SL-2025-0085", customer: "Khalid Hassan", containerUnit: "CCQ-CNT-009", containerSize: "40ft", climateControl: "No", startDate: "2025-01-10", endDate: "2026-01-10", monthlyRate: "QAR 1,400", status: "Active", paymentStatus: "Paid", autoRenew: "Yes" },
  ],

  "Commercial-Lease": [
    { id: "CL-2025-0089", tenant: "Fresh Mart LLC", unit: "CCQ-COM-001", businessType: "Retail Shop", startDate: "2023-12-31", endDate: "2026-12-31", monthlyRent: "QAR 4,500", status: "Active", paymentStatus: "Paid", depositAmount: "QAR 13,500" },
    { id: "CL-2025-0088", tenant: "Tech Solutions WLL", unit: "CCQ-COM-002", businessType: "Office", startDate: "2024-08-15", endDate: "2026-08-15", monthlyRent: "QAR 3,200", status: "Active", paymentStatus: "Paid", depositAmount: "QAR 9,600" },
    { id: "CL-2025-0087", tenant: "Health Plus Co", unit: "CCQ-COM-003", businessType: "Pharmacy", startDate: "2024-01-10", endDate: "2027-01-10", monthlyRent: "QAR 5,500", status: "Active", paymentStatus: "Paid", depositAmount: "QAR 16,500" },
    { id: "CL-2025-0086", tenant: "Coffee Corner Qatar", unit: "CCQ-COM-004", businessType: "Cafe", startDate: "2024-05-20", endDate: "2026-05-20", monthlyRent: "QAR 3,800", status: "Active", paymentStatus: "Overdue", depositAmount: "QAR 11,400" },
    { id: "CL-2025-0085", tenant: "Auto Hub Services", unit: "CCQ-COM-005", businessType: "Service Center", startDate: "2024-10-30", endDate: "2026-10-30", monthlyRent: "QAR 4,200", status: "Active", paymentStatus: "Paid", depositAmount: "QAR 12,600" },
  ],

  "Vehicle-Storage": [
    { id: "VS-2025-0089", customer: "John Smith", containerUnit: "CCQ-CNT-003", vehicleMake: "Toyota", vehicleModel: "Land Cruiser", plateNumber: "12345 A", startDate: "2025-01-10", endDate: "2026-01-10", monthlyRate: "QAR 1,200", status: "Active", storageType: "Long-term" },
    { id: "VS-2025-0088", customer: "Robert Johnson", containerUnit: "CCQ-CNT-011", vehicleMake: "BMW", vehicleModel: "X5", plateNumber: "67890 B", startDate: "2025-07-15", endDate: "2025-12-15", monthlyRate: "QAR 1,200", status: "Active", storageType: "Seasonal" },
    { id: "VS-2025-0087", customer: "David Lee", containerUnit: "CCQ-CNT-012", vehicleMake: "Mercedes", vehicleModel: "GLE", plateNumber: "23456 C", startDate: "2025-03-20", endDate: "2026-03-20", monthlyRate: "QAR 1,500", status: "Active", storageType: "Long-term" },
    { id: "VS-2025-0086", customer: "Ahmed Khalifa", containerUnit: "CCQ-CNT-013", vehicleMake: "Nissan", vehicleModel: "Patrol", plateNumber: "78901 D", startDate: "2025-06-01", endDate: "2025-12-01", monthlyRate: "QAR 1,200", status: "Expiring Soon", storageType: "Seasonal" },
  ],

  "Customer-CCQ": [
    { id: "CUST-CCQ-001", name: "Ahmed Al-Thani", type: "Residential", nationality: "Qatari", contactNumber: "+974 5555 1234", email: "ahmed.thani@example.com", activeContracts: "1", totalSpent: "QAR 9,600", status: "Active", joinDate: "2025-03-15" },
    { id: "CUST-CCQ-002", name: "Sara Mohammed", type: "Residential", nationality: "Qatari", contactNumber: "+974 5555 2345", email: "sara.m@example.com", activeContracts: "1", totalSpent: "QAR 32,400", status: "Active", joinDate: "2024-06-20" },
    { id: "CUST-CCQ-003", name: "John Smith", type: "Residential", nationality: "Expatriate - UK", contactNumber: "+974 5555 3456", email: "j.smith@example.com", activeContracts: "1", totalSpent: "QAR 13,200", status: "Active", joinDate: "2025-01-10" },
    { id: "CUST-CCQ-004", name: "Fresh Mart LLC", type: "Commercial", nationality: "Qatar - Commercial", contactNumber: "+974 4444 1234", email: "info@freshmart.qa", activeContracts: "1", totalSpent: "QAR 108,000", status: "Active", joinDate: "2023-12-31" },
    { id: "CUST-CCQ-005", name: "Tech Solutions WLL", type: "Commercial", nationality: "Qatar - Commercial", contactNumber: "+974 4444 2345", email: "contact@techsolutions.qa", activeContracts: "1", totalSpent: "QAR 51,200", status: "Active", joinDate: "2024-08-15" },
    { id: "CUST-CCQ-006", name: "Fatima Al-Kuwari", type: "Residential", nationality: "Qatari", contactNumber: "+974 5555 4567", email: "fatima.k@example.com", activeContracts: "1", totalSpent: "QAR 9,600", status: "Active", joinDate: "2024-12-31" },
    { id: "CUST-CCQ-007", name: "Health Plus Co", type: "Commercial", nationality: "Qatar - Commercial", contactNumber: "+974 4444 3456", email: "admin@healthplus.qa", activeContracts: "1", totalSpent: "QAR 126,500", status: "Active", joinDate: "2024-01-10" },
  ],

  "Contract-CCQ": [
    { id: "CNT-2025-0089", customer: "Ahmed Al-Thani", contractType: "Storage Lease", startDate: "2025-03-15", endDate: "2026-03-15", monthlyValue: "QAR 800", totalValue: "QAR 9,600", status: "Active", renewalStatus: "Auto-Renew", depositPaid: "QAR 2,400" },
    { id: "CNT-2025-0088", customer: "Fresh Mart LLC", contractType: "Commercial Lease", startDate: "2023-12-31", endDate: "2026-12-31", monthlyValue: "QAR 4,500", totalValue: "QAR 162,000", status: "Active", renewalStatus: "Manual Review", depositPaid: "QAR 13,500" },
    { id: "CNT-2025-0087", customer: "John Smith", contractType: "Vehicle Storage", startDate: "2025-01-10", endDate: "2026-01-10", monthlyValue: "QAR 1,200", totalValue: "QAR 14,400", status: "Active", renewalStatus: "Auto-Renew", depositPaid: "QAR 3,600" },
    { id: "CNT-2025-0086", customer: "Fatima Al-Kuwari", contractType: "Storage Lease", startDate: "2024-12-31", endDate: "2025-12-31", monthlyValue: "QAR 800", totalValue: "QAR 9,600", status: "Expiring Soon", renewalStatus: "Pending Decision", depositPaid: "QAR 2,400" },
  ],

  "Invoice-CCQ": [
    { id: "INV-CCQ-2025-0234", customer: "Ahmed Al-Thani", contractRef: "CNT-2025-0089", invoiceDate: "2025-11-01", dueDate: "2025-11-15", amount: "QAR 800", status: "Paid", paymentDate: "2025-11-10", paymentMethod: "Bank Transfer" },
    { id: "INV-CCQ-2025-0235", customer: "Fresh Mart LLC", contractRef: "CNT-2025-0088", invoiceDate: "2025-11-01", dueDate: "2025-11-15", amount: "QAR 4,500", status: "Paid", paymentDate: "2025-11-08", paymentMethod: "Bank Transfer" },
    { id: "INV-CCQ-2025-0236", customer: "Michael Brown", contractRef: "SL-2025-0086", invoiceDate: "2025-11-01", dueDate: "2025-11-15", amount: "QAR 1,200", status: "Overdue", paymentDate: "", paymentMethod: "" },
    { id: "INV-CCQ-2025-0237", customer: "Coffee Corner Qatar", contractRef: "CL-2025-0086", invoiceDate: "2025-11-01", dueDate: "2025-11-15", amount: "QAR 3,800", status: "Overdue", paymentDate: "", paymentMethod: "" },
    { id: "INV-CCQ-2025-0238", customer: "Sara Mohammed", contractRef: "SL-2025-0088", invoiceDate: "2025-11-01", dueDate: "2025-11-15", amount: "QAR 1,800", status: "Paid", paymentDate: "2025-11-12", paymentMethod: "Card" },
  ],

  "Payment-CCQ": [
    { id: "PAY-CCQ-2025-0345", customer: "Ahmed Al-Thani", invoiceRef: "INV-CCQ-2025-0234", paymentDate: "2025-11-10", amount: "QAR 800", paymentMethod: "Bank Transfer", transactionRef: "TXN-87654321", status: "Confirmed" },
    { id: "PAY-CCQ-2025-0346", customer: "Fresh Mart LLC", invoiceRef: "INV-CCQ-2025-0235", paymentDate: "2025-11-08", amount: "QAR 4,500", paymentMethod: "Bank Transfer", transactionRef: "TXN-87654322", status: "Confirmed" },
    { id: "PAY-CCQ-2025-0347", customer: "Sara Mohammed", invoiceRef: "INV-CCQ-2025-0238", paymentDate: "2025-11-12", amount: "QAR 1,800", paymentMethod: "Card", transactionRef: "TXN-87654323", status: "Confirmed" },
    { id: "PAY-CCQ-2025-0348", customer: "Health Plus Co", invoiceRef: "INV-CCQ-2025-0239", paymentDate: "2025-11-09", amount: "QAR 5,500", paymentMethod: "Bank Transfer", transactionRef: "TXN-87654324", status: "Confirmed" },
  ],

  "Lead-CCQ": [
    { id: "LEAD-CCQ-001", name: "Ali Hassan", type: "Residential", requirement: "20ft Climate-Controlled Storage", contactNumber: "+974 5555 5678", email: "ali.h@example.com", source: "Website", status: "New", assignedTo: "Sales Team 1", followUpDate: "2025-11-16" },
    { id: "LEAD-CCQ-002", name: "Omar Trading Co", type: "Commercial", requirement: "40ft Commercial Unit - Retail", contactNumber: "+974 4444 5678", email: "info@omartrading.qa", source: "Referral", status: "Contacted", assignedTo: "Sales Team 2", followUpDate: "2025-11-17" },
    { id: "LEAD-CCQ-003", name: "Jennifer Williams", type: "Residential", requirement: "Vehicle Storage", contactNumber: "+974 5555 6789", email: "j.williams@example.com", source: "Social Media", status: "Site Visit Scheduled", assignedTo: "Sales Team 1", followUpDate: "2025-11-18" },
    { id: "LEAD-CCQ-004", name: "Qatar Tech Hub", type: "Commercial", requirement: "Multiple Office Units", contactNumber: "+974 4444 6789", email: "contact@qtechhub.qa", source: "Direct Inquiry", status: "Proposal Sent", assignedTo: "Sales Team 2", followUpDate: "2025-11-20" },
  ],

  "Customer-Inquiry": [
    { id: "INQ-CCQ-001", customerName: "Mohammed Rashid", inquiryType: "Storage Pricing", containerSize: "40ft", climateControl: "Yes", inquiryDate: "2025-11-10", status: "Responded", assignedTo: "Customer Service", responseDate: "2025-11-11" },
    { id: "INQ-CCQ-002", customerName: "Emma Johnson", inquiryType: "Vehicle Storage Availability", containerSize: "N/A", climateControl: "N/A", inquiryDate: "2025-11-12", status: "Pending", assignedTo: "Sales Team 1", responseDate: "" },
    { id: "INQ-CCQ-003", customerName: "Business Park Qatar", inquiryType: "Commercial Unit Lease Terms", containerSize: "40ft", climateControl: "Yes", inquiryDate: "2025-11-13", status: "Responded", assignedTo: "Sales Team 2", responseDate: "2025-11-13" },
  ],

  "Site-Visit": [
    { id: "VISIT-CCQ-001", leadRef: "LEAD-CCQ-003", visitorName: "Jennifer Williams", visitDate: "2025-11-18", visitTime: "10:00 AM", interestType: "Vehicle Storage", status: "Scheduled", assignedGuide: "Ahmed Ali", notes: "Interested in long-term storage" },
    { id: "VISIT-CCQ-002", leadRef: "LEAD-CCQ-004", visitorName: "Qatar Tech Hub", visitDate: "2025-11-20", visitTime: "2:00 PM", interestType: "Commercial Units", status: "Scheduled", assignedGuide: "Sara Mohammed", notes: "Requires multiple office units" },
    { id: "VISIT-CCQ-003", leadRef: "LEAD-CCQ-005", visitorName: "Khalid Ibrahim", visitDate: "2025-11-15", visitTime: "11:00 AM", interestType: "Climate-Controlled Storage", status: "Completed", assignedGuide: "Ahmed Ali", notes: "Converted to customer" },
  ],

  "Tenant-Business": [
    { id: "BIZ-CCQ-001", businessName: "Fresh Mart", owner: "Fresh Mart LLC", businessType: "Retail Shop", unit: "CCQ-COM-001", licenseNumber: "COM-12345", licenseExpiry: "2026-12-31", status: "Active", monthlyRevenue: "~QAR 45,000" },
    { id: "BIZ-CCQ-002", businessName: "Tech Solutions", owner: "Tech Solutions WLL", businessType: "Office", unit: "CCQ-COM-002", licenseNumber: "OFF-23456", licenseExpiry: "2026-08-15", status: "Active", monthlyRevenue: "~QAR 25,000" },
    { id: "BIZ-CCQ-003", businessName: "Health Plus Pharmacy", owner: "Health Plus Co", businessType: "Pharmacy", unit: "CCQ-COM-003", licenseNumber: "PHR-34567", licenseExpiry: "2027-01-10", status: "Active", monthlyRevenue: "~QAR 65,000" },
    { id: "BIZ-CCQ-004", businessName: "Coffee Corner", owner: "Coffee Corner Qatar", businessType: "Cafe", unit: "CCQ-COM-004", licenseNumber: "CAF-45678", licenseExpiry: "2026-05-20", status: "Active", monthlyRevenue: "~QAR 32,000" },
  ],

  "Business-License": [
    { id: "LIC-CCQ-001", businessName: "Fresh Mart", licenseNumber: "COM-12345", licenseType: "Commercial - Retail", issueDate: "2023-12-31", expiryDate: "2026-12-31", status: "Active", issuingAuthority: "Ministry of Commerce", renewalStatus: "Due in 13 months" },
    { id: "LIC-CCQ-002", businessName: "Health Plus Pharmacy", licenseNumber: "PHR-34567", licenseType: "Healthcare - Pharmacy", issueDate: "2024-01-10", expiryDate: "2027-01-10", status: "Active", issuingAuthority: "Ministry of Health", renewalStatus: "Due in 25 months" },
    { id: "LIC-CCQ-003", businessName: "Coffee Corner", licenseNumber: "CAF-45678", licenseType: "Food & Beverage", issueDate: "2024-05-20", expiryDate: "2026-05-20", status: "Active", issuingAuthority: "Ministry of Municipality", renewalStatus: "Due in 6 months" },
  ],

  "Climate-Monitor": [
    { id: "CLM-CCQ-001", containerUnit: "CCQ-CNT-002", currentTemp: "22°C", targetTemp: "20-24°C", humidity: "45%", targetHumidity: "40-50%", lastCheck: "2025-11-14 08:30", status: "Optimal", alertStatus: "Normal" },
    { id: "CLM-CCQ-002", containerUnit: "CCQ-CNT-007", currentTemp: "23°C", targetTemp: "20-24°C", humidity: "48%", targetHumidity: "40-50%", lastCheck: "2025-11-14 08:35", status: "Optimal", alertStatus: "Normal" },
    { id: "CLM-CCQ-003", containerUnit: "CCQ-CNT-015", currentTemp: "26°C", targetTemp: "20-24°C", humidity: "55%", targetHumidity: "40-50%", lastCheck: "2025-11-14 08:40", status: "Warning", alertStatus: "High Temp" },
    { id: "CLM-CCQ-004", containerUnit: "CCQ-CNT-018", currentTemp: "21°C", targetTemp: "20-24°C", humidity: "42%", targetHumidity: "40-50%", lastCheck: "2025-11-14 08:45", status: "Optimal", alertStatus: "Normal" },
  ],

  "Maintenance-Request": [
    { id: "MNT-CCQ-001", containerUnit: "CCQ-CNT-008", issueType: "AC Unit Malfunction", reportedBy: "System Monitor", reportDate: "2025-11-12", priority: "High", status: "In Progress", assignedTo: "Maintenance Team A", resolvedDate: "" },
    { id: "MNT-CCQ-002", containerUnit: "CCQ-COM-004", issueType: "Door Lock Issue", reportedBy: "Coffee Corner Qatar", reportDate: "2025-11-13", priority: "Medium", status: "Pending", assignedTo: "Maintenance Team B", resolvedDate: "" },
    { id: "MNT-CCQ-003", containerUnit: "CCQ-CNT-015", issueType: "Climate Control Alert", reportedBy: "System Monitor", reportDate: "2025-11-14", priority: "High", status: "Assigned", assignedTo: "Maintenance Team A", resolvedDate: "" },
    { id: "MNT-CCQ-004", containerUnit: "CCQ-CNT-022", issueType: "Lighting Fixture", reportedBy: "Ahmed Al-Thani", reportDate: "2025-11-10", priority: "Low", status: "Completed", assignedTo: "Maintenance Team B", resolvedDate: "2025-11-11" },
  ],

  "Security-Log": [
    { id: "SEC-CCQ-2025-1234", eventType: "Access", containerUnit: "CCQ-CNT-001", customer: "Ahmed Al-Thani", timestamp: "2025-11-14 09:15", accessMethod: "RFID Card", status: "Authorized", notes: "Regular access" },
    { id: "SEC-CCQ-2025-1235", eventType: "Access", containerUnit: "CCQ-COM-001", customer: "Fresh Mart LLC", timestamp: "2025-11-14 07:30", accessMethod: "PIN Code", status: "Authorized", notes: "Business opening" },
    { id: "SEC-CCQ-2025-1236", eventType: "Alert", containerUnit: "CCQ-CNT-015", customer: "System", timestamp: "2025-11-14 08:40", accessMethod: "N/A", status: "Climate Alert", notes: "Temperature exceeded threshold" },
    { id: "SEC-CCQ-2025-1237", eventType: "Access", containerUnit: "CCQ-CNT-003", customer: "John Smith", timestamp: "2025-11-14 14:20", accessMethod: "RFID Card", status: "Authorized", notes: "Vehicle check" },
  ],

  "Renewal-Notice": [
    { id: "RNW-CCQ-001", contractRef: "CNT-2025-0086", customer: "Fatima Al-Kuwari", expiryDate: "2025-12-31", noticeDate: "2025-11-01", status: "Sent", customerResponse: "Pending", followUpDate: "2025-11-20" },
    { id: "RNW-CCQ-002", contractRef: "VS-2025-0086", customer: "Ahmed Khalifa", expiryDate: "2025-12-01", noticeDate: "2025-10-15", status: "Sent", customerResponse: "Will Renew", followUpDate: "" },
    { id: "RNW-CCQ-003", contractRef: "SL-2025-0090", customer: "Hassan Ahmed", expiryDate: "2026-01-15", noticeDate: "2025-11-10", status: "Sent", customerResponse: "Pending", followUpDate: "2025-11-25" },
  ],

  "Termination-Request": [
    { id: "TERM-CCQ-001", contractRef: "SL-2025-0092", customer: "Robert Brown", requestDate: "2025-11-10", terminationDate: "2025-12-15", reason: "Relocating abroad", status: "Approved", depositRefund: "QAR 2,400", processedBy: "Admin Team" },
    { id: "TERM-CCQ-002", contractRef: "CL-2025-0089", customer: "Small Business Co", requestDate: "2025-11-12", terminationDate: "2026-01-31", reason: "Business closure", status: "Under Review", depositRefund: "TBD", processedBy: "" },
  ],

  "Pricing-Tier": [
    { id: "PRICE-001", containerSize: "20ft", type: "Self-Storage", climateControl: "No", monthlyRate: "QAR 800", longTermDiscount: "10% (12+ months)", seasonalOffer: "None", status: "Active" },
    { id: "PRICE-002", containerSize: "20ft", type: "Self-Storage", climateControl: "Yes", monthlyRate: "QAR 1,200", longTermDiscount: "10% (12+ months)", seasonalOffer: "None", status: "Active" },
    { id: "PRICE-003", containerSize: "40ft", type: "Self-Storage", climateControl: "No", monthlyRate: "QAR 1,400", longTermDiscount: "15% (12+ months)", seasonalOffer: "Summer Special: 5% off", status: "Active" },
    { id: "PRICE-004", containerSize: "40ft", type: "Self-Storage", climateControl: "Yes", monthlyRate: "QAR 1,800", longTermDiscount: "15% (12+ months)", seasonalOffer: "None", status: "Active" },
    { id: "PRICE-005", containerSize: "20ft", type: "Vehicle Storage", climateControl: "No", monthlyRate: "QAR 1,200", longTermDiscount: "10% (12+ months)", seasonalOffer: "Travel Season: 8% off", status: "Active" },
    { id: "PRICE-006", containerSize: "40ft", type: "Vehicle Storage", climateControl: "No", monthlyRate: "QAR 1,500", longTermDiscount: "12% (12+ months)", seasonalOffer: "None", status: "Active" },
    { id: "PRICE-007", containerSize: "20ft", type: "Commercial", climateControl: "Yes", monthlyRate: "QAR 3,200", longTermDiscount: "20% (24+ months)", seasonalOffer: "None", status: "Active" },
    { id: "PRICE-008", containerSize: "40ft", type: "Commercial", climateControl: "Yes", monthlyRate: "QAR 4,500", longTermDiscount: "20% (24+ months)", seasonalOffer: "None", status: "Active" },
  ],

  "Promotion-Campaign": [
    { id: "PROMO-001", campaignName: "Grand Opening - 20% Off First 3 Months", startDate: "2025-01-01", endDate: "2025-03-31", targetAudience: "All Customers", status: "Completed", conversions: "45 new customers", totalRevenue: "QAR 78,000" },
    { id: "PROMO-002", campaignName: "Summer Storage Special", startDate: "2025-06-01", endDate: "2025-08-31", targetAudience: "Residential", status: "Completed", conversions: "28 new customers", totalRevenue: "QAR 52,000" },
    { id: "PROMO-003", campaignName: "Business Expansion Package", startDate: "2025-11-01", endDate: "2025-12-31", targetAudience: "Commercial", status: "Active", conversions: "12 new customers", totalRevenue: "QAR 145,000" },
  ],

  "Referral-Program": [
    { id: "REF-CCQ-001", referrerCustomer: "Ahmed Al-Thani", referredCustomer: "Ali Hassan", referralDate: "2025-10-15", conversionDate: "2025-10-20", reward: "QAR 500 credit", status: "Rewarded" },
    { id: "REF-CCQ-002", referrerCustomer: "Fresh Mart LLC", referredCustomer: "Omar Trading Co", referralDate: "2025-11-05", conversionDate: "", reward: "QAR 1,000 credit", status: "Pending Conversion" },
    { id: "REF-CCQ-003", referrerCustomer: "Sara Mohammed", referredCustomer: "Fatima Ibrahim", referralDate: "2025-09-10", conversionDate: "2025-09-18", reward: "QAR 500 credit", status: "Rewarded" },
  ],
};
