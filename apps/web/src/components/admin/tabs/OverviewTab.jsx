import { Database } from "lucide-react";

export default function OverviewTab({ stats }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">Database Overview</h2>
      {stats.trackBreakdown && stats.trackBreakdown.length > 0 ? (
        <div className="space-y-4">
          {stats.trackBreakdown.map((track) => (
            <div
              key={track.track}
              className="flex justify-between items-center"
            >
              <span className="font-medium">{track.track}</span>
              <span className="text-gray-600">{track.count} rules</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Database className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No rules in database yet.</p>
          <p className="text-gray-400 text-sm">
            Use Quick Setup to get started!
          </p>
        </div>
      )}
    </div>
  );
}
