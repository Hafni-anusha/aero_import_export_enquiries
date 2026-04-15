import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Search, Filter, Download, FileText, Eye, PlusCircle } from "lucide-react";
import { leaseContracts } from "../../lib/realEstateData";

interface LeaseListViewProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function LeaseListView({ onNavigate }: LeaseListViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredLeases = leaseContracts.filter((lease) => {
    const matchesSearch =
      lease.contractNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lease.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lease.propertyName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === "all" || lease.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalRevenue = filteredLeases
    .filter(l => l.status === "Active")
    .reduce((sum, l) => sum + l.monthlyRent, 0);

  const totalContracts = filteredLeases.length;
  const activeContracts = filteredLeases.filter(l => l.status === "Active").length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">Lease Contracts</h1>
            <p className="text-gray-600">
              {filteredLeases.length} contracts found ({activeContracts} active)
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => onNavigate("form", "real-estate", "Lease Contract", "new")}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Create Lease
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-gray-600 mb-1">Total Contracts</div>
          <div className="text-2xl text-gray-900">{totalContracts}</div>
        </Card>

        <Card className="p-4">
          <div className="text-gray-600 mb-1">Active Contracts</div>
          <div className="text-2xl text-green-600">{activeContracts}</div>
        </Card>

        <Card className="p-4">
          <div className="text-gray-600 mb-1">Monthly Revenue</div>
          <div className="text-2xl text-gray-900">QAR {(totalRevenue / 1000).toFixed(1)}K</div>
        </Card>

        <Card className="p-4">
          <div className="text-gray-600 mb-1">Annual Revenue</div>
          <div className="text-2xl text-blue-600">QAR {((totalRevenue * 12) / 1000000).toFixed(2)}M</div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search by contract, tenant, or property..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Expired">Expired</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            variant="outline" 
            onClick={() => {
              setSearchQuery("");
              setFilterStatus("all");
            }}
          >
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Leases Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contract No</TableHead>
              <TableHead>Property</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Tenant</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Lease Period</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Monthly Rent</TableHead>
              <TableHead>Total Value</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeases.map((lease) => (
              <TableRow key={lease.id}>
                <TableCell className="text-gray-900">{lease.contractNo}</TableCell>
                <TableCell>
                  <div className="text-gray-900">{lease.propertyName}</div>
                </TableCell>
                <TableCell className="text-gray-600">{lease.unitCode}</TableCell>
                <TableCell>
                  <div className="text-gray-900">{lease.tenantName}</div>
                  <div className="text-gray-600">{lease.tenantContact}</div>
                </TableCell>
                <TableCell className="text-gray-600">
                  {lease.tenantCompany || "-"}
                </TableCell>
                <TableCell>
                  <div className="text-gray-900">{lease.leaseStart}</div>
                  <div className="text-gray-600">to {lease.leaseEnd}</div>
                </TableCell>
                <TableCell className="text-gray-900">{lease.leaseDuration} months</TableCell>
                <TableCell className="text-gray-900">
                  QAR {lease.monthlyRent.toLocaleString()}
                </TableCell>
                <TableCell className="text-gray-900">
                  QAR {lease.totalRevenue.toLocaleString()}
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      lease.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : lease.status === "Expired"
                        ? "bg-red-100 text-red-800"
                        : lease.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                    }
                  >
                    {lease.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate("form", "real-estate", "Lease Contract", lease.id)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
