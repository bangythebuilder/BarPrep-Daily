import { Database, BarChart3, Settings, CheckCircle } from "lucide-react";

const StatCard = ({ icon: Icon, label, value, colorClass }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <div className="flex items-center">
      <Icon className={`h-8 w-8 ${colorClass}`} />
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value || 0}</p>
      </div>
    </div>
  </div>
);

export default function StatsOverview({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <StatCard
        icon={Database}
        label="Total Rules"
        value={stats.totalRules}
        colorClass="text-blue-600"
      />
      <StatCard
        icon={BarChart3}
        label="Active Tracks"
        value={stats.activeTracks}
        colorClass="text-green-600"
      />
      <StatCard
        icon={Settings}
        label="Premium Rules"
        value={stats.premiumRules}
        colorClass="text-purple-600"
      />
      <StatCard
        icon={CheckCircle}
        label="Recent Additions"
        value={stats.recentAdditions}
        colorClass="text-orange-600"
      />
    </div>
  );
}
