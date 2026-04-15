import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { ChevronDown, ChevronRight, Eye, GitBranch, Clock, DollarSign, TrendingUp } from "lucide-react";

export function JobManagement() {
  const [expandedJobs, setExpandedJobs] = useState<string[]>(["JOB-M-101"]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedChildJob, setSelectedChildJob] = useState<{
    id: string;
    name: string;
    department: string;
    status: string;
    progress: number;
    cost: number;
    motherJobId: string;
  } | null>(null);
  const [showDetailedView, setShowDetailedView] = useState(false);

  const motherJobs = [
    {
      id: "JOB-M-101",
      name: "Sea Import Door to Door - Dubai to Kochi",
      customer: "ABC Trading Co.",
      status: "Green",
      progress: 75,
      revenue: 45000,
      cost: 41500,
      profit: 3500,
      profitPercent: 7.8,
      eta: "2025-11-20",
      childJobs: [
        { id: "JOB-C-101-1", name: "Origin FBB", department: "Agent - Dubai", status: "Completed", progress: 100, cost: 2500 },
        { id: "JOB-C-101-2", name: "Ocean Freight", department: "In-house Liner", status: "Completed", progress: 100, cost: 18000 },
        { id: "JOB-C-101-3", name: "Import Operations", department: "Import Dept", status: "In Progress", progress: 80, cost: 3500 },
        { id: "JOB-C-101-4", name: "Customs Clearance", department: "CCD", status: "In Progress", progress: 60, cost: 5000 },
        { id: "JOB-C-101-5", name: "Transportation (FCL)", department: "Aero Trans", status: "Pending", progress: 0, cost: 8000 },
        { id: "JOB-C-101-6", name: "Local Delivery", department: "Warehouse", status: "Pending", progress: 0, cost: 4500 },
      ]
    },
    {
      id: "JOB-M-102",
      name: "Container Office Conversion - 2x20ft Units",
      customer: "XYZ Manufacturing",
      status: "Yellow",
      progress: 45,
      revenue: 28000,
      cost: 26800,
      profit: 1200,
      profitPercent: 4.3,
      eta: "2025-11-25",
      childJobs: [
        { id: "JOB-C-102-1", name: "Container Sourcing", department: "Trading", status: "Completed", progress: 100, cost: 6000 },
        { id: "JOB-C-102-2", name: "Fabrication Work", department: "Fabrication Unit", status: "In Progress", progress: 70, cost: 12000 },
        { id: "JOB-C-102-3", name: "Carpentry & Interiors", department: "Carpentry Unit", status: "In Progress", progress: 40, cost: 5500 },
        { id: "JOB-C-102-4", name: "Electrical Fittings", department: "External Contractor", status: "Pending", progress: 0, cost: 3300 },
      ]
    },
    {
      id: "JOB-M-103",
      name: "Air Export - Singapore (Perishables)",
      customer: "Global Logistics Ltd",
      status: "Red",
      progress: 30,
      revenue: 15000,
      cost: 15500,
      profit: -500,
      profitPercent: -3.3,
      eta: "2025-11-18",
      childJobs: [
        { id: "JOB-C-103-1", name: "Cargo Collection (D1)", department: "Transport", status: "Completed", progress: 100, cost: 1500 },
        { id: "JOB-C-103-2", name: "Export Documentation", department: "Export Dept", status: "In Progress", progress: 50, cost: 2000 },
        { id: "JOB-C-103-3", name: "Air Freight", department: "QAS Credit", status: "In Progress", progress: 30, cost: 11000 },
        { id: "JOB-C-103-4", name: "Destination Handling", department: "Agent - Singapore", status: "Pending", progress: 0, cost: 1000 },
      ]
    },
  ];

  const toggleJobExpansion = (jobId: string) => {
    setExpandedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Green": return "bg-green-500";
      case "Yellow": return "bg-yellow-500";
      case "Red": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "Green": return "bg-green-50 border-green-200";
      case "Yellow": return "bg-yellow-50 border-yellow-200";
      case "Red": return "bg-red-50 border-red-200";
      default: return "bg-gray-50 border-gray-200";
    }
  };

  const getChildStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800";
      case "In Progress": return "bg-blue-100 text-blue-800";
      case "Pending": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filterJobs = (filter: string) => {
    switch (filter) {
      case "green":
        return motherJobs.filter(j => j.status === "Green");
      case "yellow":
        return motherJobs.filter(j => j.status === "Yellow");
      case "red":
        return motherJobs.filter(j => j.status === "Red");
      default:
        return motherJobs;
    }
  };

  const renderJobCard = (job: typeof motherJobs[0]) => (
    <Card key={job.id} className={`border-2 ${getStatusBg(job.status)}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <button
              onClick={() => toggleJobExpansion(job.id)}
              className="mt-1 hover:bg-white/50 rounded p-1"
            >
              {expandedJobs.includes(job.id) ? (
                <ChevronDown className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(job.status)}`}></div>
                <CardTitle>{job.id}</CardTitle>
                <Badge variant={job.status === "Green" ? "default" : job.status === "Yellow" ? "secondary" : "destructive"}>
                  {job.status}
                </Badge>
              </div>
              <CardDescription className="text-gray-900">{job.name}</CardDescription>
              <p className="text-gray-600 mt-1">Customer: {job.customer}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2">
              <GitBranch className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">{job.childJobs.length} Child Jobs</span>
            </div>
            <p className="text-gray-500">ETA: {job.eta}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Financial Summary */}
        <div className="grid grid-cols-4 gap-4 mb-4 p-3 bg-white rounded-lg">
          <div>
            <p className="text-gray-500">Revenue</p>
            <p className="text-gray-900">QAR {job.revenue.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-500">Cost</p>
            <p className="text-gray-900">QAR {job.cost.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-500">Profit</p>
            <p className={job.profit >= 0 ? "text-green-600" : "text-red-600"}>
              QAR {job.profit.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-gray-500">Profit %</p>
            <p className={job.profitPercent >= 2 ? "text-green-600" : "text-red-600"}>
              {job.profitPercent.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">Overall Progress</span>
            <span className="text-gray-900">{job.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getStatusColor(job.status)}`}
              style={{ width: `${job.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Child Jobs */}
        {expandedJobs.includes(job.id) && (
          <div className="space-y-2 mt-4 border-t pt-4">
            <div className="flex items-center gap-2 mb-3">
              <GitBranch className="w-4 h-4 text-gray-400" />
              <span className="text-gray-700">Child Jobs (Delegated Tasks)</span>
            </div>
            {job.childJobs.map((childJob) => (
              <div key={childJob.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-600">{childJob.id}</span>
                    <Badge variant="outline" className={getChildStatusColor(childJob.status)}>
                      {childJob.status}
                    </Badge>
                  </div>
                  <p className="text-gray-900">{childJob.name}</p>
                  <p className="text-gray-500">{childJob.department}</p>
                </div>
                <div className="text-right mr-4">
                  <p className="text-gray-600">QAR {childJob.cost.toLocaleString()}</p>
                  <p className="text-gray-500">{childJob.progress}%</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedChildJob({ ...childJob, motherJobId: job.id })}>
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 mt-4">
          <Button variant="outline" size="sm" onClick={() => alert(`Viewing full details for ${job.id}`)}>View Details</Button>
          <Button variant="outline" size="sm" onClick={() => alert(`Opening delegation form for ${job.id}`)}>Delegate New Task</Button>
          <Button variant="outline" size="sm" onClick={() => alert(`Opening status update for ${job.id}`)}>Update Status</Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Job Management</h2>
          <p className="text-gray-500">Mother Jobs and Child Job Delegation Tracking</p>
        </div>
        <Button onClick={() => alert("Opening new job creation form")}>Create New Job</Button>
      </div>

      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
        <TabsList>
          <TabsTrigger value="all">All Jobs ({motherJobs.length})</TabsTrigger>
          <TabsTrigger value="green">Green ({motherJobs.filter(j => j.status === "Green").length})</TabsTrigger>
          <TabsTrigger value="yellow">Yellow ({motherJobs.filter(j => j.status === "Yellow").length})</TabsTrigger>
          <TabsTrigger value="red">Red ({motherJobs.filter(j => j.status === "Red").length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeFilter} className="space-y-4 mt-6">
          {filterJobs(activeFilter).map((job) => renderJobCard(job))}
        </TabsContent>
      </Tabs>

      {/* Child Job Details Dialog */}
      {selectedChildJob && !showDetailedView && (
        <Dialog open={true} onOpenChange={() => setSelectedChildJob(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Child Job Quick View - {selectedChildJob.id}</DialogTitle>
              <DialogDescription>
                {selectedChildJob.name}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <GitBranch className="w-4 h-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-gray-500">Child Job ID</p>
                      <p className="text-gray-900">{selectedChildJob.id}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-gray-500">Status</p>
                      <Badge className={getChildStatusColor(selectedChildJob.status)}>
                        {selectedChildJob.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-gray-500">Progress</p>
                      <p className="text-gray-900">{selectedChildJob.progress}%</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-gray-500">Cost</p>
                      <p className="text-gray-900">QAR {selectedChildJob.cost.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <GitBranch className="w-4 h-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-gray-500">Department</p>
                      <p className="text-gray-900">{selectedChildJob.department}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <GitBranch className="w-4 h-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-gray-500">Mother Job</p>
                      <p className="text-gray-900">{selectedChildJob.motherJobId}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${selectedChildJob.status === 'Completed' ? 'bg-green-500' : selectedChildJob.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-500'}`}
                  style={{ width: `${selectedChildJob.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <Button 
                className="flex-1" 
                onClick={() => {
                  setShowDetailedView(true);
                }}
              >
                View Full Details
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setSelectedChildJob(null)}
              >
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Detailed Child Job View Dialog */}
      {selectedChildJob && showDetailedView && (
        <Dialog open={true} onOpenChange={() => {
          setShowDetailedView(false);
          setSelectedChildJob(null);
        }}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Detailed Child Job View - {selectedChildJob.id}</DialogTitle>
              <DialogDescription>
                Complete information and operations for {selectedChildJob.name}
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="financial">Financial</TabsTrigger>
                <TabsTrigger value="operations">Operations</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4 mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Job Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500">Child Job ID</p>
                        <p className="text-gray-900">{selectedChildJob.id}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Job Name</p>
                        <p className="text-gray-900">{selectedChildJob.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Mother Job ID</p>
                        <p className="text-gray-900">{selectedChildJob.motherJobId}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Status</p>
                        <Badge className={getChildStatusColor(selectedChildJob.status)}>
                          {selectedChildJob.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-gray-500">Department</p>
                        <p className="text-gray-900">{selectedChildJob.department}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Progress</p>
                        <p className="text-gray-900">{selectedChildJob.progress}%</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-2">Completion Progress</p>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full ${selectedChildJob.status === 'Completed' ? 'bg-green-500' : selectedChildJob.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-500'}`}
                          style={{ width: `${selectedChildJob.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Key Dates</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500">Delegated Date</p>
                      <p className="text-gray-900">2025-11-10</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Target Completion</p>
                      <p className="text-gray-900">2025-11-18</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Actual Start</p>
                      <p className="text-gray-900">{selectedChildJob.progress > 0 ? '2025-11-11' : 'Not Started'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Actual Completion</p>
                      <p className="text-gray-900">{selectedChildJob.status === 'Completed' ? '2025-11-15' : 'In Progress'}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financial" className="space-y-4 mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Cost Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-gray-500">Budgeted Cost</p>
                        <p className="text-gray-900">QAR {selectedChildJob.cost.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Actual Cost</p>
                        <p className="text-gray-900">QAR {(selectedChildJob.cost * 0.95).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Variance</p>
                        <p className="text-green-600">-QAR {(selectedChildJob.cost * 0.05).toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-gray-700">Cost Items</p>
                      <div className="space-y-2">
                        <div className="flex justify-between p-2 bg-white border rounded">
                          <span>Labor Charges</span>
                          <span>QAR {(selectedChildJob.cost * 0.4).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-white border rounded">
                          <span>Material Costs</span>
                          <span>QAR {(selectedChildJob.cost * 0.35).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-white border rounded">
                          <span>Overhead</span>
                          <span>QAR {(selectedChildJob.cost * 0.15).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-white border rounded">
                          <span>Miscellaneous</span>
                          <span>QAR {(selectedChildJob.cost * 0.1).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-green-50 border border-green-200 rounded">
                      <p className="text-green-900">
                        <strong>Billing Status:</strong> {selectedChildJob.status === 'Completed' ? 'Billed to Master Cost Center' : 'Pending Completion'}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Profitability Target</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500">Target Profit Margin</p>
                        <p className="text-gray-900">3%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Expected Profit</p>
                        <p className="text-green-600">QAR {(selectedChildJob.cost * 0.03).toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="operations" className="space-y-4 mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Operational Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-gray-500">Department Module</p>
                      <p className="text-gray-900">{selectedChildJob.department}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Assigned Team</p>
                      <p className="text-gray-900">
                        {selectedChildJob.department === 'Agent - Dubai' ? 'External Agent Team' :
                         selectedChildJob.department === 'CCD' ? 'Badge Holders + Field PRONs' :
                         selectedChildJob.department === 'Aero Trans' ? 'FCL Transport Division' :
                         'Operations Team'}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Work Instructions</p>
                      <p className="text-gray-900">Follow standard procedures for {selectedChildJob.name.toLowerCase()} as per work order guidelines.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Time Tracking</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between p-2 bg-white border rounded">
                      <span>Estimated Hours</span>
                      <span>{Math.round(selectedChildJob.cost / 50)} hrs</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white border rounded">
                      <span>Actual Hours Logged</span>
                      <span>{Math.round((selectedChildJob.cost / 50) * (selectedChildJob.progress / 100))} hrs</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white border rounded">
                      <span>Remaining Hours</span>
                      <span>{Math.round((selectedChildJob.cost / 50) * (1 - selectedChildJob.progress / 100))} hrs</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Milestones</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="flex-1">Task Initiated</span>
                      <Badge variant="outline" className="bg-green-100 text-green-800">Completed</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${selectedChildJob.progress >= 50 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      <span className="flex-1">50% Completion</span>
                      <Badge variant="outline" className={selectedChildJob.progress >= 50 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                        {selectedChildJob.progress >= 50 ? 'Completed' : 'Pending'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${selectedChildJob.status === 'Completed' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      <span className="flex-1">Final Closure</span>
                      <Badge variant="outline" className={selectedChildJob.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                        {selectedChildJob.status === 'Completed' ? 'Completed' : 'Pending'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="space-y-4 mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Activity Timeline</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                        <div className="w-0.5 h-full bg-gray-200"></div>
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="text-gray-900">Job Delegated</p>
                        <p className="text-gray-500">2025-11-10 09:30 AM</p>
                        <p className="text-gray-600">Task delegated to {selectedChildJob.department}</p>
                      </div>
                    </div>
                    {selectedChildJob.progress > 0 && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                          <div className="w-0.5 h-full bg-gray-200"></div>
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="text-gray-900">Work Started</p>
                          <p className="text-gray-500">2025-11-11 08:00 AM</p>
                          <p className="text-gray-600">Department accepted and initiated the task</p>
                        </div>
                      </div>
                    )}
                    {selectedChildJob.progress >= 50 && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                          <div className="w-0.5 h-full bg-gray-200"></div>
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="text-gray-900">Milestone: 50% Complete</p>
                          <p className="text-gray-500">2025-11-13 02:00 PM</p>
                          <p className="text-gray-600">Halfway through the task execution</p>
                        </div>
                      </div>
                    )}
                    {selectedChildJob.status === 'Completed' && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900">Task Completed</p>
                          <p className="text-gray-500">2025-11-15 05:00 PM</p>
                          <p className="text-gray-600">Operational and accounting closure achieved. Billed to Master Cost Center.</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Comments & Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="p-3 bg-gray-50 rounded">
                      <p className="text-gray-900">Task proceeding as per schedule.</p>
                      <p className="text-gray-500">Posted by Operations Manager - 2025-11-12</p>
                    </div>
                    {selectedChildJob.status === 'Completed' && (
                      <div className="p-3 bg-green-50 rounded">
                        <p className="text-gray-900">Successfully completed with 5% cost savings.</p>
                        <p className="text-gray-500">Posted by Department Head - 2025-11-15</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="flex gap-2 mt-4">
              <Button 
                variant="outline" 
                onClick={() => alert(`Updating status for ${selectedChildJob.id}`)}
              >
                Update Status
              </Button>
              <Button 
                variant="outline" 
                onClick={() => alert(`Editing ${selectedChildJob.id}`)}
              >
                Edit Job
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setShowDetailedView(false);
                  setSelectedChildJob(null);
                }}
              >
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}