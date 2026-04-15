import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, TrendingUp, Users, Package, DollarSign, AlertTriangle } from "lucide-react";

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { title: "Active Inquiries", value: "24", change: "+12%", icon: Users, color: "text-blue-600" },
    { title: "Jobs in Progress", value: "18", change: "+8%", icon: Package, color: "text-green-600" },
    { title: "Revenue (Month)", value: "QAR 245K", change: "+15%", icon: DollarSign, color: "text-emerald-600" },
    { title: "Pending Delegations", value: "7", change: "-3%", icon: AlertTriangle, color: "text-amber-600" },
  ];

  const recentInquiries = [
    { id: "INQ-001", customer: "ABC Trading Co.", service: "Sea Import Door to Door", salesperson: "John Doe", status: "New" },
    { id: "INQ-002", customer: "XYZ Manufacturing", service: "Container Conversion", salesperson: "Jane Smith", status: "Assigned" },
    { id: "INQ-003", customer: "Global Logistics Ltd", service: "Air Freight Export", salesperson: "Mike Johnson", status: "New" },
  ];

  const jobsStatus = [
    { id: "JOB-M-101", name: "Sea Import - Dubai to Kochi", status: "Green", progress: 75 },
    { id: "JOB-M-102", name: "Container Office Conversion", status: "Yellow", progress: 45 },
    { id: "JOB-M-103", name: "Air Export - Singapore", status: "Red", progress: 30 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Green": return "bg-green-500";
      case "Yellow": return "bg-yellow-500";
      case "Red": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500">{stat.title}</p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <h2>{stat.value}</h2>
                    <span className={`${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Inquiries</CardTitle>
                <CardDescription>Latest lead registrations</CardDescription>
              </div>
              <Button variant="ghost" onClick={() => onNavigate("inquiry")}>
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInquiries.map((inquiry) => (
                <div key={inquiry.id} className="flex items-start justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-900">{inquiry.id}</span>
                      <span className={`px-2 py-1 rounded text-xs ${inquiry.status === 'New' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                        {inquiry.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-1">{inquiry.customer}</p>
                    <p className="text-gray-500">{inquiry.service}</p>
                    <p className="text-gray-400">Salesperson: {inquiry.salesperson}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Mother Jobs Status */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Mother Jobs Status</CardTitle>
                <CardDescription>Color-coded job health monitoring</CardDescription>
              </div>
              <Button variant="ghost" onClick={() => onNavigate("jobs")}>
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {jobsStatus.map((job) => (
                <div key={job.id} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(job.status)}`}></div>
                      <span className="text-gray-900">{job.id}</span>
                    </div>
                    <span className="text-gray-500">{job.progress}%</span>
                  </div>
                  <p className="text-gray-600">{job.name}</p>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getStatusColor(job.status)}`}
                      style={{ width: `${job.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common workflows</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2" onClick={() => onNavigate("inquiry")}>
              <Users className="w-6 h-6" />
              Register New Inquiry
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2" onClick={() => onNavigate("workorder")}>
              <Package className="w-6 h-6" />
              Create Work Order
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2" onClick={() => onNavigate("delegation")}>
              <TrendingUp className="w-6 h-6" />
              Delegate Job
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Color Code Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Health Color Code</CardTitle>
          <CardDescription>Understanding job status indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 border border-green-200 bg-green-50 rounded-lg">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <div>
                <p className="text-green-900">Green - Healthy</p>
                <p className="text-green-700">Meeting profit targets (2-3%+)</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border border-yellow-200 bg-yellow-50 rounded-lg">
              <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
              <div>
                <p className="text-yellow-900">Yellow - Warning</p>
                <p className="text-yellow-700">Below target, needs attention</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border border-red-200 bg-red-50 rounded-lg">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <div>
                <p className="text-red-900">Red - Critical</p>
                <p className="text-red-700">Loss situation, immediate action</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}