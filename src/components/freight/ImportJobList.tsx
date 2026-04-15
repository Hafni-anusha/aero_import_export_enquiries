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
  AlertCircle
} from "lucide-react";

interface ImportJobListProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ImportJobList({ onNavigate }: ImportJobListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const jobs = [
    {
      id: "IMP-SEA-2025-0456",
      inquiryRef: "ENQ-IMP-2025-0156",
      customer: "Qatar Retail Group",
      commodity: "Consumer Electronics",
      mode: "Sea",
      type: "LCL",
      origin: "Shenzhen, China",
      destination: "Doha, Qatar",
      container: "Consolidated - 5 CBM",
      carrier: "MSC",
      bookingRef: "MSC654987",
      etd: "2025-12-05",
      eta: "2025-12-18",
      status: "Customs Cleared",
      stage: "Ready for Delivery",
      salesperson: "Ahmed Al-Mansouri",
      value: 52000,
      createdDate: "2025-11-25"
    },
    {
      id: "IMP-AIR-2025-0789",
      inquiryRef: "ENQ-IMP-2025-0155",
      customer: "Food Imports Qatar",
      commodity: "Frozen Meat Products",
      mode: "Air",
      type: "Temperature Controlled",
      origin: "Sydney, Australia",
      destination: "Doha, Qatar",
      container: "AWB 176-87654321",
      carrier: "Qatar Airways Cargo",
      bookingRef: "QR987654",
      etd: "2025-12-08",
      eta: "2025-12-09",
      status: "Arrived at Port",
      stage: "Awaiting Customs",
      salesperson: "Fatima Hassan",
      value: 68000,
      createdDate: "2025-11-24"
    },
    {
      id: "IMP-SEA-2025-0234",
      inquiryRef: "ENQ-IMP-2025-0154",
      customer: "Industrial Equipment Trading",
      commodity: "Machinery Parts",
      mode: "Sea",
      type: "FCL - 40ft",
      origin: "Hamburg, Germany",
      destination: "Doha, Qatar",
      container: "HLBU9876543 - 40ft HC",
      carrier: "Hapag-Lloyd",
      bookingRef: "HLC789456",
      etd: "2025-12-10",
      eta: "2025-12-28",
      status: "In Transit",
      stage: "Vessel Departed",
      salesperson: "Mohammed Al-Thani",
      value: 145000,
      createdDate: "2025-11-23"
    },
    {
      id: "IMP-LND-2025-0567",
      inquiryRef: "ENQ-IMP-2025-0153",
      customer: "Al-Watan Trading",
      commodity: "Textiles & Garments",
      mode: "Land",
      type: "FTL",
      origin: "Dubai, UAE",
      destination: "Doha, Qatar",
      container: "TCN-2025-0567",
      carrier: "GCC Transport",
      bookingRef: "GCC456789",
      etd: "2025-12-11",
      eta: "2025-12-12",
      status: "Delivered",
      stage: "POD Received",
      salesperson: "Hassan Al-Kuwari",
      value: 34000,
      createdDate: "2025-11-22"
    },
    {
      id: "IMP-AIR-2025-0890",
      inquiryRef: "ENQ-IMP-2025-0152",
      customer: "Pharma Imports Qatar",
      commodity: "Medical Supplies",
      mode: "Air",
      type: "General Cargo",
      origin: "Mumbai, India",
      destination: "Doha, Qatar",
      container: "AWB 176-45678903",
      carrier: "Emirates SkyCargo",
      bookingRef: "EK234567",
      etd: "2025-12-09",
      eta: "2025-12-10",
      status: "At Warehouse",
      stage: "Awaiting Delivery",
      salesperson: "Fatima Hassan",
      value: 89000,
      createdDate: "2025-11-21"
    },
    {
      id: "IMP-SEA-2025-0678",
      inquiryRef: "ENQ-IMP-2025-0151",
      customer: "Construction Materials Co.",
      commodity: "Steel Bars & Cement",
      mode: "Sea",
      type: "Bulk - 2x40ft",
      origin: "Mumbai, India",
      destination: "Doha, Qatar",
      container: "MSCU8765432 & MSCU8765433",
      carrier: "MSC",
      bookingRef: "MSC321654",
      etd: "2025-12-12",
      eta: "2025-12-25",
      status: "Pre-Alert Received",
      stage: "Job Created",
      salesperson: "Ahmed Al-Mansouri",
      value: 178000,
      createdDate: "2025-11-20"
    },
    {
      id: "IMP-SEA-2025-0345",
      inquiryRef: "Direct",
      customer: "Qatar Engineering LLC",
      commodity: "Industrial Equipment",
      mode: "Sea",
      type: "FCL - Direct Delivery",
      origin: "Shanghai, China",
      destination: "Doha, Qatar",
      container: "TCLU5432109 - 40ft",
      carrier: "CMA CGM",
      bookingRef: "CMA654321",
      etd: "2025-11-28",
      eta: "2025-12-15",
      status: "DO Blocked",
      stage: "Payment Required",
      salesperson: "Direct Clearance",
      value: 95000,
      createdDate: "2025-11-26",
      special: "Delivery Against Payment"
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = searchQuery === "" || 
      job.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.commodity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.bookingRef.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || job.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Job Created": return "secondary";
      case "Pre-Alert Received": return "outline";
      case "In Transit": return "default";
      case "Arrived at Port": return "default";
      case "Awaiting Customs": return "outline";
      case "Customs Cleared": return "default";
      case "At Warehouse": return "secondary";
      case "Ready for Delivery": return "default";
      case "Delivered": return "default";
      case "DO Blocked": return "destructive";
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
          <h1 className="text-gray-900 mb-2">Import Jobs</h1>
          <p className="text-gray-600">
            Active import freight jobs - tracking from pre-alert to delivery
          </p>
        </div>
        <Button 
          variant="default"
          onClick={() => onNavigate("form", "freight", "Import-Job", "new")}
        >
          <Plus className="w-4 h-4 mr-2" />
          New Import Job
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Jobs</div>
          <div className="text-2xl text-gray-900">{jobs.length}</div>
          <div className="text-xs text-green-600 mt-1">Active jobs</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Awaiting Clearance</div>
          <div className="text-2xl text-gray-900">
            {jobs.filter(j => j.status === "Arrived at Port" || j.status === "Awaiting Customs").length}
          </div>
          <div className="text-xs text-orange-600 mt-1">At customs</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Ready for Delivery</div>
          <div className="text-2xl text-gray-900">
            {jobs.filter(j => j.status === "Customs Cleared" || j.status === "Ready for Delivery").length}
          </div>
          <div className="text-xs text-blue-600 mt-1">Cleared</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Delivered</div>
          <div className="text-2xl text-gray-900">
            {jobs.filter(j => j.status === "Delivered").length}
          </div>
          <div className="text-xs text-green-600 mt-1">Completed</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Value</div>
          <div className="text-2xl text-gray-900">
            QAR {(jobs.reduce((sum, j) => sum + j.value, 0) / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-purple-600 mt-1">Revenue</div>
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
                placeholder="Search by job ID, customer, commodity, or booking ref..."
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
              <option value="Pre-Alert Received">Pre-Alert Received</option>
              <option value="In Transit">In Transit</option>
              <option value="Arrived at Port">Arrived at Port</option>
              <option value="Customs Cleared">Customs Cleared</option>
              <option value="Ready for Delivery">Ready for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="DO Blocked">DO Blocked</option>
            </select>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>
      </Card>

      {/* Jobs Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Job ID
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
                  Carrier / Booking
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Container / AWB / TCN
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  ETD / ETA
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Stage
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
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {getModeIcon(job.mode)}
                      <span className="text-sm font-medium text-green-600 cursor-pointer hover:underline"
                        onClick={() => onNavigate("form", "freight", "Import-Job", job.id)}
                      >
                        {job.id}
                      </span>
                      {job.special && (
                        <AlertCircle className="w-4 h-4 text-orange-600" title={job.special} />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{job.customer}</div>
                    <div className="text-xs text-gray-500">{job.inquiryRef}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-700">{job.commodity}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{job.mode}</div>
                    <div className="text-xs text-gray-500">{job.type}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{job.carrier}</div>
                    <div className="text-xs text-gray-500">{job.bookingRef}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-gray-700 font-mono">{job.container}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        ETD: {job.etd}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" />
                        ETA: {job.eta}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getStatusColor(job.status)}>
                      {job.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-gray-600">{job.stage}</div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="text-sm text-gray-900">{job.value.toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onNavigate("form", "freight", "Import-Job", job.id)}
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
              Showing {filteredJobs.length} of {jobs.length} jobs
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
