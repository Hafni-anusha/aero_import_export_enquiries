import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { CheckCircle2, ArrowRight, Clock } from "lucide-react";

export function JobDelegation() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");

  const departments = [
    { value: "import", label: "Import Operations Department", modules: ["Import Operations", "Documentation"] },
    { value: "export", label: "Export Operations Department", modules: ["Export Operations", "Documentation"] },
    { value: "ccd", label: "Customs Clearance Department (CCD)", modules: ["Customs Clearance", "PRON Services"] },
    { value: "transport", label: "Aero Trans - Transportation", modules: ["FCL Transport", "LCL Transport", "Local Delivery"] },
    { value: "warehouse", label: "Warehouse Operations", modules: ["Storage", "Distribution", "Local Delivery"] },
    { value: "liner", label: "In-house Liner Agency (AFSC)", modules: ["Ocean Freight", "Air Freight"] },
    { value: "fabrication", label: "Fabrication Unit", modules: ["Container Conversion", "Metal Work"] },
    { value: "carpentry", label: "Carpentry Unit", modules: ["Interior Work", "Woodwork"] },
    { value: "agent", label: "External Agent", modules: ["Origin FBB", "Destination Services"] },
  ];

  const pendingDelegations = [
    { id: "DEL-001", motherJob: "JOB-M-101", childJob: "Transportation (FCL)", department: "Aero Trans", eta: "2025-11-20", priority: "High" },
    { id: "DEL-002", motherJob: "JOB-M-102", childJob: "Electrical Fittings", department: "External Contractor", eta: "2025-11-25", priority: "Medium" },
    { id: "DEL-003", motherJob: "JOB-M-101", childJob: "Local Delivery", department: "Warehouse", eta: "2025-11-22", priority: "Medium" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delegation Form */}
        <Card>
          <CardHeader>
            <CardTitle>Delegate Child Job</CardTitle>
            <CardDescription>
              Use the switching over option to delegate work to specialized departments
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted && (
              <Alert className="mb-6 border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Child Job delegated successfully! Record automatically sent to the respective department module.
                  Task added to their daily basket.
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Mother Job Selection */}
              <div className="space-y-2">
                <Label htmlFor="motherJob">Mother Job</Label>
                <Select value={selectedJob} onValueChange={setSelectedJob}>
                  <SelectTrigger id="motherJob">
                    <SelectValue placeholder="Select mother job" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JOB-M-101">JOB-M-101 - Sea Import Door to Door</SelectItem>
                    <SelectItem value="JOB-M-102">JOB-M-102 - Container Conversion</SelectItem>
                    <SelectItem value="JOB-M-103">JOB-M-103 - Air Export Singapore</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Task Description */}
              <div className="space-y-2">
                <Label htmlFor="taskName">Child Job / Task Name</Label>
                <Input id="taskName" placeholder="e.g., Customs Clearance, Transportation" required />
              </div>

              {/* Department Selection */}
              <div className="space-y-2">
                <Label htmlFor="department">Delegate To (Department/Section)</Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger id="department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.value} value={dept.value}>
                        {dept.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input id="startDate" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date / ETA</Label>
                  <Input id="dueDate" type="date" required />
                </div>
              </div>

              {/* Tariff Information */}
              <div className="space-y-2">
                <Label htmlFor="tariff">Tariff / Rate</Label>
                <Select>
                  <SelectTrigger id="tariff">
                    <SelectValue placeholder="Select tariff type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Tariff</SelectItem>
                    <SelectItem value="customized">Customized Tariff (Green)</SelectItem>
                    <SelectItem value="manual">Manual Entry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedCost">Estimated Cost (QAR)</Label>
                <Input id="estimatedCost" type="number" placeholder="0" required />
              </div>

              {/* Instructions */}
              <div className="space-y-2">
                <Label htmlFor="instructions">Delegation Instructions</Label>
                <Textarea 
                  id="instructions" 
                  placeholder="Provide specific instructions for the delegated department (e.g., special handling requirements, documentation needs, customer preferences)"
                  rows={4}
                />
              </div>

              {/* Priority */}
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select>
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High - Urgent</SelectItem>
                    <SelectItem value="medium">Medium - Normal</SelectItem>
                    <SelectItem value="low">Low - When Possible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit */}
              <Button type="submit" className="w-full">
                Delegate & Send to Department Module
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Pending Delegations & Info */}
        <div className="space-y-6">
          {/* Pending Delegations */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Delegations to Monitor</CardTitle>
              <CardDescription>Watch status of delegated tasks for timely completion</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingDelegations.map((del) => (
                <div key={del.id} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-900">{del.id}</span>
                        <Badge variant={del.priority === "High" ? "destructive" : "secondary"}>
                          {del.priority}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mt-1">{del.childJob}</p>
                    </div>
                    <Clock className="w-4 h-4 text-gray-400" />
                  </div>
                  <p className="text-gray-500">Mother Job: {del.motherJob}</p>
                  <p className="text-gray-500">Delegated to: {del.department}</p>
                  <p className="text-gray-500">ETA: {del.eta}</p>
                  <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => alert(`Checking status of ${del.childJob}`)}>
                    Check Status
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Delegation Process Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Delegation Process</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-blue-800">
              <p>• <strong>Automatic Routing:</strong> Record automatically sent to the respective department module</p>
              <p>• <strong>Modular Work:</strong> Department conducts entire work within their own module</p>
              <p>• <strong>Daily Basket:</strong> Delegated task appears in recipient's routine work list</p>
              <p>• <strong>Internal Billing:</strong> Child job subject to internal billing upon closure</p>
              <p>• <strong>Financial Flow:</strong> Bills sent to Mother Job's Master Cost Center after closure</p>
              <p>• <strong>Profitability:</strong> Each child job must maintain 2-3% minimum profit</p>
            </CardContent>
          </Card>

          {/* Department Modules */}
          <Card>
            <CardHeader>
              <CardTitle>Specialized Department Modules</CardTitle>
              <CardDescription>Auto-routing destinations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {departments.slice(0, 5).map((dept) => (
                <div key={dept.value} className="p-2 border border-gray-200 rounded">
                  <p className="text-gray-900">{dept.label}</p>
                  <p className="text-gray-500">{dept.modules.join(", ")}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}