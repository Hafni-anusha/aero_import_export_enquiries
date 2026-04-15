import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  RefreshCw, 
  Package,
  Calendar,
  MapPin,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface MobilityInquiryListProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function MobilityInquiryList({ onNavigate }: MobilityInquiryListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceTypeFilter, setServiceTypeFilter] = useState("all");

  // Mock inquiry data
  const inquiries = [
    {
      id: "MOB-INQ-2025-0034",
      customer: "John Anderson",
      contactPerson: "John Anderson",
      email: "j.anderson@email.com",
      phone: "+974 5544 3322",
      serviceType: "Export",
      shipmentMode: "Sea",
      origin: "Doha, Qatar",
      destination: "Melbourne, Australia",
      moveType: "Full HHG",
      estimatedVolume: "45 CBM",
      status: "Survey Scheduled",
      surveyDate: "2025-12-18",
      preferredMoveDate: "2025-12-28",
      inquiryDate: "2025-12-15",
      requiresSurvey: true,
      requiresPacking: true,
      requiresInsurance: true,
    },
    {
      id: "MOB-INQ-2025-0033",
      customer: "Sarah Williams",
      contactPerson: "Sarah Williams",
      email: "s.williams@email.com",
      phone: "+974 5511 6677",
      serviceType: "Export",
      shipmentMode: "Air",
      origin: "Doha, Qatar",
      destination: "London, UK",
      moveType: "Personal Effects",
      estimatedVolume: "12 CBM",
      status: "Quotation Sent",
      surveyDate: "2025-12-16",
      preferredMoveDate: "2025-12-22",
      inquiryDate: "2025-12-14",
      requiresSurvey: true,
      requiresPacking: true,
      requiresInsurance: true,
    },
    {
      id: "MOB-INQ-2025-0032",
      customer: "Michael Chen",
      contactPerson: "Michael Chen",
      email: "m.chen@email.com",
      phone: "+974 5599 8877",
      serviceType: "Import",
      shipmentMode: "Sea",
      origin: "Singapore",
      destination: "Doha, Qatar",
      moveType: "Full HHG",
      estimatedVolume: "38 CBM",
      status: "Job Created",
      surveyDate: "N/A",
      preferredMoveDate: "2025-12-20",
      inquiryDate: "2025-12-10",
      requiresSurvey: false,
      requiresPacking: false,
      requiresInsurance: true,
    },
    {
      id: "MOB-INQ-2025-0031",
      customer: "Emma Thompson",
      contactPerson: "Emma Thompson",
      email: "e.thompson@email.com",
      phone: "+974 5533 4455",
      serviceType: "Export",
      shipmentMode: "Sea",
      origin: "Doha, Qatar",
      destination: "Toronto, Canada",
      moveType: "Partial HHG",
      estimatedVolume: "25 CBM",
      status: "Survey Completed",
      surveyDate: "2025-12-12",
      preferredMoveDate: "2025-12-30",
      inquiryDate: "2025-12-08",
      requiresSurvey: true,
      requiresPacking: true,
      requiresInsurance: true,
    },
    {
      id: "MOB-INQ-2025-0030",
      customer: "Ahmed Al Kubaisi",
      contactPerson: "Ahmed Al Kubaisi",
      email: "a.alkubaisi@email.com",
      phone: "+974 5522 1188",
      serviceType: "Import",
      shipmentMode: "Air",
      origin: "Paris, France",
      destination: "Doha, Qatar",
      moveType: "Personal Effects",
      estimatedVolume: "8 CBM",
      status: "Open",
      surveyDate: "N/A",
      preferredMoveDate: "2025-12-19",
      inquiryDate: "2025-12-15",
      requiresSurvey: false,
      requiresPacking: false,
      requiresInsurance: false,
    },
  ];

  // Filter inquiries
  const filteredInquiries = inquiries.filter((inquiry) => {
    const matchesSearch = 
      inquiry.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.destination.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || inquiry.status === statusFilter;
    const matchesServiceType = serviceTypeFilter === "all" || inquiry.serviceType === serviceTypeFilter;
    
    return matchesSearch && matchesStatus && matchesServiceType;
  });

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: any; className: string }> = {
      "Open": { variant: "outline", className: "bg-blue-50 text-blue-700 border-blue-200" },
      "Survey Scheduled": { variant: "outline", className: "bg-purple-50 text-purple-700 border-purple-200" },
      "Survey Completed": { variant: "outline", className: "bg-indigo-50 text-indigo-700 border-indigo-200" },
      "Quotation Sent": { variant: "outline", className: "bg-yellow-50 text-yellow-700 border-yellow-200" },
      "Job Created": { variant: "outline", className: "bg-green-50 text-green-700 border-green-200" },
      "Cancelled": { variant: "outline", className: "bg-red-50 text-red-700 border-red-200" },
    };

    const config = statusConfig[status] || statusConfig["Open"];
    return (
      <Badge variant={config.variant} className={config.className}>
        {status}
      </Badge>
    );
  };

  // Summary stats
  const stats = {
    total: inquiries.length,
    open: inquiries.filter(i => i.status === "Open" || i.status === "Survey Scheduled").length,
    surveysScheduled: inquiries.filter(i => i.status === "Survey Scheduled").length,
    quotationsSent: inquiries.filter(i => i.status === "Quotation Sent").length,
    jobsCreated: inquiries.filter(i => i.status === "Job Created").length,
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">Mobility Inquiries</h1>
            <p className="text-gray-600">
              Manage Personal Effects & Household Goods relocation inquiries
            </p>
          </div>
          <Button 
            className="bg-purple-600 hover:bg-purple-700"
            onClick={() => onNavigate("form", "mobility", "Mobility-Inquiry", "new")}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Inquiry
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Card className="p-4">
            <div className="text-gray-600 mb-1">Total Inquiries</div>
            <div className="text-gray-900">{stats.total}</div>
          </Card>
          <Card className="p-4">
            <div className="text-gray-600 mb-1">Open Inquiries</div>
            <div className="text-gray-900">{stats.open}</div>
            <div className="text-xs text-blue-600 mt-1">Needs action</div>
          </Card>
          <Card className="p-4">
            <div className="text-gray-600 mb-1">Surveys Scheduled</div>
            <div className="text-gray-900">{stats.surveysScheduled}</div>
            <div className="text-xs text-purple-600 mt-1">Upcoming</div>
          </Card>
          <Card className="p-4">
            <div className="text-gray-600 mb-1">Quotations Sent</div>
            <div className="text-gray-900">{stats.quotationsSent}</div>
            <div className="text-xs text-yellow-600 mt-1">Awaiting response</div>
          </Card>
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="text-gray-700 mb-1">Jobs Created</div>
            <div className="text-gray-900">{stats.jobsCreated}</div>
            <div className="text-xs text-green-600 mt-1">Converted</div>
          </Card>
        </div>
      </div>

      {/* Filters & Search */}
      <Card className="p-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by inquiry ID, customer, or destination..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={serviceTypeFilter} onValueChange={setServiceTypeFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Service Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Service Types</SelectItem>
              <SelectItem value="Export">Export</SelectItem>
              <SelectItem value="Import">Import</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="Survey Scheduled">Survey Scheduled</SelectItem>
              <SelectItem value="Survey Completed">Survey Completed</SelectItem>
              <SelectItem value="Quotation Sent">Quotation Sent</SelectItem>
              <SelectItem value="Job Created">Job Created</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <RefreshCw className="w-4 h-4" />
          </Button>

          <Button variant="outline" size="icon">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      {/* Inquiry List Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Inquiry ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Service Type</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Move Type</TableHead>
              <TableHead>Volume</TableHead>
              <TableHead>Survey Date</TableHead>
              <TableHead>Move Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInquiries.map((inquiry) => (
              <TableRow 
                key={inquiry.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => onNavigate("form", "mobility", "Mobility-Inquiry", inquiry.id)}
              >
                <TableCell>
                  <div className="font-medium text-gray-900">{inquiry.id}</div>
                  <div className="text-xs text-gray-500">{inquiry.inquiryDate}</div>
                </TableCell>
                <TableCell>
                  <div className="text-gray-900">{inquiry.customer}</div>
                  <div className="text-xs text-gray-500">{inquiry.phone}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {inquiry.serviceType}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {inquiry.shipmentMode}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-start gap-1">
                    <MapPin className="w-3 h-3 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="text-xs">
                      <div className="text-gray-900">{inquiry.origin}</div>
                      <div className="text-gray-500">→ {inquiry.destination}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm text-gray-900">{inquiry.moveType}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Package className="w-3 h-3 text-gray-400" />
                    <span className="text-sm text-gray-900">{inquiry.estimatedVolume}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {inquiry.surveyDate !== "N/A" ? (
                      <>
                        <Calendar className="w-3 h-3 text-purple-600" />
                        <span className="text-sm text-gray-900">{inquiry.surveyDate}</span>
                      </>
                    ) : (
                      <span className="text-sm text-gray-500">N/A</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    <span className="text-sm text-gray-900">{inquiry.preferredMoveDate}</span>
                  </div>
                </TableCell>
                <TableCell>
                  {getStatusBadge(inquiry.status)}
                </TableCell>
                <TableCell>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate("form", "mobility", "Mobility-Inquiry", inquiry.id);
                    }}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Empty State */}
      {filteredInquiries.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 mb-2">No inquiries found</h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || statusFilter !== "all" || serviceTypeFilter !== "all"
              ? "Try adjusting your filters"
              : "Create your first mobility inquiry to get started"}
          </p>
          <Button 
            className="bg-purple-600 hover:bg-purple-700"
            onClick={() => onNavigate("form", "mobility", "Mobility-Inquiry", "new")}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Inquiry
          </Button>
        </div>
      )}
    </div>
  );
}
