import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Building2,
  Home,
  Warehouse,
  Store,
  Users,
  TrendingUp,
  DollarSign,
  MapPin,
  FileText,
  BarChart3,
  PlusCircle,
  Search,
  Filter,
} from "lucide-react";
import { properties, propertyUnits, leaseContracts, getPropertyStats, getPropertiesByType } from "../../lib/realEstateData";

interface RealEstateWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function RealEstateWorkspace({ onNavigate }: RealEstateWorkspaceProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const stats = getPropertyStats();
  const propertyTypes = getPropertiesByType();

  const shortcuts = [
    { icon: Building2, label: "All Properties", docType: "Property", color: "blue" },
    { icon: Home, label: "Residential", docType: "Property", filter: "Residential", color: "green" },
    { icon: Store, label: "Commercial", docType: "Property", filter: "Commercial", color: "purple" },
    { icon: Warehouse, label: "Industrial", docType: "Property", filter: "Industrial", color: "orange" },
    { icon: FileText, label: "Lease Contracts", docType: "Lease Contract", color: "teal" },
    { icon: Users, label: "Tenants", docType: "Tenant", color: "pink" },
    { icon: DollarSign, label: "Payments", docType: "Payment", color: "yellow" },
    { icon: BarChart3, label: "Reports", docType: "Report", color: "indigo" },
  ];

  const filteredProperties = selectedCategory === "all" 
    ? properties 
    : properties.filter(p => p.propertyType === selectedCategory);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Real Estate Management</h1>
        <p className="text-gray-600">
          Comprehensive property management for Aero Group commercial, residential, and industrial portfolio
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            <span className="text-gray-600">Total Properties</span>
          </div>
          <div className="text-gray-900">{stats.totalProperties}</div>
          <div className="text-gray-500 mt-1">Across Qatar</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <Home className="w-5 h-5 text-green-600" />
            <span className="text-gray-600">Total Units</span>
          </div>
          <div className="text-gray-900">{stats.totalUnits}</div>
          <div className="text-gray-500 mt-1">{stats.occupiedUnits} Occupied</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span className="text-gray-600">Occupancy Rate</span>
          </div>
          <div className="text-gray-900">{stats.occupancyRate}%</div>
          <div className="text-gray-500 mt-1">{stats.availableUnits} Available</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="text-gray-600">Monthly Revenue</span>
          </div>
          <div className="text-gray-900">QAR {(stats.totalMonthlyRevenue / 1000).toFixed(1)}K</div>
          <div className="text-gray-500 mt-1">Active Leases</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span className="text-gray-600">Annual Revenue</span>
          </div>
          <div className="text-gray-900">QAR {(stats.totalAnnualRevenue / 1000000).toFixed(2)}M</div>
          <div className="text-gray-500 mt-1">Projected</div>
        </Card>
      </div>

      {/* Property Type Distribution */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-5 bg-gradient-to-br from-blue-50 to-white">
          <div className="flex items-center justify-between mb-2">
            <Store className="w-6 h-6 text-blue-600" />
            <Badge className="bg-blue-100 text-blue-800">{propertyTypes.commercial}</Badge>
          </div>
          <div className="text-gray-900">Commercial</div>
          <div className="text-gray-600">Properties</div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-green-50 to-white">
          <div className="flex items-center justify-between mb-2">
            <Home className="w-6 h-6 text-green-600" />
            <Badge className="bg-green-100 text-green-800">{propertyTypes.residential}</Badge>
          </div>
          <div className="text-gray-900">Residential</div>
          <div className="text-gray-600">Properties</div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-orange-50 to-white">
          <div className="flex items-center justify-between mb-2">
            <Warehouse className="w-6 h-6 text-orange-600" />
            <Badge className="bg-orange-100 text-orange-800">{propertyTypes.industrial}</Badge>
          </div>
          <div className="text-gray-900">Industrial</div>
          <div className="text-gray-600">Properties</div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-purple-50 to-white">
          <div className="flex items-center justify-between mb-2">
            <Building2 className="w-6 h-6 text-purple-600" />
            <Badge className="bg-purple-100 text-purple-800">{propertyTypes.mixedUse}</Badge>
          </div>
          <div className="text-gray-900">Mixed-Use</div>
          <div className="text-gray-600">Properties</div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-5 mb-6">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-3">
          {shortcuts.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Button
                key={shortcut.label}
                variant="outline"
                className="justify-start h-auto py-3"
                onClick={() => onNavigate("list", "real-estate", shortcut.docType)}
              >
                <Icon className={`w-5 h-5 mr-2 text-${shortcut.color}-600`} />
                <span>{shortcut.label}</span>
              </Button>
            );
          })}
        </div>
      </Card>

      {/* Property Filter */}
      <Card className="p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">Property Portfolio</h3>
          <div className="flex gap-2">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
            >
              All Properties
            </Button>
            <Button
              variant={selectedCategory === "Commercial" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("Commercial")}
            >
              Commercial
            </Button>
            <Button
              variant={selectedCategory === "Residential" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("Residential")}
            >
              Residential
            </Button>
            <Button
              variant={selectedCategory === "Industrial" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("Industrial")}
            >
              Industrial
            </Button>
            <Button
              variant={selectedCategory === "Mixed-Use" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("Mixed-Use")}
            >
              Mixed-Use
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {filteredProperties.map((property) => (
            <Card 
              key={property.id} 
              className="p-5 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onNavigate("form", "real-estate", "Property", property.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">{property.propertyName}</h4>
                  <p className="text-gray-600">{property.propertyCode}</p>
                </div>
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
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Building2 className="w-4 h-4" />
                  <span>{property.category} · {property.area} sqm</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t">
                <div>
                  <div className="text-gray-900">{property.totalUnits}</div>
                  <div className="text-gray-500">Total</div>
                </div>
                <div>
                  <div className="text-green-600">{property.availableUnits}</div>
                  <div className="text-gray-500">Available</div>
                </div>
                <div>
                  <div className="text-blue-600">{property.occupiedUnits}</div>
                  <div className="text-gray-500">Occupied</div>
                </div>
              </div>

              {property.ratePerMonth > 0 && (
                <div className="mt-3 pt-3 border-t">
                  <div className="text-gray-900">QAR {property.ratePerMonth.toLocaleString()}/month</div>
                  {property.ratePerSqm && (
                    <div className="text-gray-600">QAR {property.ratePerSqm}/sqm</div>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>
      </Card>

      {/* Featured Properties */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="p-5">
          <h3 className="text-gray-900 mb-4">Flagship Properties</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <Home className="w-8 h-8 text-blue-600" />
              <div className="flex-1">
                <div className="text-gray-900">Aero Homes</div>
                <div className="text-gray-600">Premium Residential - 21 Units</div>
              </div>
              <Button size="sm" onClick={() => onNavigate("form", "real-estate", "Property", "PROP-004")}>
                View
              </Button>
            </div>

            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <Warehouse className="w-8 h-8 text-orange-600" />
              <div className="flex-1">
                <div className="text-gray-900">Wakrah Logistics Park</div>
                <div className="text-gray-600">Industrial Hub - 3 Facilities</div>
              </div>
              <Button size="sm" onClick={() => onNavigate("list", "real-estate", "Property")}>
                View
              </Button>
            </div>

            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <Building2 className="w-8 h-8 text-purple-600" />
              <div className="flex-1">
                <div className="text-gray-900">Container City Qatar (CCQ)</div>
                <div className="text-gray-600">Mixed-Use Complex - 4 Buildings</div>
              </div>
              <Button size="sm" onClick={() => onNavigate("workspace", "ccq")}>
                View
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {leaseContracts.slice(0, 5).map((lease) => (
              <div key={lease.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <FileText className="w-5 h-5 text-gray-600" />
                <div className="flex-1">
                  <div className="text-gray-900">{lease.contractNo}</div>
                  <div className="text-gray-600">{lease.tenantName}</div>
                </div>
                <Badge className="bg-green-100 text-green-800">{lease.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
