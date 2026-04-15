import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft, Save, Send, CheckCircle, Package, MapPin, TrendingUp
} from "lucide-react";

interface StockPreallocationFormProps {
  docId: string | null;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function StockPreallocationForm({ docId, onNavigate }: StockPreallocationFormProps) {
  const isNew = docId === "new";

  const preallocationData = !isNew ? {
    id: docId || "PREALLOC-2025-0089",
    order: "ORD-2025-0234",
    method: "FIFO",
    status: "Allocated",
    date: "2025-11-25",
    customer: "Al Jazeera Trading",
    items: [
      {
        item: "ITEM-0045",
        description: "Electronic Components",
        requestedQty: "100",
        allocatedQty: "100",
        location: "A1-R01-S03",
        expiryDate: "2026-06-15",
        batch: "BATCH-2025-045"
      },
      {
        item: "ITEM-0046",
        description: "Industrial Bearings",
        requestedQty: "50",
        allocatedQty: "50",
        location: "B2-R03-S05",
        expiryDate: "2027-01-20",
        batch: "BATCH-2025-046"
      }
    ]
  } : null;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("list", "warehouse", "Stock-Preallocation")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1 className="text-gray-900">
              {isNew ? "New Stock Preallocation" : preallocationData?.id}
            </h1>
            {!isNew && preallocationData && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="default">{preallocationData.status}</Badge>
                <Badge variant="outline">{preallocationData.method} Method</Badge>
                <span className="text-gray-500">Created on {preallocationData.date}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button size="sm">
            <Send className="w-4 h-4 mr-2" />
            {isNew ? "Allocate Stock" : "Update Allocation"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">Allocation Details</TabsTrigger>
          <TabsTrigger value="items">Item Allocation</TabsTrigger>
          <TabsTrigger value="feasibility">Feasibility Check</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label>Preallocation ID</Label>
                <Input 
                  value={isNew ? "Auto-generated" : preallocationData?.id}
                  disabled
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label>Customer Order *</Label>
                <Select defaultValue={preallocationData?.order || ""}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select order" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ORD-2025-0234">ORD-2025-0234 - Al Jazeera Trading</SelectItem>
                    <SelectItem value="ORD-2025-0235">ORD-2025-0235 - Qatar Imports</SelectItem>
                    <SelectItem value="ORD-2025-0236">ORD-2025-0236 - Gulf Trading Co</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Allocation Method *</Label>
                <Select defaultValue={preallocationData?.method || "FIFO"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FIFO">FIFO (First In First Out)</SelectItem>
                    <SelectItem value="FEFO">FEFO (First Expired First Out)</SelectItem>
                    <SelectItem value="LIFO">LIFO (Last In First Out)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Status</Label>
                <Select defaultValue={preallocationData?.status || "Allocated"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Allocated">Allocated</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="items" className="mt-6">
          <Card>
            <div className="p-6 border-b">
              <h3 className="text-gray-900">Allocated Items</h3>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead>Item Code</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Requested Qty</TableHead>
                    <TableHead className="text-right">Allocated Qty</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {!isNew && preallocationData?.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-gray-900">{item.item}</TableCell>
                      <TableCell className="text-gray-600">{item.description}</TableCell>
                      <TableCell className="text-right text-gray-900">{item.requestedQty}</TableCell>
                      <TableCell className="text-right text-green-600">{item.allocatedQty}</TableCell>
                      <TableCell className="text-gray-600">{item.location}</TableCell>
                      <TableCell className="text-gray-600">{item.batch}</TableCell>
                      <TableCell className="text-gray-600">{item.expiryDate}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-50 border-green-300 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Allocated
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="feasibility" className="mt-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Feasibility Check Results</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="text-gray-900 mb-1">Stock Available - Allocation Confirmed</h4>
                  <p className="text-gray-600">
                    All requested items are available in stock and have been successfully preallocated.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
