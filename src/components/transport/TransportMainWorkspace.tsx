import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { 
  Truck, 
  Users, 
  MapPin, 
  FileText, 
  Wrench, 
  CalendarClock,
  BarChart3,
  Settings,
  Plus,
  AlertCircle,
  TrendingUp
} from "lucide-react";

interface TransportMainWorkspaceProps {
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function TransportMainWorkspace({ onNavigate }: TransportMainWorkspaceProps) {
  const workspaceCards = [
    {
      id: "fleet-management",
      title: "Fleet Management",
      description: "Truck, Trailer & Asset Configuration",
      icon: Truck,
      color: "bg-blue-500",
      module: "transport-fleet",
      items: [
        { label: "Truck/Trailer Master", docType: "Truck-Trailer-Master", count: 45 },
        { label: "Tire Management", docType: "Tire-Management", count: 180 },
        { label: "Fuel & Fleet Cards", docType: "Fuel-Fleet-Card", count: 32 },
        { label: "Gate Pass Requests", docType: "Gate-Pass-Request", count: 12 },
      ]
    },
    {
      id: "driver-management",
      title: "Driver Management",
      description: "Driver Configuration & Compliance",
      icon: Users,
      color: "bg-green-500",
      module: "transport-drivers",
      items: [
        { label: "Driver Master", docType: "Driver-Master", count: 38 },
        { label: "Driver Handover", docType: "Driver-Handover", count: 5 },
        { label: "Traffic Violations", docType: "Traffic-Violation", count: 8 },
        { label: "License Renewals", docType: "License-Renewal", count: 3 },
      ]
    },
    {
      id: "trip-management",
      title: "Trip Management",
      description: "Trip Creation & Execution",
      icon: MapPin,
      color: "bg-purple-500",
      module: "transport-trips",
      items: [
        { label: "Active Trips", docType: "Trip", count: 28, status: "Active" },
        { label: "Trip Inquiries", docType: "Trip-Inquiry", count: 15 },
        { label: "Console Jobs", docType: "Console-Job", count: 7 },
        { label: "Third Party Trips", docType: "Third-Party-Trip", count: 9 },
      ]
    },
    {
      id: "maintenance-repair",
      title: "Maintenance & Repair",
      description: "Workshop & MNR Operations",
      icon: Wrench,
      color: "bg-orange-500",
      module: "transport-maintenance",
      items: [
        { label: "MNR Jobs", docType: "MNR-Job", count: 12 },
        { label: "Scheduled Maintenance", docType: "Scheduled-Maintenance", count: 8 },
        { label: "Maintenance Inquiries", docType: "MNR-Inquiry", count: 4 },
        { label: "Workshop Inventory", docType: "Workshop-Inventory", count: 156 },
      ]
    },
    {
      id: "gps-tracking",
      title: "GPS & Tracking",
      description: "Live Location & Monitoring",
      icon: MapPin,
      color: "bg-red-500",
      module: "transport-gps",
      items: [
        { label: "Live Tracking", docType: "Live-Tracking", count: 28 },
        { label: "Trip Validation", docType: "Trip-Validation", count: 5 },
        { label: "Zone Violations", docType: "Zone-Violation", count: 2 },
        { label: "Night Parking Reports", docType: "Night-Parking-Report", count: 14 },
      ]
    },
    {
      id: "compliance",
      title: "Compliance & Documents",
      description: "Registration, Insurance & Permits",
      icon: FileText,
      color: "bg-teal-500",
      module: "transport-compliance",
      items: [
        { label: "Registration Renewals", docType: "Registration-Renewal", count: 6 },
        { label: "Insurance Tracking", docType: "Insurance-Tracking", count: 8 },
        { label: "Road Permits", docType: "Road-Permit", count: 12 },
        { label: "Compliance Alerts", docType: "Compliance-Alert", count: 4 },
      ]
    },
  ];

  const kpiCards = [
    { label: "Active Vehicles", value: "42", change: "+3", trend: "up", color: "text-blue-600" },
    { label: "Active Trips", value: "28", change: "+5", trend: "up", color: "text-green-600" },
    { label: "In Maintenance", value: "8", change: "-2", trend: "down", color: "text-orange-600" },
    { label: "Driver Compliance", value: "95%", change: "+2%", trend: "up", color: "text-purple-600" },
    { label: "Monthly Revenue", value: "QAR 485,000", change: "+12%", trend: "up", color: "text-teal-600" },
    { label: "Pending Renewals", value: "6", change: "0", trend: "neutral", color: "text-red-600" },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Transport Management System</h1>
        <p className="text-gray-600">
          Fleet Operations | Trip Management | Maintenance & Compliance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="p-4">
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">{kpi.label}</span>
              <div className="flex items-end justify-between">
                <span className={`${kpi.color}`}>{kpi.value}</span>
                <div className="flex items-center gap-1">
                  {kpi.trend === "up" && <TrendingUp className="w-3 h-3 text-green-600" />}
                  {kpi.trend === "down" && <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />}
                  <span className={`text-xs ${kpi.trend === "up" ? "text-green-600" : kpi.trend === "down" ? "text-red-600" : "text-gray-500"}`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Workspace Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {workspaceCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card 
              key={card.id} 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onNavigate("workspace", card.module)}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">{card.title}</h3>
                  <p className="text-gray-500 text-sm">{card.description}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {card.items.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate("list", card.module, item.docType);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded hover:bg-gray-50 text-left group"
                  >
                    <span className="text-gray-700 text-sm group-hover:text-blue-600">
                      {item.label}
                    </span>
                    <span className="text-gray-500 text-sm bg-gray-100 px-2 py-0.5 rounded">
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>
              
              <Button 
                className="w-full mt-4" 
                variant="outline" 
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate("workspace", card.module);
                }}
              >
                View All
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <Button 
            className="w-full" 
            onClick={() => onNavigate("form", "transport-trips", "Trip-Inquiry", "new")}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Trip Inquiry
          </Button>
        </Card>
        <Card className="p-4">
          <Button 
            className="w-full" 
            variant="outline"
            onClick={() => onNavigate("list", "transport-fleet", "Truck-Trailer-Master")}
          >
            <Truck className="w-4 h-4 mr-2" />
            Fleet Overview
          </Button>
        </Card>
        <Card className="p-4">
          <Button 
            className="w-full" 
            variant="outline"
            onClick={() => onNavigate("list", "transport-maintenance", "MNR-Job")}
          >
            <Wrench className="w-4 h-4 mr-2" />
            Active MNR Jobs
          </Button>
        </Card>
        <Card className="p-4">
          <Button 
            className="w-full" 
            variant="outline"
            onClick={() => onNavigate("report", "transport", "Transport-Financial-Report")}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Financial Reports
          </Button>
        </Card>
      </div>

      {/* Alerts Section */}
      <Card className="p-6 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-orange-600" />
          <h3 className="text-gray-900">Urgent Alerts & Notifications</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-red-600" />
              <div>
                <p className="text-sm text-gray-900">6 Registration Renewals Due in 30 Days</p>
                <p className="text-xs text-gray-500">Action required for compliance</p>
              </div>
            </div>
            <Button size="sm" variant="outline" onClick={() => onNavigate("list", "transport-compliance", "Registration-Renewal")}>
              View
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
            <div className="flex items-center gap-3">
              <CalendarClock className="w-4 h-4 text-orange-600" />
              <div>
                <p className="text-sm text-gray-900">8 Scheduled Maintenance Jobs This Week</p>
                <p className="text-xs text-gray-500">Workshop capacity planning needed</p>
              </div>
            </div>
            <Button size="sm" variant="outline" onClick={() => onNavigate("list", "transport-maintenance", "Scheduled-Maintenance")}>
              View
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 text-yellow-600" />
              <div>
                <p className="text-sm text-gray-900">3 Driver Licenses Expiring in 15 Days</p>
                <p className="text-xs text-gray-500">Schedule renewal process</p>
              </div>
            </div>
            <Button size="sm" variant="outline" onClick={() => onNavigate("list", "transport-drivers", "License-Renewal")}>
              View
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
