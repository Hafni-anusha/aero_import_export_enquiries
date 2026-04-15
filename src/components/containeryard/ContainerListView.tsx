import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Search, Container, ArrowDownToLine, ArrowUpFromLine, Filter } from "lucide-react";
import { useState } from "react";

interface ContainerListViewProps {
  docType: string;
  onNavigate: (view: string, module?: string, docType?: string, docId?: string) => void;
}

export function ContainerListView({ docType, onNavigate }: ContainerListViewProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const getTitle = () => {
    switch (docType) {
      case "CY-Container":
        return "Container Inventory";
      case "CY-Gate-In":
        return "Gate In Records";
      case "CY-Gate-Out":
        return "Gate Out Records";
      case "CMNR-Inspection":
        return "Inspection Records";
      case "CMNR-Estimation":
        return "M&R Estimations";
      case "CMNR-Project":
        return "Fabrication Projects";
      case "CY-EDI":
        return "EDI Transmission Log";
      case "CY-Invoice":
        return "Billing & Invoices";
      default:
        return "Records";
    }
  };

  const getIcon = () => {
    switch (docType) {
      case "CY-Gate-In":
        return <ArrowDownToLine className="w-6 h-6 text-green-600" />;
      case "CY-Gate-Out":
        return <ArrowUpFromLine className="w-6 h-6 text-blue-600" />;
      default:
        return <Container className="w-6 h-6 text-purple-600" />;
    }
  };

  // Mock data for Container Inventory
  const containerData = [
    {
      id: "1",
      containerNumber: "MSCU1234567",
      liner: "MSC",
      type: "40ft Dry",
      grade: "A",
      zone: "A1",
      receivedDate: "2024-11-05",
      dwellDays: 42,
      status: "In Yard",
      reservedFor: "",
    },
    {
      id: "2",
      containerNumber: "CMAU7654321",
      liner: "CMA CGM",
      type: "40ft Dry",
      grade: "B",
      zone: "A2",
      receivedDate: "2024-10-28",
      dwellDays: 50,
      status: "In Yard",
      reservedFor: "Qatar Energy",
    },
    {
      id: "3",
      containerNumber: "HLCU9876543",
      liner: "Hapag-Lloyd",
      type: "20ft Dry",
      grade: "A",
      zone: "B1",
      receivedDate: "2024-12-01",
      dwellDays: 16,
      status: "In Yard",
      reservedFor: "",
    },
    {
      id: "4",
      containerNumber: "ONEU5555555",
      liner: "ONE",
      type: "40ft HC",
      grade: "C",
      zone: "C1",
      receivedDate: "2024-09-15",
      dwellDays: 93,
      status: "In Yard",
      reservedFor: "",
    },
    {
      id: "5",
      containerNumber: "MSCU2222222",
      liner: "MSC",
      type: "40ft Dry",
      grade: "A",
      zone: "A1",
      receivedDate: "2024-12-10",
      dwellDays: 7,
      status: "Pending Inspection",
      reservedFor: "",
    },
  ];

  // Mock data for Gate In
  const gateInData = [
    {
      id: "1",
      containerNumber: "MSCU2222222",
      liner: "MSC",
      gateInDate: "2024-12-10",
      zone: "A1",
      detentionFlag: false,
      inspectionStatus: "Pending",
    },
    {
      id: "2",
      containerNumber: "EVGU1111111",
      liner: "Evergreen",
      gateInDate: "2024-12-09",
      zone: "B2",
      detentionFlag: true,
      inspectionStatus: "Completed",
    },
  ];

  // Mock data for Inspections
  const inspectionData = [
    {
      id: "1",
      containerNumber: "MSCU1234567",
      inspectionDate: "2024-11-05",
      inspector: "Ahmed Al-Mansoori",
      currentGrade: "B",
      proposedGrade: "A",
      requiresRepair: false,
      status: "Completed",
    },
    {
      id: "2",
      containerNumber: "CMAU7654321",
      inspectionDate: "2024-10-28",
      inspector: "Mohammed Al-Thani",
      currentGrade: "A",
      proposedGrade: "B",
      requiresRepair: true,
      status: "Completed",
    },
  ];

  // Mock data for M&R Estimations
  const estimationData = [
    {
      id: "1",
      containerNumber: "CMAU7654321",
      estimationDate: "2024-10-29",
      damageType: "Fresh",
      responsibleParty: "Customer",
      totalAmount: 1500,
      status: "Approved",
    },
    {
      id: "2",
      containerNumber: "HLCU9876543",
      estimationDate: "2024-12-02",
      damageType: "Handling",
      responsibleParty: "Liner",
      totalAmount: 850,
      status: "Pending Approval",
    },
  ];

  const renderTable = () => {
    switch (docType) {
      case "CY-Container":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Container Number</TableHead>
                <TableHead>Liner</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Received Date</TableHead>
                <TableHead>Dwell Days</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reserved For</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {containerData.map((container) => (
                <TableRow key={container.id}>
                  <TableCell className="uppercase">{container.containerNumber}</TableCell>
                  <TableCell>{container.liner}</TableCell>
                  <TableCell>{container.type}</TableCell>
                  <TableCell>
                    <Badge className={
                      container.grade === "A" ? "bg-green-600" :
                      container.grade === "B" ? "bg-yellow-600" :
                      "bg-orange-600"
                    }>
                      {container.grade}
                    </Badge>
                  </TableCell>
                  <TableCell>{container.zone}</TableCell>
                  <TableCell>{container.receivedDate}</TableCell>
                  <TableCell>
                    <span className={container.dwellDays > 45 ? "text-orange-600" : ""}>
                      {container.dwellDays}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={container.status === "Pending Inspection" ? "secondary" : "outline"}>
                      {container.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{container.reservedFor || "-"}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case "CY-Gate-In":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Container Number</TableHead>
                <TableHead>Liner</TableHead>
                <TableHead>Gate In Date</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Detention</TableHead>
                <TableHead>Inspection</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {gateInData.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="uppercase">{record.containerNumber}</TableCell>
                  <TableCell>{record.liner}</TableCell>
                  <TableCell>{record.gateInDate}</TableCell>
                  <TableCell>{record.zone}</TableCell>
                  <TableCell>
                    {record.detentionFlag ? (
                      <Badge variant="destructive">Yes</Badge>
                    ) : (
                      <Badge variant="outline">No</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={record.inspectionStatus === "Pending" ? "secondary" : "outline"}>
                      {record.inspectionStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case "CMNR-Inspection":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Container Number</TableHead>
                <TableHead>Inspection Date</TableHead>
                <TableHead>Inspector</TableHead>
                <TableHead>Current Grade</TableHead>
                <TableHead>Proposed Grade</TableHead>
                <TableHead>Requires Repair</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inspectionData.map((inspection) => (
                <TableRow key={inspection.id}>
                  <TableCell className="uppercase">{inspection.containerNumber}</TableCell>
                  <TableCell>{inspection.inspectionDate}</TableCell>
                  <TableCell>{inspection.inspector}</TableCell>
                  <TableCell>
                    <Badge className="bg-gray-600">{inspection.currentGrade}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      inspection.proposedGrade === "A" ? "bg-green-600" :
                      inspection.proposedGrade === "B" ? "bg-yellow-600" :
                      "bg-orange-600"
                    }>
                      {inspection.proposedGrade}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {inspection.requiresRepair ? (
                      <Badge variant="destructive">Yes</Badge>
                    ) : (
                      <Badge variant="outline">No</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{inspection.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case "CMNR-Estimation":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Container Number</TableHead>
                <TableHead>Estimation Date</TableHead>
                <TableHead>Damage Type</TableHead>
                <TableHead>Responsible Party</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {estimationData.map((estimation) => (
                <TableRow key={estimation.id}>
                  <TableCell className="uppercase">{estimation.containerNumber}</TableCell>
                  <TableCell>{estimation.estimationDate}</TableCell>
                  <TableCell>{estimation.damageType}</TableCell>
                  <TableCell>{estimation.responsibleParty}</TableCell>
                  <TableCell>QAR {estimation.totalAmount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge className={
                      estimation.status === "Approved" ? "bg-green-600" :
                      "bg-yellow-600"
                    }>
                      {estimation.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      default:
        return (
          <div className="p-12 text-center text-gray-500">
            <p>No data available for {docType}</p>
          </div>
        );
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gray-50 rounded-lg">
            {getIcon()}
          </div>
          <div>
            <h1 className="text-2xl">{getTitle()}</h1>
            <p className="text-gray-600">Manage and view {getTitle().toLowerCase()}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => onNavigate("form", "containeryard", docType, "new")}>
            Create New
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search containers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        {renderTable()}
      </Card>
    </div>
  );
}
