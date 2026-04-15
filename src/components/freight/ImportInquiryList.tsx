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
  Calendar
} from "lucide-react";

interface ImportInquiryListProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ImportInquiryList({ onNavigate }: ImportInquiryListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const inquiries = [
    {
      id: "ENQ-IMP-2025-0156",
      customer: "Qatar Retail Group",
      commodity: "Consumer Electronics",
      mode: "Sea",
      origin: "Shenzhen, China",
      destination: "Doha, Qatar",
      shipmentType: "LCL",
      expectedDate: "2025-12-18",
      status: "Quotation Approved",
      salesperson: "Ahmed Al-Mansouri",
      value: 52000,
      createdDate: "2025-11-25"
    },
    {
      id: "ENQ-IMP-2025-0155",
      customer: "Food Imports Qatar",
      commodity: "Frozen Meat Products",
      mode: "Air",
      origin: "Sydney, Australia",
      destination: "Doha, Qatar",
      shipmentType: "Temperature Controlled",
      expectedDate: "2025-12-09",
      status: "Rate Request Sent",
      salesperson: "Fatima Hassan",
      value: 68000,
      createdDate: "2025-11-24"
    },
    {
      id: "ENQ-IMP-2025-0154",
      customer: "Industrial Equipment Trading",
      commodity: "Machinery Parts",
      mode: "Sea",
      origin: "Hamburg, Germany",
      destination: "Doha, Qatar",
      shipmentType: "FCL - 40ft",
      expectedDate: "2025-12-28",
      status: "Quotation Sent",
      salesperson: "Mohammed Al-Thani",
      value: 145000,
      createdDate: "2025-11-23"
    },
    {
      id: "ENQ-IMP-2025-0153",
      customer: "Al-Watan Trading",
      commodity: "Textiles & Garments",
      mode: "Land",
      origin: "Dubai, UAE",
      destination: "Doha, Qatar",
      shipmentType: "FTL",
      expectedDate: "2025-12-12",
      status: "Quotation Approved",
      salesperson: "Hassan Al-Kuwari",
      value: 34000,
      createdDate: "2025-11-22"
    },
    {
      id: "ENQ-IMP-2025-0152",
      customer: "Pharma Imports Qatar",
      commodity: "Medical Supplies",
      mode: "Air",
      origin: "Mumbai, India",
      destination: "Doha, Qatar",
      shipmentType: "General Cargo",
      expectedDate: "2025-12-10",
      status: "Open",
      salesperson: "Fatima Hassan",
      value: 89000,
      createdDate: "2025-11-21"
    },
    {
      id: "ENQ-IMP-2025-0151",
      customer: "Construction Materials Co.",
      commodity: "Steel Bars & Cement",
      mode: "Sea",
      origin: "Mumbai, India",
      destination: "Doha, Qatar",
      shipmentType: "Bulk - 2x40ft",
      expectedDate: "2025-12-25",
      status: "Routing Order Sent",
      salesperson: "Ahmed Al-Mansouri",
      value: 178000,
      createdDate: "2025-11-20"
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
      case "Routing Order Sent": return "secondary";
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
          <h1 className="text-gray-900 mb-2">Import Inquiries</h1>
          <p className="text-gray-600">
            Manage import freight inquiries for Air, Sea, and Land shipments
          </p>
        </div>
        <Button 
          variant="default"
          onClick={() => onNavigate("form", "freight", "Import-Inquiry", "new")}
        >
          <Plus className="w-4 h-4 mr-2" />
          New Import Inquiry
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Inquiries</div>
          <div className="text-2xl text-gray-900">{inquiries.length}</div>
          <div className="text-xs text-green-600 mt-1">This month</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Quotation Approved</div>
          <div className="text-2xl text-gray-900">
            {inquiries.filter(i => i.status === "Quotation Approved").length}
          </div>
          <div className="text-xs text-blue-600 mt-1">Ready for job creation</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Pending Response</div>
          <div className="text-2xl text-gray-900">
            {inquiries.filter(i => i.status === "Quotation Sent" || i.status === "Rate Request Sent").length}
          </div>
          <div className="text-xs text-orange-600 mt-1">Awaiting agent/customer</div>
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
              <option value="Routing Order Sent">Routing Order Sent</option>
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
                      <span className="text-sm font-medium text-green-600 cursor-pointer hover:underline"
                        onClick={() => onNavigate("form", "freight", "Import-Inquiry", inquiry.id)}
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
                      onClick={() => onNavigate("form", "freight", "Import-Inquiry", inquiry.id)}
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
