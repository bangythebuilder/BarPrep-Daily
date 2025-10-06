import { Plus, Brain, Upload, BarChart3, Zap } from "lucide-react";

const TABS = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "quick-setup", label: "Quick Setup", icon: Zap },
  { id: "manual", label: "Manual Addition", icon: Plus },
  { id: "ai", label: "AI Generation", icon: Brain },
  { id: "import", label: "Import Data", icon: Upload },
];

export default function DashboardTabs({ activeTab, onTabClick }) {
  return (
    <div className="mb-8">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabClick(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
