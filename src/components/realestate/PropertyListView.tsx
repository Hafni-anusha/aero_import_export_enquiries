import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Search, Filter, Download, MapPin, Building2, Eye } from "lucide-react";
import { properties } from "../../lib/realEstateData";

interface PropertyListViewProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function PropertyListView({ onNavigate }: PropertyListViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.propertyCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "all" || property.propertyType === filterType;
    const matchesStatus = filterStatus === "all" || property.status === filterStatus;
    const matchesCategory = filterCategory === "all" || property.category === filterCategory;

    return matchesSearch && matchesType && matchesStatus && matchesCategory;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">Property Management</h1>
            <p className="text-gray-600">
              {filteredProperties.length} properties found
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <Building2 className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Commercial">Commercial</SelectItem>
              <SelectItem value="Residential">Residential</SelectItem>
              <SelectItem value="Industrial">Industrial</SelectItem>
              <SelectItem value="Mixed-Use">Mixed-Use</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Office">Office</SelectItem>
              <SelectItem value="Shop">Shop</SelectItem>
              <SelectItem value="Accommodation">Accommodation</SelectItem>
              <SelectItem value="Warehouse">Warehouse</SelectItem>
              <SelectItem value="Workshop">Workshop</SelectItem>
              <SelectItem value="Apartment">Apartment</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Available">Available</SelectItem>
              <SelectItem value="Occupied">Occupied</SelectItem>
              <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" onClick={() => {
            setSearchQuery("");
            setFilterType("all");
            setFilterStatus("all");
            setFilterCategory("all");
          }}>
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Properties Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Property Code</TableHead>
              <TableHead>Property Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Area (sqm)</TableHead>
              <TableHead>Units</TableHead>
              <TableHead>Occupancy</TableHead>
              <TableHead>Rate/Month</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProperties.map((property) => {
              const occupancyRate = property.totalUnits > 0 
                ? ((property.occupiedUnits / property.totalUnits) * 100).toFixed(0)
                : 0;

              return (
                <TableRow key={property.id}>
                  <TableCell className="text-gray-900">{property.propertyCode}</TableCell>
                  <TableCell>
                    <div className="text-gray-900">{property.propertyName}</div>
                    <div className="text-gray-600">{property.floors}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{property.propertyType}</Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">{property.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="text-gray-900">{property.location}</div>
                        <div className="text-gray-600">{property.zone}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-900">{property.area.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="text-gray-900">{property.totalUnits}</div>
                    <div className="text-gray-600">
                      {property.availableUnits} available
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="text-gray-900">{occupancyRate}%</div>
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-600"
                          style={{ width: `${occupancyRate}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {property.ratePerMonth > 0 ? (
                      <div>
                        <div className="text-gray-900">
                          QAR {property.ratePerMonth.toLocaleString()}
                        </div>
                        {property.ratePerSqm && (
                          <div className="text-gray-600">
                            {property.ratePerSqm}/sqm
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        property.status === "Available"
                          ? "bg-green-100 text-green-800"
                          : property.status === "Occupied"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }
                    >
                      {property.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onNavigate("form", "real-estate", "Property", property.id)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
