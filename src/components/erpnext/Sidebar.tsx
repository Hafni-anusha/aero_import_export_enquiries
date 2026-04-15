import { Home, Package, Ship, Anchor, Truck, Warehouse, FileText, GitBranch, DollarSign, Plane, ClipboardCheck, Settings, Globe, Building2, Users, Building, Container } from "lucide-react";
import { cn } from "../ui/utils";
import aeroIcon from "figma:asset/6989fcc0141c61cf391ef8351765cf75060b02ef.png";

interface SidebarProps {
  currentModule: string;
  onModuleChange: (module: string) => void;
  isAdmin?: boolean;
}

export function Sidebar({ currentModule, onModuleChange, isAdmin = false }: SidebarProps) {
  const modules = [
    { id: "aero-freight", name: "Home", icon: Home },
    { id: "enquiry", name: "Enquiry", icon: FileText },
    { id: "freight", name: "Freight", icon: Globe },
    { id: "export", name: "Export", icon: Ship },
    { id: "import", name: "Import", icon: Anchor },
    { id: "packing", name: "Packing", icon: Package },
    { id: "transport", name: "Transport", icon: Truck },
    { id: "warehouse", name: "Warehouse", icon: Warehouse },
    { id: "customs", name: "Customs", icon: ClipboardCheck },
    { id: "containeryard", name: "CY & M&R", icon: Container },
    { id: "ccq", name: "CCQ", icon: Building2 },
    { id: "realestate", name: "Real Estate", icon: Building },
    { id: "mobility", name: "Mobility", icon: Plane },
    { id: "financial", name: "Financial", icon: DollarSign },
  ];

  return (
    <div className="w-16 bg-gray-900 flex flex-col items-center py-4 gap-1">
      <div className="mb-6">
        <img 
          src={aeroIcon} 
          alt="Aero Freight" 
          className="w-10 h-10 object-contain"
        />
      </div>
      
      {modules.map((module) => {
        const Icon = module.icon;
        const isActive = currentModule === module.id;
        
        return (
          <button
            key={module.id}
            onClick={() => onModuleChange(module.id)}
            className={cn(
              "w-12 h-12 rounded flex flex-col items-center justify-center gap-1 transition-colors group relative",
              isActive 
                ? "bg-blue-600 text-white" 
                : "text-gray-400 hover:text-white hover:bg-gray-800"
            )}
            title={module.name}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px]">{module.name}</span>
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {module.name}
            </div>
          </button>
        );
      })}

      <div className="mt-auto space-y-1">
        {isAdmin && (
          <button
            onClick={() => onModuleChange("user-management")}
            className={cn(
              "w-12 h-12 rounded flex flex-col items-center justify-center transition-colors group relative",
              currentModule === "user-management"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-800"
            )}
            title="User Management"
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px]">Users</span>
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              User Management
            </div>
          </button>
        )}
        
        <button
          className="w-12 h-12 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}