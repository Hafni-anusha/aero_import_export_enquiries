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
  Package,
  AlertCircle
} from "lucide-react";

interface ExportJobListProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ExportJobList({ onNavigate }: ExportJobListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const jobs = [
    {
      id: "EXP-SEA-2025-0234",
      inquiryRef: "ENQ-EXP-2025-0083",
      customer: "Tech Solutions Qatar",
      commodity: "IT Equipment",
      mode: "Sea",
      type: "FCL",
      origin: "Doha, Qatar",
      destination: "Singapore",
      container: "TCLU1234567 - 40ft HC",
      carrier: "Maersk Line",
      bookingRef: "MAE456789",
      etd: "2025-12-10",
      eta: "2025-12-25",
      status: "Documentation Complete",
      stage: "Awaiting Customs",
      salesperson: "Mohammed Al-Thani",
      value: 92000,
      createdDate: "2025-11-20"
    },
    {
      id: "EXP-AIR-2025-0456",
      inquiryRef: "ENQ-EXP-2025-0087",
      customer: "Global Pharma Qatar",
      commodity: "Pharmaceutical Products",
      mode: "Air",
      type: "General Cargo",
      origin: "Doha, Qatar",
      destination: "Frankfurt, Germany",
      container: "AWB 176-12345678",
      carrier: "Qatar Airways Cargo",
      bookingRef: "QR789456",
      etd: "2025-12-08",
      eta: "2025-12-08",
      status: "Ready for Dispatch",
      stage: "At Port",
      salesperson: "Fatima Hassan",
      value: 78000,
      createdDate: "2025-11-23"
    },
    {
      id: "EXP-LND-2025-0567",
      inquiryRef: "ENQ-EXP-2025-0086",
      customer: "Al-Noor Trading",
      commodity: "Construction Materials",
      mode: "Land",
      type: "FTL",
      origin: "Doha, Qatar",
      destination: "Riyadh, Saudi Arabia",
      container: "TCN-2025-0345",
      carrier: "Gulf Transport Services",
      bookingRef: "GTS123456",
      etd: "2025-12-10",
      eta: "2025-12-11",
      status: "In Transit",
      stage: "Customs Cleared",
      salesperson: "Ahmed Al-Mansouri",
      value: 32000,
      createdDate: "2025-11-23"
    },
    {
      id: "EXP-SEA-2025-0678",
      inquiryRef: "ENQ-EXP-2025-0089",
      customer: "Al-Khaleej Trading LLC",
      commodity: "Electronics Equipment",
      mode: "Sea",
      type: "FCL",
      origin: "Doha, Qatar",
      destination: "Jebel Ali, UAE",
      container: "MSCU9876543 - 40ft",
      carrier: "MSC",
      bookingRef: "MSC987654",
      etd: "2025-12-15",
      eta: "2025-12-17",
      status: "Booking Confirmed",
      stage: "Packing in Progress",
      salesperson: "Mohammed Al-Thani",
      value: 45000,
      createdDate: "2025-11-25"
    },
    {
      id: "EXP-AIR-2025-0789",
      inquiryRef: "ENQ-EXP-2025-0085",
      customer: "Qatar Foods International",
      commodity: "Frozen Food Products",
      mode: "Air",
      type: "Temperature Controlled",
      origin: "Doha, Qatar",
      destination: "London, UK",
      container: "AWB 176-98765432",
      carrier: "British Airways Cargo",
      bookingRef: "BA654321",
      etd: "2025-12-12",
      eta: "2025-12-12",
      status: "Awaiting Documents",
      stage: "Cargo at Warehouse",
      salesperson: "Fatima Hassan",
      value: 56000,
      createdDate: "2025-11-22"
    },
    {
      id: "EXP-SEA-2025-0890",
      inquiryRef: "ENQ-EXP-2025-0084",
      customer: "Relocation Services Qatar",
      commodity: "Personal Effects - Household Goods",
      mode: "Sea",
      type: "Aero Mobility - LCL",
      origin: "Doha, Qatar",
      destination: "Melbourne, Australia",
      container: "Consolidated Shipment",
      carrier: "CMA CGM",
      bookingRef: "CMA789123",
      etd: "2025-12-25",
      eta: "2026-01-20",
      status: "Packing Complete",
      stage: "Survey Done",
      salesperson: "Hassan Al-Kuwari",
      value: 18500,
      createdDate: "2025-11-21"
    },
    {
      id: "EXP-SEA-2025-0123",
      inquiryRef: "ENQ-EXP-2025-0088",
      customer: "Qatar Manufacturing Co.",
      commodity: "Industrial Machinery",
      mode: "Sea",
      type: "FCL - 2x40ft",
      origin: "Doha, Qatar",
      destination: "Singapore",
      container: "HLBU5678901 & HLBU5678902",
      carrier: "Hapag-Lloyd",
      bookingRef: "HLC456789",
      etd: "2025-12-20",
      eta: "2026-01-05",
      status: "Cargo Collection Scheduled",
      stage: "Job Created",
      salesperson: "Ahmed Al-Mansouri",
      value: 125000,
      createdDate: "2025-11-24"
    },
    {
      id: "EXP-AIR-2025-0345",
      inquiryRef: "Direct",
      customer: "Emergency Medical Supplies",
      commodity: "Medical Equipment",
      mode: "Air",
      type: "Express",
      origin: "Doha, Qatar",
      destination: "Cairo, Egypt",
      container: "AWB 176-45678901",
      carrier: "Qatar Airways",
      bookingRef: "QR234567",
      etd: "2025-12-07",
      eta: "2025-12-07",
      status: "Dispatched",
      stage: "In Transit",
      salesperson: "Direct Clearance",
      value: 15000,
      createdDate: "2025-11-26"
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
      case "Packing in Progress": return "outline";
      case "Packing Complete": return "default";
      case "Cargo Collection Scheduled": return "outline";
      case "Cargo at Warehouse": return "secondary";
      case "Booking Confirmed": return "default";
      case "Awaiting Documents": return "outline";
      case "Documentation Complete": return "default";
      case "Ready for Dispatch": return "default";
      case "Dispatched": return "default";
      case "In Transit": return "default";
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
          <h1 className="text-gray-900 mb-2">Export Jobs</h1>
          <p className="text-gray-600">
            Active export freight jobs - tracking from booking to dispatch
          </p>
        </div>
        <Button 
          variant="default"
          onClick={() => onNavigate("form", "freight", "Export-Job", "new")}
        >
          <Plus className="w-4 h-4 mr-2" />
          New Export Job
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Jobs</div>
          <div className="text-2xl text-gray-900">{jobs.length}</div>
          <div className="text-xs text-blue-600 mt-1">Active jobs</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Ready for Dispatch</div>
          <div className="text-2xl text-gray-900">
            {jobs.filter(j => j.status === "Ready for Dispatch" || j.status === "Documentation Complete").length}
          </div>
          <div className="text-xs text-green-600 mt-1">Cleared & ready</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">In Transit</div>
          <div className="text-2xl text-gray-900">
            {jobs.filter(j => j.status === "Dispatched" || j.status === "In Transit").length}
          </div>
          <div className="text-xs text-purple-600 mt-1">Dispatched</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Awaiting Action</div>
          <div className="text-2xl text-gray-900">
            {jobs.filter(j => j.status.includes("Awaiting") || j.status.includes("Scheduled")).length}
          </div>
          <div className="text-xs text-orange-600 mt-1">Pending tasks</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Value</div>
          <div className="text-2xl text-gray-900">
            QAR {(jobs.reduce((sum, j) => sum + j.value, 0) / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-green-600 mt-1">Revenue</div>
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
              <option value="Job Created">Job Created</option>
              <option value="Packing in Progress">Packing in Progress</option>
              <option value="Booking Confirmed">Booking Confirmed</option>
              <option value="Documentation Complete">Documentation Complete</option>
              <option value="Ready for Dispatch">Ready for Dispatch</option>
              <option value="Dispatched">Dispatched</option>
              <option value="In Transit">In Transit</option>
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
                      <span className="text-sm font-medium text-blue-600 cursor-pointer hover:underline"
                        onClick={() => onNavigate("form", "freight", "Export-Job", job.id)}
                      >
                        {job.id}
                      </span>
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
                      onClick={() => onNavigate("form", "freight", "Export-Job", job.id)}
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
