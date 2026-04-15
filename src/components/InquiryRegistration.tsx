import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";
import { CheckCircle2, Package, ShoppingCart, Factory } from "lucide-react";

export function InquiryRegistration() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const categories = [
    { value: "services", label: "Services", icon: Package },
    { value: "trading", label: "Trading", icon: ShoppingCart },
    { value: "manufacturing", label: "Manufacturing", icon: Factory },
  ];

  const servicesByCategory = {
    services: [
      "Sea Import Door to Door",
      "Sea Export Door to Door",
      "Air Import",
      "Air Export",
      "Customs Clearance",
      "Warehousing",
      "Transportation",
      "Origin FBB",
    ],
    trading: [
      "General Trading",
      "Import Trading",
      "Export Trading",
      "Re-export Services",
    ],
    manufacturing: [
      "Container Conversion",
      "Fabrication Services",
      "Carpentry Services",
      "Custom Manufacturing",
    ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Inquiry Registration Module</CardTitle>
          <CardDescription>
            Register new leads and opportunities across all business verticals. 
            Remember: Anybody can sell anything, everybody is a salesperson.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Inquiry registered successfully! Notification sent to the respective department head. 
                You will receive revenue share if this lead converts to business.
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business Category Selection */}
            <div className="space-y-3">
              <Label>Business Category</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category.value);
                      setSelectedService("");
                    }}
                    className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                      selectedCategory === category.value
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <category.icon className={`w-8 h-8 ${selectedCategory === category.value ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className={selectedCategory === category.value ? 'text-blue-900' : 'text-gray-700'}>
                      {category.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Service/Portfolio Selection */}
            {selectedCategory && (
              <div className="space-y-2">
                <Label htmlFor="service">Service / Portfolio</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger id="service">
                    <SelectValue placeholder="Select the service required" />
                  </SelectTrigger>
                  <SelectContent>
                    {servicesByCategory[selectedCategory as keyof typeof servicesByCategory]?.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Customer Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName">Customer Name</Label>
                <Input id="customerName" placeholder="Enter customer/company name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactPerson">Contact Person</Label>
                <Input id="contactPerson" placeholder="Contact person name" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="customer@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+971 XX XXX XXXX" />
              </div>
            </div>

            {/* Inquiry Details */}
            <div className="space-y-2">
              <Label htmlFor="description">Inquiry Description</Label>
              <Textarea 
                id="description" 
                placeholder="Describe the customer requirement in detail (e.g., Convert 20ft container into office space with AC, electrical fittings, and windows)"
                rows={4}
                required
              />
            </div>

            {/* Origin and Destination (for logistics services) */}
            {selectedCategory === "services" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="origin">Origin / Door 1</Label>
                  <Input id="origin" placeholder="e.g., Dubai, UAE" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination / Door 2</Label>
                  <Input id="destination" placeholder="e.g., Kochi, India" />
                </div>
              </div>
            )}

            {/* Estimated Value and Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="estimatedValue">Estimated Value (QAR)</Label>
                <Input id="estimatedValue" type="number" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeline">Expected Timeline</Label>
                <Select>
                  <SelectTrigger id="timeline">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (1-7 days)</SelectItem>
                    <SelectItem value="normal">Normal (1-2 weeks)</SelectItem>
                    <SelectItem value="planned">Planned (2-4 weeks)</SelectItem>
                    <SelectItem value="future">Future (1+ months)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Salesperson Information */}
            <div className="space-y-2">
              <Label htmlFor="salesperson">Salesperson (Lead Brought By)</Label>
              <Input id="salesperson" placeholder="Your name" required />
              <p className="text-gray-500">
                You will be credited for bringing this lead and receive revenue share if converted to business
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                Register Inquiry & Notify Department
              </Button>
              <Button type="button" variant="outline" onClick={() => alert("Saving inquiry as draft...")}>
                Save as Draft
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Information Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">How It Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-blue-800">
          <p>• <strong>Register the Lead:</strong> Fill in the inquiry details and specify the service required</p>
          <p>• <strong>Automatic Notification:</strong> The system immediately notifies the respective department head</p>
          <p>• <strong>Lead Ownership:</strong> You get credited for bringing the lead</p>
          <p>• <strong>Revenue Share:</strong> If the lead converts to business, you receive your share to meet your target</p>
          <p>• <strong>Target Achievement:</strong> Your target can be met from any business done by our group</p>
        </CardContent>
      </Card>
    </div>
  );
}