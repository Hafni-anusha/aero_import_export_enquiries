import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft, 
  GitBranch, 
  Calendar, 
  DollarSign,
  User,
  FileText,
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  Building2,
  ChevronRight,
  Activity,
  ArrowUp,
  ArrowDown
} from "lucide-react";

interface JobDetailViewProps {
  jobId: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
  onClose: () => void;
}

export function JobDetailView({ jobId, onNavigate, onClose }: JobDetailViewProps) {
  const [activeTab, setActiveTab] = useState("hierarchy");

  // Complete job database with all relationships
  const allJobs = {
    // Mother Job 1
    "JOB-2025-0234": {
      id: "JOB-2025-0234",
      customer: "Emirates Trading LLC",
      type: "Mother",
      status: "In Progress",
      createdDate: "2025-11-20",
      expectedCompletion: "2025-12-15",
      totalRevenue: "QAR 125,400",
      health: "Green",
      priority: "High",
      assignee: "Ahmed Al-Thani",
      description: "Complete logistics package - Import clearance, warehousing, and local distribution",
      parentJobId: null,
      childJobIds: ["JOB-2025-0235", "JOB-2025-0236", "JOB-2025-0237"],
      
      motherJobDetails: {
        enquiryRef: "ENQ-2025-0089",
        quotationRef: "QUO-2025-0134",
        salesOrder: "SO-2025-0456",
        contractValue: "QAR 125,400",
        margin: "18.5%",
        profitability: "QAR 23,199",
      },

      financialSummary: {
        totalBudget: "QAR 125,400",
        totalSpent: "QAR 80,400",
        remaining: "QAR 45,000",
        percentComplete: 64,
        expectedProfit: "QAR 23,199",
        actualProfit: "QAR 14,874",
      },

      timeline: [
        { date: "2025-11-20", event: "Mother Job Created", user: "Ahmed Al-Thani", type: "created" },
        { date: "2025-11-21", event: "Child Job Created: Import Operations", user: "Mohammed Hassan", type: "child-created" },
        { date: "2025-11-25", event: "Import Child Job Completed", user: "Mohammed Hassan", type: "child-completed" },
      ]
    },

    // Child Job 1 (Completed - under Mother 1)
    "JOB-2025-0235": {
      id: "JOB-2025-0235",
      customer: "Emirates Trading LLC",
      type: "Child",
      module: "Import",
      status: "Completed",
      createdDate: "2025-11-21",
      expectedCompletion: "2025-11-25",
      totalRevenue: "QAR 35,400",
      health: "Green",
      priority: "High",
      assignee: "Mohammed Hassan",
      description: "Customs clearance and port handling",
      parentJobId: "JOB-2025-0234",
      childJobIds: [],
      
      workOrders: [
        { id: "WO-2025-0445", department: "Customs", status: "Completed", assignee: "Fatima Al-Kuwari" },
        { id: "WO-2025-0446", department: "Port Operations", status: "Completed", assignee: "Ali Al-Mansoori" },
      ],

      financialSummary: {
        totalBudget: "QAR 35,400",
        totalSpent: "QAR 35,400",
        remaining: "QAR 0",
        percentComplete: 100,
        expectedProfit: "QAR 6,546",
        actualProfit: "QAR 6,546",
      },

      timeline: [
        { date: "2025-11-21", event: "Child Job Created", user: "Mohammed Hassan", type: "created" },
        { date: "2025-11-21", event: "Work Order WO-2025-0445 Created", user: "Fatima Al-Kuwari", type: "wo-created" },
        { date: "2025-11-23", event: "Customs Clearance Completed", user: "Fatima Al-Kuwari", type: "milestone" },
        { date: "2025-11-25", event: "Child Job Completed", user: "Mohammed Hassan", type: "completed" },
      ]
    },

    // Child Job 2 (In Progress - under Mother 1)
    "JOB-2025-0236": {
      id: "JOB-2025-0236",
      customer: "Emirates Trading LLC",
      type: "Child",
      module: "Warehouse",
      status: "In Progress",
      createdDate: "2025-11-25",
      expectedCompletion: "2025-12-10",
      totalRevenue: "QAR 45,000",
      health: "Green",
      priority: "High",
      assignee: "Sara Al-Thani",
      description: "Storage and inventory management",
      parentJobId: "JOB-2025-0234",
      childJobIds: ["JOB-2025-0239", "JOB-2025-0240"],
      
      workOrders: [
        { id: "WO-2025-0447", department: "Inbound", status: "Completed", assignee: "Ahmed Al-Thani" },
        { id: "WO-2025-0448", department: "Storage", status: "In Progress", assignee: "Khalid Hassan" },
      ],

      financialSummary: {
        totalBudget: "QAR 45,000",
        totalSpent: "QAR 23,000",
        remaining: "QAR 22,000",
        percentComplete: 51,
        expectedProfit: "QAR 8,325",
        actualProfit: "QAR 4,255",
      },

      timeline: [
        { date: "2025-11-25", event: "Child Job Created", user: "Sara Al-Thani", type: "created" },
        { date: "2025-11-25", event: "Grandchild Job Created: Inbound Receipt", user: "Youssef Al-Kuwari", type: "child-created" },
        { date: "2025-11-26", event: "Inbound Receipt Completed", user: "Youssef Al-Kuwari", type: "child-completed" },
      ]
    },

    // Grandchild Job 1 (under Child 2)
    "JOB-2025-0239": {
      id: "JOB-2025-0239",
      customer: "Emirates Trading LLC",
      type: "Grandchild",
      module: "Warehouse-Inbound",
      status: "Completed",
      createdDate: "2025-11-25",
      expectedCompletion: "2025-11-26",
      totalRevenue: "QAR 15,000",
      health: "Green",
      priority: "High",
      assignee: "Youssef Al-Kuwari",
      description: "ASN receipt and put-away (Sieger ASRS)",
      parentJobId: "JOB-2025-0236",
      childJobIds: [],
      
      workOrders: [
        { id: "WO-2025-0451", department: "Receiving", status: "Completed", assignee: "Omar Said" },
        { id: "WO-2025-0452", department: "Put-Away", status: "Completed", assignee: "Hassan Ali" },
      ],

      financialSummary: {
        totalBudget: "QAR 15,000",
        totalSpent: "QAR 15,000",
        remaining: "QAR 0",
        percentComplete: 100,
        expectedProfit: "QAR 2,775",
        actualProfit: "QAR 2,775",
      },

      timeline: [
        { date: "2025-11-25", event: "Grandchild Job Created", user: "Youssef Al-Kuwari", type: "created" },
        { date: "2025-11-26", event: "ASN Received and Put Away", user: "Hassan Ali", type: "milestone" },
        { date: "2025-11-26", event: "Grandchild Job Completed", user: "Youssef Al-Kuwari", type: "completed" },
      ]
    },

    // Grandchild Job 2 (under Child 2)
    "JOB-2025-0240": {
      id: "JOB-2025-0240",
      customer: "Emirates Trading LLC",
      type: "Grandchild",
      module: "Warehouse-Internal",
      status: "In Progress",
      createdDate: "2025-11-26",
      expectedCompletion: "2025-11-28",
      totalRevenue: "QAR 8,000",
      health: "Yellow",
      priority: "Medium",
      assignee: "Abdullah Rahman",
      description: "Internal transfer to temperature-controlled zone",
      parentJobId: "JOB-2025-0236",
      childJobIds: [],
      
      workOrders: [
        { id: "WO-2025-0453", department: "Transfer", status: "In Progress", assignee: "Nasser Khalid" },
      ],

      financialSummary: {
        totalBudget: "QAR 8,000",
        totalSpent: "QAR 3,200",
        remaining: "QAR 4,800",
        percentComplete: 40,
        expectedProfit: "QAR 1,480",
        actualProfit: "QAR 592",
      },

      timeline: [
        { date: "2025-11-26", event: "Grandchild Job Created", user: "Abdullah Rahman", type: "created" },
        { date: "2025-11-26", event: "Transfer Initiated", user: "Nasser Khalid", type: "milestone" },
      ]
    },

    // Child Job 3 (Pending - under Mother 1)
    "JOB-2025-0237": {
      id: "JOB-2025-0237",
      customer: "Emirates Trading LLC",
      type: "Child",
      module: "Transport",
      status: "Pending",
      createdDate: "2025-11-20",
      expectedCompletion: "2025-12-15",
      totalRevenue: "QAR 45,000",
      health: "Green",
      priority: "Normal",
      assignee: "Khalid Mohammed",
      description: "Local delivery to customer facilities",
      parentJobId: "JOB-2025-0234",
      childJobIds: [],
      
      workOrders: [
        { id: "WO-2025-0449", department: "Dispatch", status: "Pending", assignee: "Ibrahim Youssef" },
        { id: "WO-2025-0450", department: "Delivery", status: "Pending", assignee: "Saeed Abdullah" },
      ],

      financialSummary: {
        totalBudget: "QAR 45,000",
        totalSpent: "QAR 0",
        remaining: "QAR 45,000",
        percentComplete: 0,
        expectedProfit: "QAR 8,325",
        actualProfit: "QAR 0",
      },

      timeline: [
        { date: "2025-11-20", event: "Child Job Created (Scheduled)", user: "Khalid Mohammed", type: "created" },
      ]
    },

    // Another Mother Job (Job 2)
    "JOB-2025-0232": {
      id: "JOB-2025-0232",
      customer: "Doha Construction Ltd",
      type: "Mother",
      status: "In Progress",
      createdDate: "2025-11-22",
      expectedCompletion: "2025-12-20",
      totalRevenue: "QAR 89,700",
      health: "Yellow",
      priority: "Medium",
      assignee: "Hassan Al-Mansoori",
      description: "Construction materials import and delivery",
      parentJobId: null,
      childJobIds: ["JOB-2025-0233"],
      
      motherJobDetails: {
        enquiryRef: "ENQ-2025-0087",
        quotationRef: "QUO-2025-0132",
        salesOrder: "SO-2025-0454",
        contractValue: "QAR 89,700",
        margin: "15.2%",
        profitability: "QAR 13,634",
      },

      financialSummary: {
        totalBudget: "QAR 89,700",
        totalSpent: "QAR 45,600",
        remaining: "QAR 44,100",
        percentComplete: 51,
        expectedProfit: "QAR 13,634",
        actualProfit: "QAR 6,931",
      },

      timeline: [
        { date: "2025-11-22", event: "Mother Job Created", user: "Hassan Al-Mansoori", type: "created" },
        { date: "2025-11-23", event: "Child Job Created: Import & Transport", user: "Nasser Abdullah", type: "child-created" },
      ]
    },

    // Child Job under Mother 2 - THIS IS JOB-2025-0233 that user mentioned
    "JOB-2025-0233": {
      id: "JOB-2025-0233",
      customer: "Doha Construction Ltd",
      type: "Child",
      module: "Import & Transport",
      status: "Completed",
      createdDate: "2025-11-23",
      expectedCompletion: "2025-11-30",
      totalRevenue: "QAR 45,600",
      health: "Green",
      priority: "Medium",
      assignee: "Nasser Abdullah",
      description: "Import clearance and transport to construction site",
      parentJobId: "JOB-2025-0232",
      childJobIds: [],
      
      workOrders: [
        { id: "WO-2025-0460", department: "Customs", status: "Completed", assignee: "Layla Hassan" },
        { id: "WO-2025-0461", department: "Transport", status: "Completed", assignee: "Omar Khalid" },
      ],

      financialSummary: {
        totalBudget: "QAR 45,600",
        totalSpent: "QAR 45,600",
        remaining: "QAR 0",
        percentComplete: 100,
        expectedProfit: "QAR 6,931",
        actualProfit: "QAR 6,931",
      },

      timeline: [
        { date: "2025-11-23", event: "Child Job Created", user: "Nasser Abdullah", type: "created" },
        { date: "2025-11-24", event: "Import Clearance Started", user: "Layla Hassan", type: "milestone" },
        { date: "2025-11-28", event: "Goods Released from Port", user: "Layla Hassan", type: "milestone" },
        { date: "2025-11-30", event: "Delivered to Construction Site", user: "Omar Khalid", type: "milestone" },
        { date: "2025-11-30", event: "Child Job Completed", user: "Nasser Abdullah", type: "completed" },
      ]
    },
  };

  // Get current job data
  const currentJob = allJobs[jobId as keyof typeof allJobs];
  
  if (!currentJob) {
    return (
      <div className="p-6">
        <Card className="p-6">
          <p className="text-gray-600">Job not found: {jobId}</p>
          <Button onClick={onClose} className="mt-4">Back to List</Button>
        </Card>
      </div>
    );
  }

  // Get parent job if exists
  const parentJob = currentJob.parentJobId ? allJobs[currentJob.parentJobId as keyof typeof allJobs] : null;
  
  // Get grandparent job (if current is grandchild)
  const grandparentJob = parentJob?.parentJobId ? allJobs[parentJob.parentJobId as keyof typeof allJobs] : null;

  // Get child jobs
  const childJobs = currentJob.childJobIds.map(id => allJobs[id as keyof typeof allJobs]).filter(Boolean);

  // Get sibling jobs (other children of the same parent)
  const siblingJobs = parentJob 
    ? parentJob.childJobIds.map(id => allJobs[id as keyof typeof allJobs]).filter(j => j && j.id !== currentJob.id)
    : [];

  const getHealthBadge = (health: string) => {
    const colors = {
      Green: "bg-green-100 text-green-800 border-green-300",
      Yellow: "bg-yellow-100 text-yellow-800 border-yellow-300",
      Red: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[health as keyof typeof colors] || "";
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "default";
      case "in progress":
        return "secondary";
      case "pending":
        return "outline";
      default:
        return "outline";
    }
  };

  const renderJobCard = (job: any, label: string, color: string, icon: any) => {
    const Icon = icon;
    
    return (
      <Card className={`p-4 border-l-4 ${color}`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <Icon className="w-5 h-5" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-gray-500">{label}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate("detail", undefined, "Job", job.id)}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  {job.id}
                </button>
                <Badge variant={job.type === "Mother" ? "default" : "secondary"}>
                  {job.type}
                </Badge>
                <Badge variant={getStatusBadge(job.status)}>
                  {job.status}
                </Badge>
                <Badge className={getHealthBadge(job.health)}>
                  {job.health}
                </Badge>
              </div>
              <p className="text-gray-600 mt-1">{job.description}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-900">{job.totalRevenue}</div>
            <div className="text-gray-500 text-sm">{job.module || "Main Job"}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Assignee:</span>
            <div className="text-gray-900">{job.assignee}</div>
          </div>
          <div>
            <span className="text-gray-500">Created:</span>
            <div className="text-gray-900">{job.createdDate}</div>
          </div>
          <div>
            <span className="text-gray-500">Customer:</span>
            <div className="text-gray-900">{job.customer}</div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">{currentJob.id} - {currentJob.customer}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={currentJob.type === "Mother" ? "default" : "secondary"}>
                {currentJob.type} Job
              </Badge>
              <Badge variant={getStatusBadge(currentJob.status)}>
                {currentJob.status}
              </Badge>
              <Badge className={getHealthBadge(currentJob.health)}>
                {currentJob.health}
              </Badge>
              <span className="text-gray-500">Created on {currentJob.createdDate}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileText className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button size="sm">
            <Package className="w-4 h-4 mr-2" />
            Create Child Job
          </Button>
        </div>
      </div>

      {/* Main Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <DollarSign className="w-4 h-4" />
            Total Revenue
          </div>
          <div className="text-2xl text-gray-900">{currentJob.totalRevenue}</div>
          {currentJob.motherJobDetails && (
            <div className="text-sm text-green-600 mt-1">Margin: {currentJob.motherJobDetails.margin}</div>
          )}
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <Activity className="w-4 h-4" />
            Progress
          </div>
          <div className="text-2xl text-gray-900">{currentJob.financialSummary.percentComplete}%</div>
          <div className="text-sm text-gray-500 mt-1">
            {childJobs.filter(j => j.status === "Completed").length} of {childJobs.length || "-"} child jobs
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <User className="w-4 h-4" />
            Assignee
          </div>
          <div className="text-gray-900">{currentJob.assignee}</div>
          <div className="text-sm text-gray-500 mt-1">Priority: {currentJob.priority}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <Calendar className="w-4 h-4" />
            Expected Completion
          </div>
          <div className="text-gray-900">{currentJob.expectedCompletion}</div>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList>
          <TabsTrigger value="hierarchy">Complete Job Hierarchy</TabsTrigger>
          <TabsTrigger value="financial">Financial Summary</TabsTrigger>
          <TabsTrigger value="timeline">Timeline & Activity</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* Job Hierarchy Tab */}
        <TabsContent value="hierarchy" className="mt-6">
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded">
            <h3 className="text-gray-900 mb-2">Complete Job Relationship View</h3>
            <p className="text-gray-600">
              This view shows the complete job hierarchy including parent (Mother), current job, siblings, and children.
              Click on any job ID to navigate to that job's detail view.
            </p>
          </div>

          <div className="space-y-6">
            {/* Show Grandparent if exists (for grandchild jobs) */}
            {grandparentJob && (
              <div>
                <h3 className="text-gray-700 mb-3 flex items-center gap-2">
                  <ArrowUp className="w-4 h-4" />
                  Grandparent (Original Mother Job)
                </h3>
                {renderJobCard(grandparentJob, "Grandparent Job", "border-blue-500 bg-blue-50", GitBranch)}
              </div>
            )}

            {/* Show Parent Job if exists */}
            {parentJob && !grandparentJob && (
              <div>
                <h3 className="text-gray-700 mb-3 flex items-center gap-2">
                  <ArrowUp className="w-4 h-4" />
                  Parent ({parentJob.type} Job)
                </h3>
                {renderJobCard(parentJob, "Parent Job", "border-green-500 bg-green-50", ChevronRight)}
              </div>
            )}

            {/* Show Parent Job for grandchild */}
            {parentJob && grandparentJob && (
              <div>
                <h3 className="text-gray-700 mb-3 flex items-center gap-2 ml-8">
                  <ArrowUp className="w-4 h-4" />
                  Parent (Child Job)
                </h3>
                <div className="ml-8">
                  {renderJobCard(parentJob, "Parent Job", "border-green-500 bg-green-50", ChevronRight)}
                </div>
              </div>
            )}

            {/* Current Job */}
            <div>
              <h3 className="text-gray-900 mb-3 flex items-center gap-2 font-semibold">
                <Activity className="w-5 h-5" />
                CURRENT JOB (You are viewing this)
              </h3>
              <Card className="p-4 border-4 border-blue-600 bg-blue-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <GitBranch className="w-6 h-6 text-blue-600" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xl text-gray-900">{currentJob.id}</h4>
                        <Badge variant={currentJob.type === "Mother" ? "default" : "secondary"}>
                          {currentJob.type}
                        </Badge>
                        <Badge variant={getStatusBadge(currentJob.status)}>
                          {currentJob.status}
                        </Badge>
                        <Badge className={getHealthBadge(currentJob.health)}>
                          {currentJob.health}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mt-1">{currentJob.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl text-gray-900">{currentJob.totalRevenue}</div>
                    <div className="text-gray-500">{currentJob.module || "Main Job"}</div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 text-sm mt-4 pt-4 border-t">
                  <div>
                    <span className="text-gray-500">Assignee:</span>
                    <div className="text-gray-900 flex items-center gap-1 mt-1">
                      <User className="w-3 h-3" />
                      {currentJob.assignee}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Created Date:</span>
                    <div className="text-gray-900">{currentJob.createdDate}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Expected Completion:</span>
                    <div className="text-gray-900">{currentJob.expectedCompletion}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Work Orders:</span>
                    <div className="text-gray-900">{currentJob.workOrders?.length || 0} WOs</div>
                  </div>
                </div>

                {currentJob.workOrders && currentJob.workOrders.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-sm text-gray-600 mb-2">Work Orders:</div>
                    <div className="flex flex-wrap gap-2">
                      {currentJob.workOrders.map((wo: any) => (
                        <button
                          key={wo.id}
                          onClick={() => onNavigate("form", undefined, "Work-Order", wo.id)}
                          className="px-3 py-1 bg-white border rounded text-sm hover:bg-gray-100 flex items-center gap-2"
                        >
                          <FileText className="w-3 h-3" />
                          {wo.id}
                          <span className="text-gray-500">({wo.department})</span>
                          <Badge variant={getStatusBadge(wo.status)} className="ml-1">
                            {wo.status}
                          </Badge>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* Show Sibling Jobs if exists */}
            {siblingJobs.length > 0 && (
              <div>
                <h3 className="text-gray-700 mb-3 flex items-center gap-2">
                  <ChevronRight className="w-4 h-4" />
                  Sibling Jobs (Other children of {parentJob?.id})
                </h3>
                <div className="space-y-3">
                  {siblingJobs.map((sibling) => (
                    <div key={sibling.id}>
                      {renderJobCard(sibling, "Sibling Job", "border-purple-500 bg-purple-50", ChevronRight)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Show Child Jobs if exists */}
            {childJobs.length > 0 && (
              <div>
                <h3 className="text-gray-700 mb-3 flex items-center gap-2">
                  <ArrowDown className="w-4 h-4" />
                  Child Jobs ({childJobs.length})
                </h3>
                <div className="space-y-3 ml-8">
                  {childJobs.map((child) => (
                    <div key={child.id}>
                      {renderJobCard(child, "Child Job", "border-green-500 bg-green-50", ChevronRight)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Summary */}
            <Card className="p-4 bg-gray-50">
              <h4 className="text-gray-900 mb-3">Hierarchy Summary</h4>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <div className="text-gray-600 mb-1">Current Job Type</div>
                  <div className="text-2xl text-blue-600">{currentJob.type}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Parent Jobs</div>
                  <div className="text-2xl text-green-600">{parentJob ? 1 : 0}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Child Jobs</div>
                  <div className="text-2xl text-purple-600">{childJobs.length}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Sibling Jobs</div>
                  <div className="text-2xl text-orange-600">{siblingJobs.length}</div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Financial Summary Tab */}
        <TabsContent value="financial" className="mt-6">
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Budget Tracking</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Budget:</span>
                  <span className="text-gray-900">{currentJob.financialSummary.totalBudget}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Spent:</span>
                  <span className="text-gray-900">{currentJob.financialSummary.totalSpent}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-gray-600">Remaining:</span>
                  <span className="text-green-600">{currentJob.financialSummary.remaining}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                  <div 
                    className="bg-blue-600 h-3 rounded-full" 
                    style={{ width: `${currentJob.financialSummary.percentComplete}%` }}
                  />
                </div>
                <div className="text-sm text-gray-500 text-center">
                  {currentJob.financialSummary.percentComplete}% Complete
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Profitability</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Profit:</span>
                  <span className="text-gray-900">{currentJob.financialSummary.expectedProfit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Actual Profit (To Date):</span>
                  <span className="text-gray-900">{currentJob.financialSummary.actualProfit}</span>
                </div>
                {currentJob.motherJobDetails && (
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-600">Profit Margin:</span>
                    <span className="text-green-600">{currentJob.motherJobDetails.margin}</span>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Activity Timeline</h3>
            <div className="space-y-4">
              {currentJob.timeline.map((event, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${
                      event.type.includes('completed') ? 'bg-green-500' :
                      event.type.includes('created') ? 'bg-blue-500' :
                      'bg-gray-400'
                    }`} />
                    {index < currentJob.timeline.length - 1 && (
                      <div className="w-0.5 h-12 bg-gray-300" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-gray-900">{event.event}</div>
                        <div className="text-sm text-gray-500">by {event.user}</div>
                      </div>
                      <div className="text-sm text-gray-500">{event.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Related Documents</h3>
            {currentJob.motherJobDetails ? (
              <div className="grid grid-cols-2 gap-4">
                <button className="p-4 border rounded hover:bg-gray-50 text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-900">Enquiry: {currentJob.motherJobDetails.enquiryRef}</span>
                  </div>
                  <div className="text-sm text-gray-500">Original customer enquiry</div>
                </button>
                <button className="p-4 border rounded hover:bg-gray-50 text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-900">Quotation: {currentJob.motherJobDetails.quotationRef}</span>
                  </div>
                  <div className="text-sm text-gray-500">Approved quotation</div>
                </button>
                <button className="p-4 border rounded hover:bg-gray-50 text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-900">Sales Order: {currentJob.motherJobDetails.salesOrder}</span>
                  </div>
                  <div className="text-sm text-gray-500">Confirmed sales order</div>
                </button>
              </div>
            ) : (
              <p className="text-gray-600">Child/Grandchild jobs inherit documents from parent Mother job.</p>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
