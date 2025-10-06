import { Plus, Loader, CheckCircle, AlertCircle } from "lucide-react";

export default function ManualTab({
  form,
  setForm,
  loading,
  result,
  onSubmit,
  tracks,
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">Manual Rule Addition</h2>
      <p className="text-gray-600 mb-6">
        Add pre-built rules from our curated templates.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subject Track
          </label>
          <select
            value={form.track}
            onChange={(e) => setForm({ ...form, track: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a track...</option>
            {tracks.map((track) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Rules
          </label>
          <input
            type="number"
            min="1"
            max="20"
            value={form.count}
            onChange={(e) =>
              setForm({
                ...form,
                count: parseInt(e.target.value),
              })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={!form.track || loading}
        className="mt-6 flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? (
          <Loader className="animate-spin h-4 w-4" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
        <span>{loading ? "Adding..." : "Add Rules"}</span>
      </button>

      {result && (
        <div
          className={`mt-4 p-4 rounded-lg ${
            result.success
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          <div className="flex items-center space-x-2">
            {result.success ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
            <span className="font-medium">
              {result.message || result.error}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
