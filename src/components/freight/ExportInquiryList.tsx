import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Plus,
  Search,
  Filter,
  Ship,
  Plane,
  Truck,
  Calendar,
  DollarSign
} from "lucide-react";

interface ExportInquiryListProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ExportInquiryList({ onNavigate }: ExportInquiryListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const inquiries = [
    {
      id: "ENQ-EXP-2025-0089",
      customer: "Al-Khaleej Trading LLC",
      commodity: "Electronics Equipment",
      mode: "Sea",
      origin: "Doha, Qatar",
      destination: "Jebel Ali, UAE",
      shipmentType: "FCL",
      expectedDate: "2025-12-15",
      status: "Quotation Sent",
      salesperson: "Ahmed Al-Mansouri",
      value: 45000,
      createdDate: "2025-11-25"
    },
    {
      id: "ENQ-EXP-2025-0088",
      customer: "Qatar Manufacturing Co.",
      commodity: "Industrial Machinery",
      mode: "Sea",
      origin: "Doha, Qatar",
      destination: "Singapore",
      shipmentType: "FCL - 2x40ft",
      expectedDate: "2025-12-20",
      status: "Rate Request Sent",
      salesperson: "Fatima Hassan",
      value: 125000,
      createdDate: "2025-11-24"
    },
    {
      id: "ENQ-EXP-2025-0087",
      customer: "Global Pharma Qatar",
      commodity: "Pharmaceutical Products",
      mode: "Air",
      origin: "Doha, Qatar",
      destination: "Frankfurt, Germany",
      shipmentType: "General Cargo",
      expectedDate: "2025-12-08",
      status: "Quotation Approved",
      salesperson: "Mohammed Al-Thani",
      value: 78000,
      createdDate: "2025-11-23"
    },
    {
      id: "ENQ-EXP-2025-0086",
      customer: "Al-Noor Trading",
      commodity: "Construction Materials",
      mode: "Land",
      origin: "Doha, Qatar",
      destination: "Riyadh, Saudi Arabia",
      shipmentType: "FTL",
      expectedDate: "2025-12-10",
      status: "Open",
      salesperson: "Ahmed Al-Mansouri",
      value: 32000,
      createdDate: "2025-11-23"
    },
    {
      id: "ENQ-EXP-2025-0085",
      customer: "Qatar Foods International",
      commodity: "Frozen Food Products",
      mode: "Air",
      origin: "Doha, Qatar",
      destination: "London, UK",
      shipmentType: "Temperature Controlled",
      expectedDate: "2025-12-12",
      status: "Quotation Sent",
      salesperson: "Fatima Hassan",
      value: 56000,
      createdDate: "2025-11-22"
    },
    {
      id: "ENQ-EXP-2025-0084",
      customer: "Relocation Services Qatar",
      commodity: "Personal Effects",
      mode: "Sea",
      origin: "Doha, Qatar",
      destination: "Melbourne, Australia",
      shipmentType: "Aero Mobility - HHG",
      expectedDate: "2025-12-25",
      status: "Survey Scheduled",
      salesperson: "Hassan Al-Kuwari",
      value: 18500,
      createdDate: "2025-11-21"
    },
    {
      id: "ENQ-EXP-2025-0083",
      customer: "Tech Solutions Qatar",
      commodity: "IT Equipment",
      mode: "Air",
      origin: "Doha, Qatar",
      destination: "New York, USA",
      shipmentType: "General Cargo",
      expectedDate: "2025-12-14",
      status: "Quotation Approved",
      salesperson: "Mohammed Al-Thani",
      value: 92000,
      createdDate: "2025-11-20"
    },
    {
      id: "ENQ-EXP-2025-0082",
      customer: "GCC Automotive Parts",
      commodity: "Auto Spare Parts",
      mode: "Land",
      origin: "Doha, Qatar",
      destination: "Kuwait City, Kuwait",
      shipmentType: "LTL",
      expectedDate: "2025-12-11",
      status: "Rate Request Sent",
      salesperson: "Ahmed Al-Mansouri",
      value: 28000,
      createdDate: "2025-11-19"
    }
  ];

  const filteredInquiries = inquiries.filter(inq => {
    const matchesSearch = searchQuery === "" || 
      inq.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.commodity.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || inq.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "default";
      case "Rate Request Sent": return "secondary";
      case "Quotation Sent": return "outline";
      case "Quotation Approved": return "default";
      case "Survey Scheduled": return "secondary";
      default: return "outline";
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "Air": return <Plane className="w-4 h-4" />;
      case "Sea": return <Ship className="w-4 h-4" />;
      case "Land": return <Truck className="w-4 h-4" />;
      default: return <Ship className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Export Inquiries</h1>
          <p className="text-gray-600">
            Manage export freight inquiries for Air, Sea, Land and Aero Mobility shipments
          </p>
        </div>
        <Button 
          variant="default"
          onClick={() => onNavigate("form", "freight", "Export-Inquiry", "new")}
        >
          <Plus className="w-4 h-4 mr-2" />
          New Export Inquiry
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Inquiries</div>
          <div className="text-2xl text-gray-900">{inquiries.length}</div>
          <div className="text-xs text-blue-600 mt-1">This month</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Quotation Approved</div>
          <div className="text-2xl text-gray-900">
            {inquiries.filter(i => i.status === "Quotation Approved").length}
          </div>
          <div className="text-xs text-green-600 mt-1">Ready for job creation</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Pending Response</div>
          <div className="text-2xl text-gray-900">
            {inquiries.filter(i => i.status === "Quotation Sent" || i.status === "Rate Request Sent").length}
          </div>
          <div className="text-xs text-orange-600 mt-1">Awaiting customer/agent</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Value</div>
          <div className="text-2xl text-gray-900">
            QAR {(inquiries.reduce((sum, i) => sum + i.value, 0) / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-purple-600 mt-1">Estimated revenue</div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by inquiry ID, customer, or commodity..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
          <div className="w-48">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
            >
              <option value="all">All Status</option>
              <option value="Open">Open</option>
              <option value="Rate Request Sent">Rate Request Sent</option>
              <option value="Quotation Sent">Quotation Sent</option>
              <option value="Quotation Approved">Quotation Approved</option>
              <option value="Survey Scheduled">Survey Scheduled</option>
            </select>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>
      </Card>

      {/* Inquiries Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Inquiry ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Commodity
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Mode / Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Route
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Expected Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Salesperson
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Value (QAR)
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInquiries.map((inquiry) => (
                <tr key={inquiry.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {getModeIcon(inquiry.mode)}
                      <span className="text-sm font-medium text-blue-600 cursor-pointer hover:underline"
                        onClick={() => onNavigate("form", "freight", "Export-Inquiry", inquiry.id)}
                      >
                        {inquiry.id}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{inquiry.customer}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-700">{inquiry.commodity}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{inquiry.mode}</div>
                    <div className="text-xs text-gray-500">{inquiry.shipmentType}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-gray-600">
                      <div>{inquiry.origin}</div>
                      <div className="text-gray-400">↓</div>
                      <div>{inquiry.destination}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                      <Calendar className="w-3 h-3" />
                      {inquiry.expectedDate}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getStatusColor(inquiry.status)}>
                      {inquiry.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-700">{inquiry.salesperson}</div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="text-sm text-gray-900">{inquiry.value.toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onNavigate("form", "freight", "Export-Inquiry", inquiry.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {filteredInquiries.length} of {inquiries.length} inquiries
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
