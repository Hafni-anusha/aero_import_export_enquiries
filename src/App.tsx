import { useState } from "react";
import { Building2, Home, Package, Ship, Anchor, Truck, Warehouse, FileText, Settings, LogOut, User as UserIcon } from "lucide-react";
import { Sidebar } from "./components/erpnext/Sidebar";
import { SecondaryNav } from "./components/erpnext/SecondaryNav";
import { Workspace } from "./components/erpnext/Workspace";
import { ListView } from "./components/erpnext/ListView";
import { FormView } from "./components/erpnext/FormView";
import { ReportView } from "./components/erpnext/ReportView";
import { JobDetailView } from "./components/erpnext/JobDetailView";
import { CCQMainWorkspace } from "./components/ccq/CCQMainWorkspace";
import { LoginPage } from "./components/auth/LoginPage";
import { UserManagement } from "./components/admin/UserManagement";
import { authenticateUser, type User } from "./lib/users";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import aeroIcon from "figma:asset/6989fcc0141c61cf391ef8351765cf75060b02ef.png";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState("workspace");
  const [currentModule, setCurrentModule] = useState("aero-freight");
  const [currentDocType, setCurrentDocType] = useState("");
  const [currentDoc, setCurrentDoc] = useState<string | null>(null);
  const [warehouseSubModule, setWarehouseSubModule] = useState<string | null>(null);

  const handleLogin = (username: string, password: string): boolean => {
    const user = authenticateUser(username, password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView("workspace");
    setCurrentModule("aero-freight");
  };

  // Show login page if not authenticated
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const handleNavigate = (view: string, module?: string, docType?: string, docId?: string) => {
    setCurrentView(view);
    if (module) {
      // Handle special warehouse sub-modules
      if (module === "warehouse-inbound" || module === "warehouse-outbound" || 
          module === "warehouse-central" || module === "warehouse-internal" || 
          module === "warehouse-asrs") {
        setCurrentModule("warehouse");
        setWarehouseSubModule(module);
      } else if (module === "warehouse") {
        setCurrentModule("warehouse");
        setWarehouseSubModule(null);
      }
      // Handle special freight sub-modules
      else if (module === "freight-export" || module === "freight-import") {
        setCurrentModule("freight");
        setWarehouseSubModule(module);
      } else if (module === "freight") {
        setCurrentModule("freight");
        setWarehouseSubModule(null);
      }
      // Handle special transport sub-modules
      else if (module === "transport-fleet" || module === "transport-drivers" || 
               module === "transport-trips" || module === "transport-maintenance" ||
               module === "transport-gps" || module === "transport-compliance") {
        setCurrentModule("transport");
        setWarehouseSubModule(module);
      } else if (module === "transport") {
        setCurrentModule("transport");
        setWarehouseSubModule(null);
      }
      // Handle special customs sub-modules
      else if (module === "customs-import" || module === "customs-export" || 
               module === "customs-bayan" || module === "customs-documents" ||
               module === "customs-finance" || module === "customs-cardholder") {
        setCurrentModule("customs");
        setWarehouseSubModule(module);
      } else if (module === "customs") {
        setCurrentModule("customs");
        setWarehouseSubModule(null);
      } else {
        setCurrentModule(module);
        setWarehouseSubModule(null);
      }
    }
    if (docType) setCurrentDocType(docType);
    if (docId !== undefined) setCurrentDoc(docId);
  };

  const handleCloseDetail = () => {
    setCurrentView("list");
  };

  // Determine if secondary nav should be shown (not for warehouse or freight modules - they use card-based workspaces)
  const showSecondaryNav = currentModule !== "aero-freight" && currentModule !== "warehouse" && currentModule !== "freight" && currentModule !== "transport" && currentModule !== "customs" && currentModule !== "ccq" && currentModule !== "realestate" && currentModule !== "mobility" && currentModule !== "containeryard" && currentView !== "detail";

  return (
    <div className="flex h-screen bg-gray-100">
      {/* ERPNext Sidebar */}
      <Sidebar 
        currentModule={currentModule}
        onModuleChange={(module) => {
          setCurrentModule(module);
          setCurrentView("workspace");
          setWarehouseSubModule(null);
        }}
        isAdmin={currentUser.role === "Administrator"}
      />

      {/* Secondary Navigation (expandable sub-menus) */}
      {showSecondaryNav && (
        <SecondaryNav 
          currentModule={currentModule}
          onNavigate={handleNavigate}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-gray-300 h-14 flex items-center px-4 justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handleNavigate("workspace")}
              className="flex items-center gap-2 hover:text-blue-600 transition-colors"
            >
              <img src={aeroIcon} alt="Aero Freight" className="w-6 h-6" />
              <span>Aero Freight</span>
            </button>
            <span className="text-gray-400">/</span>
            <button
              onClick={() => {
                handleNavigate("workspace", currentModule);
              }}
              className="text-gray-600 hover:text-blue-600 transition-colors uppercase"
            >
              {currentModule.replace("-", " ")}
            </button>
            {warehouseSubModule && (
              <>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => {
                    handleNavigate("workspace", warehouseSubModule);
                  }}
                  className="text-gray-600 hover:text-blue-600 transition-colors uppercase"
                >
                  {warehouseSubModule
                    .replace("warehouse-", "")
                    .replace("freight-", "")
                    .replace("transport-", "")
                    .replace("customs-", "")
                    .replace("-", " ")}
                </button>
              </>
            )}
            {currentDocType && (
              <>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => {
                    handleNavigate("list", warehouseSubModule || currentModule, currentDocType);
                  }}
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {currentDocType}
                </button>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-gray-600">
                {currentUser.role}
              </Badge>
              <Badge className="bg-blue-600 text-white">
                <UserIcon className="w-4 h-4 mr-1" />
                {currentUser.fullName}
              </Badge>
            </div>
            <div className="text-gray-500 border-l pl-3">Doha, Qatar</div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          {currentModule === "user-management" ? (
            <UserManagement currentUser={currentUser} onNavigate={handleNavigate} />
          ) : (
            <>
              {currentView === "workspace" && (
                <Workspace 
                  module={currentModule}
                  warehouseSubModule={warehouseSubModule}
                  onNavigate={handleNavigate}
                />
              )}
              
              {currentView === "list" && (
                <ListView 
                  docType={currentDocType}
                  onNavigate={handleNavigate}
                />
              )}
              
              {currentView === "form" && (
                <FormView 
                  docType={currentDocType}
                  docId={currentDoc}
                  onNavigate={handleNavigate}
                />
              )}
              
              {currentView === "report" && (
                <ReportView 
                  reportType={currentDocType}
                  onNavigate={handleNavigate}
                />
              )}

              {currentView === "detail" && currentDocType === "Job" && (
                <JobDetailView 
                  jobId={currentDoc || ""}
                  onNavigate={handleNavigate}
                  onClose={handleCloseDetail}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}