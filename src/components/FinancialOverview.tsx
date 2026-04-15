import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { TrendingUp, TrendingDown, DollarSign, AlertCircle, CheckCircle } from "lucide-react";

export function FinancialOverview() {
  const financialSummary = {
    totalRevenue: 245000,
    totalCost: 226500,
    totalProfit: 18500,
    profitMargin: 7.6,
    greenJobs: 12,
    yellowJobs: 4,
    redJobs: 2,
  };

  const jobFinancials = [
    {
      id: "JOB-M-101",
      name: "Sea Import Door to Door",
      status: "Green",
      revenue: 45000,
      cost: 41500,
      profit: 3500,
      margin: 7.8,
      timeSpent: 85,
      revenueShare: { salesperson: "John Doe", amount: 1050 },
      childJobsClosed: 4,
      childJobsTotal: 6,
    },
    {
      id: "JOB-M-102",
      name: "Container Conversion",
      status: "Yellow",
      revenue: 28000,
      cost: 26800,
      profit: 1200,
      margin: 4.3,
      timeSpent: 120,
      revenueShare: { salesperson: "Jane Smith", amount: 560 },
      childJobsClosed: 2,
      childJobsTotal: 4,
    },
    {
      id: "JOB-M-103",
      name: "Air Export Singapore",
      status: "Red",
      revenue: 15000,
      cost: 15500,
      profit: -500,
      margin: -3.3,
      timeSpent: 95,
      revenueShare: { salesperson: "Mike Johnson", amount: 0 },
      childJobsClosed: 1,
      childJobsTotal: 4,
    },
  ];

  const revenueShareTracking = [
    { salesperson: "John Doe", leadsRegistered: 8, leadsConverted: 3, totalRevenue: 85000, shareAmount: 4250, target: 100000, achieved: 85 },
    { salesperson: "Jane Smith", leadsRegistered: 6, leadsConverted: 2, totalRevenue: 52000, shareAmount: 2600, target: 80000, achieved: 65 },
    { salesperson: "Mike Johnson", leadsRegistered: 5, leadsConverted: 1, totalRevenue: 28000, shareAmount: 1400, target: 75000, achieved: 37.3 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Green": return "text-green-600";
      case "Yellow": return "text-yellow-600";
      case "Red": return "text-red-600";
      default: return "text-gray-600";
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Green": return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "Yellow": return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case "Red": return <AlertCircle className="w-5 h-5 text-red-600" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Financial Overview & Accountability</h2>
        <p className="text-gray-500">Color-coded financial monitoring with revenue tracking</p>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Total Revenue</p>
                <h3 className="text-green-600">QAR {financialSummary.totalRevenue.toLocaleString()}</h3>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Total Cost</p>
                <h3 className="text-red-600">QAR {financialSummary.totalCost.toLocaleString()}</h3>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Total Profit</p>
                <h3 className="text-emerald-600">QAR {financialSummary.totalProfit.toLocaleString()}</h3>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Profit Margin</p>
                <h3 className="text-emerald-600">{financialSummary.profitMargin}%</h3>
              </div>
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Color Code Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Job Financial Health Distribution</CardTitle>
          <CardDescription>Real-time color-coded status based on revenue vs cost</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-green-900">Green - Healthy</span>
                </div>
                <span className="text-green-900">{financialSummary.greenJobs}</span>
              </div>
              <p className="text-green-700">Meeting 2-3%+ profit target</p>
            </div>

            <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-yellow-900">Yellow - Warning</span>
                </div>
                <span className="text-yellow-900">{financialSummary.yellowJobs}</span>
              </div>
              <p className="text-yellow-700">Below target, needs attention</p>
            </div>

            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-red-900">Red - Critical</span>
                </div>
                <span className="text-red-900">{financialSummary.redJobs}</span>
              </div>
              <p className="text-red-700">Loss situation, immediate action</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="jobs">
        <TabsList>
          <TabsTrigger value="jobs">Job Financials</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Sharing</TabsTrigger>
          <TabsTrigger value="internal">Internal Billing</TabsTrigger>
        </TabsList>

        {/* Job Financials Tab */}
        <TabsContent value="jobs" className="space-y-4 mt-6">
          {jobFinancials.map((job) => (
            <Card key={job.id} className={`border-2 ${getStatusBg(job.status)}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {getStatusIcon(job.status)}
                      <CardTitle>{job.id}</CardTitle>
                      <Badge variant={job.status === "Green" ? "default" : job.status === "Yellow" ? "secondary" : "destructive"}>
                        {job.status}
                      </Badge>
                    </div>
                    <CardDescription className={`${getStatusColor(job.status)}`}>{job.name}</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500">Child Jobs Closed</p>
                    <p className="text-gray-900">{job.childJobsClosed} / {job.childJobsTotal}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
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
                    <p className="text-gray-500">Margin</p>
                    <p className={job.margin >= 2 ? "text-green-600" : "text-red-600"}>
                      {job.margin.toFixed(1)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Time Spent (hrs)</p>
                    <p className="text-gray-900">{job.timeSpent}</p>
                  </div>
                </div>

                {job.status === "Yellow" && (
                  <div className="p-3 bg-yellow-100 border border-yellow-300 rounded-lg mb-3">
                    <p className="text-yellow-900">
                      <strong>Auto-Billing Trigger:</strong> Margin below 2%. System suggests adding 30% to cost or using time sheet margin (25%)
                    </p>
                  </div>
                )}

                {job.status === "Red" && (
                  <div className="p-3 bg-red-100 border border-red-300 rounded-lg mb-3">
                    <p className="text-red-900">
                      <strong>Loss Alert:</strong> Immediate review required. Revenue QAR {job.revenue.toLocaleString()} vs Cost QAR {job.cost.toLocaleString()}. 
                      Consider cost reduction or client negotiation.
                    </p>
                  </div>
                )}

                <div className="p-3 bg-white rounded-lg border border-gray-200">
                  <p className="text-gray-700 mb-1">Revenue Share (Lead Brought By)</p>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-900">{job.revenueShare.salesperson}</p>
                    <p className={job.revenueShare.amount > 0 ? "text-green-600" : "text-gray-500"}>
                      {job.revenueShare.amount > 0 ? `QAR ${job.revenueShare.amount.toLocaleString()}` : "No share (loss)"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Revenue Sharing Tab */}
        <TabsContent value="revenue" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Salesperson Revenue Share Tracking</CardTitle>
              <CardDescription>Achievement from any business done by our group</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueShareTracking.map((person) => (
                  <div key={person.salesperson} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h3>{person.salesperson}</h3>
                      <Badge variant={person.achieved >= 80 ? "default" : person.achieved >= 50 ? "secondary" : "destructive"}>
                        {person.achieved.toFixed(1)}% of Target
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-3">
                      <div>
                        <p className="text-gray-500">Leads Registered</p>
                        <p className="text-gray-900">{person.leadsRegistered}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Converted</p>
                        <p className="text-green-600">{person.leadsConverted}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Total Revenue</p>
                        <p className="text-gray-900">QAR {person.totalRevenue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Share Amount</p>
                        <p className="text-green-600">QAR {person.shareAmount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Target</p>
                        <p className="text-gray-900">QAR {person.target.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${person.achieved >= 80 ? 'bg-green-500' : person.achieved >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(person.achieved, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Internal Billing Tab */}
        <TabsContent value="internal" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Internal Billing & Master Cost Center</CardTitle>
              <CardDescription>Child job billing flow to mother job cost center</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
                  <h4 className="text-blue-900 mb-3">JOB-M-101 - Master Cost Center</h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Origin FBB</p>
                        <p className="text-gray-500">Agent - Dubai</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-600">Billed</p>
                        <p className="text-gray-900">$2,500</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Ocean Freight</p>
                        <p className="text-gray-500">In-house Liner</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-600">Billed</p>
                        <p className="text-gray-900">$18,000</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Import Operations</p>
                        <p className="text-gray-500">Import Dept</p>
                      </div>
                      <div className="text-right">
                        <p className="text-blue-600">In Progress</p>
                        <p className="text-gray-500">Est. $3,500</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <div>
                        <p className="text-gray-900">Customs Clearance</p>
                        <p className="text-gray-500">CCD</p>
                      </div>
                      <div className="text-right">
                        <p className="text-blue-600">In Progress</p>
                        <p className="text-gray-500">Est. $5,000</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-100 border border-blue-300 rounded">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-900">Total Bills Received</span>
                      <span className="text-blue-900">$20,500 / $41,500</span>
                    </div>
                    <p className="text-blue-700 mt-1">
                      Mother job will close after all child jobs complete operational and accounting closure
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <h4 className="text-gray-900 mb-2">Internal Billing Process</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Each child job must achieve operational + accounting closure</li>
                    <li>• Minimum 2-3% profit required for child job viability</li>
                    <li>• Bills sent to Mother Job's Master Cost Center upon closure</li>
                    <li>• Mother job proceeds to Customer Billing after receiving all child bills</li>
                    <li>• Final job file archived (physical + soft format)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}