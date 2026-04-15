import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";

export function WorkOrderCreation() {
  const [submitted, setSubmitted] = useState(false);
  const [revenueItems, setRevenueItems] = useState([{ description: "", rate: "" }]);
  const [costItems, setCostItems] = useState([{ description: "", cost: "" }]);

  const addRevenueItem = () => {
    setRevenueItems([...revenueItems, { description: "", rate: "" }]);
  };

  const removeRevenueItem = (index: number) => {
    setRevenueItems(revenueItems.filter((_, i) => i !== index));
  };

  const addCostItem = () => {
    setCostItems([...costItems, { description: "", cost: "" }]);
  };

  const removeCostItem = (index: number) => {
    setCostItems(costItems.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Work Order / Finance Plan Creation</CardTitle>
          <CardDescription>
            Define the financial and accounting plan for the job. Once created, the job moves to "Job in Progress" status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Work Order created successfully! Job has been moved to "Job in Progress" status. 
                Operational teams can now proceed with execution using system instructions.
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Job Selection */}
            <div className="space-y-2">
              <Label htmlFor="job">Select Job</Label>
              <Select>
                <SelectTrigger id="job">
                  <SelectValue placeholder="Select the job to create work order for" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JOB-M-101">JOB-M-101 - Sea Import Door to Door</SelectItem>
                  <SelectItem value="JOB-M-102">JOB-M-102 - Container Conversion</SelectItem>
                  <SelectItem value="JOB-M-103">JOB-M-103 - Air Export Singapore</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Work Order Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="woNumber">Work Order Number</Label>
                <Input id="woNumber" placeholder="WO-2025-001" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" required />
              </div>
            </div>

            {/* Revenue Section */}
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle>Selling Rate Details (Revenue)</CardTitle>
                <CardDescription>Define all revenue streams for this job</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {revenueItems.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-3">
                    <div className="col-span-7">
                      <Input 
                        placeholder="Service description (e.g., Ocean Freight, Customs Clearance)"
                        value={item.description}
                        onChange={(e) => {
                          const newItems = [...revenueItems];
                          newItems[index].description = e.target.value;
                          setRevenueItems(newItems);
                        }}
                      />
                    </div>
                    <div className="col-span-4">
                      <Input 
                        type="number" 
                        placeholder="Rate (QAR)"
                        value={item.rate}
                        onChange={(e) => {
                          const newItems = [...revenueItems];
                          newItems[index].rate = e.target.value;
                          setRevenueItems(newItems);
                        }}
                      />
                    </div>
                    <div className="col-span-1">
                      {revenueItems.length > 1 && (
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon"
                          onClick={() => removeRevenueItem(index)}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={addRevenueItem}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Revenue Item
                </Button>
              </CardContent>
            </Card>

            {/* Cost Section */}
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle>Cost Details</CardTitle>
                <CardDescription>Define all cost components for this job</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {costItems.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-3">
                    <div className="col-span-7">
                      <Input 
                        placeholder="Cost description (e.g., Agent charges, Transportation)"
                        value={item.description}
                        onChange={(e) => {
                          const newItems = [...costItems];
                          newItems[index].description = e.target.value;
                          setCostItems(newItems);
                        }}
                      />
                    </div>
                    <div className="col-span-4">
                      <Input 
                        type="number" 
                        placeholder="Cost (QAR)"
                        value={item.cost}
                        onChange={(e) => {
                          const newItems = [...costItems];
                          newItems[index].cost = e.target.value;
                          setCostItems(newItems);
                        }}
                      />
                    </div>
                    <div className="col-span-1">
                      {costItems.length > 1 && (
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon"
                          onClick={() => removeCostItem(index)}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={addCostItem}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Cost Item
                </Button>
              </CardContent>
            </Card>

            {/* Profit Sharing */}
            <Card>
              <CardHeader>
                <CardTitle>Profit Sharing Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="targetProfit">Target Profit %</Label>
                    <Input id="targetProfit" type="number" placeholder="e.g., 3" defaultValue="3" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salesCommission">Sales Commission %</Label>
                    <Input id="salesCommission" type="number" placeholder="e.g., 2" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="opsBonus">Operations Bonus %</Label>
                    <Input id="opsBonus" type="number" placeholder="e.g., 1" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agent Commission */}
            <div className="space-y-2">
              <Label htmlFor="agentCommission">Agent Commission Details</Label>
              <Textarea 
                id="agentCommission" 
                placeholder="Specify agent commission structure (e.g., Origin agent: 5% of FBB charges, Destination agent: QAR 500 flat)"
                rows={3}
              />
            </div>

            {/* Customer Rebate */}
            <div className="space-y-2">
              <Label htmlFor="customerRebate">Customer Rebate Provision</Label>
              <Input id="customerRebate" type="number" placeholder="Amount reserved for customer rebate (QAR)" />
            </div>

            {/* Operational Instructions */}
            <div className="space-y-2">
              <Label htmlFor="instructions">Written Instructions for Operations Team</Label>
              <Textarea 
                id="instructions" 
                placeholder="Provide detailed instructions for operational teams to follow (e.g., specific routing requirements, special handling instructions, documentation requirements)"
                rows={5}
                required
              />
            </div>

            {/* Submit */}
            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                Create Work Order & Move to Job in Progress
              </Button>
              <Button type="button" variant="outline" onClick={() => alert("Saving work order as draft...")}>
                Save as Draft
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Work Order Purpose</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-blue-800">
          <p>• <strong>Financial Blueprint:</strong> Defines the complete financial plan for the job</p>
          <p>• <strong>Authorization:</strong> Enables transition to "Job in Progress" status</p>
          <p>• <strong>Operational Guidance:</strong> Provides written instructions for independent execution</p>
          <p>• <strong>Profit Planning:</strong> Ensures minimum 2-3% profit margin is targeted</p>
          <p>• <strong>Accountability:</strong> Sets clear expectations for revenue sharing and commissions</p>
        </CardContent>
      </Card>
    </div>
  );
}