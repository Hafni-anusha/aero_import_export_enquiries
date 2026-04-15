import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Building2,
  MapPin,
  Maximize2,
  Users,
  DollarSign,
  Calendar,
  FileText,
  CheckCircle2,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { properties, propertyUnits, leaseContracts } from "../../lib/realEstateData";
import { PropertyEditForm } from "./PropertyEditForm";
import { LeaseContractForm } from "./LeaseContractForm";

interface PropertyFormViewProps {
  propertyId: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function PropertyFormView({ propertyId, onNavigate }: PropertyFormViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isCreatingLease, setIsCreatingLease] = useState(false);
  
  const property = properties.find((p) => p.id === propertyId);
  
  if (!property) {
    return (
      <div className="p-6">
        <Card className="p-8 text-center">
          <p className="text-gray-600">Property not found</p>
        </Card>
      </div>
    );
  }

  // Show edit form
  if (isEditing) {
    return (
      <PropertyEditForm 
        propertyId={propertyId} 
        onNavigate={onNavigate}
        onClose={() => setIsEditing(false)}
      />
    );
  }

  // Show create lease form
  if (isCreatingLease) {
    return (
      <LeaseContractForm 
        propertyId={propertyId}
        onNavigate={onNavigate}
        onClose={() => setIsCreatingLease(false)}
      />
    );
  }

  const units = propertyUnits.filter((u) => u.propertyId === propertyId);
  const leases = leaseContracts.filter((l) => l.propertyId === propertyId);
  const occupancyRate = property.totalUnits > 0 
    ? ((property.occupiedUnits / property.totalUnits) * 100).toFixed(1)
    : 0;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">{property.propertyName}</h1>
            <p className="text-gray-600">{property.propertyCode}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditing(true)}>Edit</Button>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => setIsCreatingLease(true)}>
              Create Lease
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-5 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span className="text-gray-600">Property Type</span>
            </div>
            <div className="text-gray-900">{property.propertyType}</div>
            <div className="text-gray-600">{property.category}</div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Maximize2 className="w-4 h-4 text-purple-600" />
              <span className="text-gray-600">Total Area</span>
            </div>
            <div className="text-gray-900">{property.area.toLocaleString()} sqm</div>
            <div className="text-gray-600">{property.floors}</div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-gray-600">Occupancy</span>
            </div>
            <div className="text-gray-900">{occupancyRate}%</div>
            <div className="text-gray-600">{property.occupiedUnits}/{property.totalUnits} units</div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-yellow-600" />
              <span className="text-gray-600">Rate/Month</span>
            </div>
            <div className="text-gray-900">
              {property.ratePerMonth > 0 ? `QAR ${property.ratePerMonth.toLocaleString()}` : "Varies"}
            </div>
            {property.ratePerSqm && (
              <div className="text-gray-600">QAR {property.ratePerSqm}/sqm</div>
            )}
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-teal-600" />
              <span className="text-gray-600">Status</span>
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
            <div className="text-gray-600 mt-1">{property.availableUnits} available</div>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">Property Details</TabsTrigger>
          <TabsTrigger value="units">Units ({units.length})</TabsTrigger>
          <TabsTrigger value="leases">Leases ({leases.length})</TabsTrigger>
          <TabsTrigger value="amenities">Amenities</TabsTrigger>
        </TabsList>

        {/* Details Tab */}
        <TabsContent value="details">
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Property Information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Property Code:</span>
                  <span className="text-gray-900">{property.propertyCode}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Property Name:</span>
                  <span className="text-gray-900">{property.propertyName}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Type:</span>
                  <span className="text-gray-900">{property.propertyType}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Category:</span>
                  <span className="text-gray-900">{property.category}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Floors:</span>
                  <span className="text-gray-900">{property.floors}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Total Area:</span>
                  <span className="text-gray-900">{property.area.toLocaleString()} sqm</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Total Units:</span>
                  <span className="text-gray-900">{property.totalUnits}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Location Details</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-900">{property.location}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Zone:</span>
                  <span className="text-gray-900">{property.zone}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Building No:</span>
                  <span className="text-gray-900">{property.buildingNo}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-gray-600">Street:</span>
                  <span className="text-gray-900">{property.street}</span>
                </div>
                {property.mapLink && (
                  <div className="pt-3">
                    <a
                      href={property.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 col-span-2">
              <h3 className="text-gray-900 mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            </Card>
          </div>
        </TabsContent>

        {/* Units Tab */}
        <TabsContent value="units">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Property Units</h3>
            {units.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {units.map((unit) => (
                  <Card key={unit.id} className="p-4 border">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-gray-900">{unit.unitCode}</div>
                        <div className="text-gray-600">{unit.unitType}</div>
                      </div>
                      <Badge
                        className={
                          unit.status === "Available"
                            ? "bg-green-100 text-green-800"
                            : unit.status === "Occupied"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }
                      >
                        {unit.status}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Floor:</span>
                        <span className="text-gray-900">{unit.floor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Area:</span>
                        <span className="text-gray-900">{unit.area} sqm</span>
                      </div>
                      {unit.bedrooms !== undefined && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bedrooms:</span>
                          <span className="text-gray-900">{unit.bedrooms}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rate:</span>
                        <span className="text-gray-900">QAR {unit.ratePerMonth.toLocaleString()}</span>
                      </div>
                      {unit.tenant && (
                        <div className="pt-2 border-t">
                          <div className="text-gray-600">Tenant:</div>
                          <div className="text-gray-900">{unit.tenant}</div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Building2 className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>No units available for this property</p>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Leases Tab */}
        <TabsContent value="leases">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Active Lease Contracts</h3>
            {leases.length > 0 ? (
              <div className="space-y-4">
                {leases.map((lease) => (
                  <Card key={lease.id} className="p-5 border">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-gray-900 mb-1">{lease.contractNo}</div>
                        <div className="text-gray-600">{lease.unitCode}</div>
                      </div>
                      <Badge
                        className={
                          lease.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : lease.status === "Expired"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {lease.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-gray-600 mb-1">Tenant</div>
                        <div className="text-gray-900">{lease.tenantName}</div>
                        {lease.tenantCompany && (
                          <div className="text-gray-600">{lease.tenantCompany}</div>
                        )}
                      </div>

                      <div>
                        <div className="text-gray-600 mb-1">Lease Period</div>
                        <div className="text-gray-900">
                          {lease.leaseStart} to {lease.leaseEnd}
                        </div>
                        <div className="text-gray-600">{lease.leaseDuration} months</div>
                      </div>

                      <div>
                        <div className="text-gray-600 mb-1">Monthly Rent</div>
                        <div className="text-gray-900">QAR {lease.monthlyRent.toLocaleString()}</div>
                        <div className="text-gray-600">
                          Total: QAR {lease.totalRevenue.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>No active leases for this property</p>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Amenities Tab */}
        <TabsContent value="amenities">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Property Amenities & Features</h3>
            <div className="grid grid-cols-3 gap-3">
              {property.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-green-50 rounded-lg"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-900">{amenity}</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}