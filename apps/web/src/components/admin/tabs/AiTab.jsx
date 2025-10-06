import { Brain, Loader, CheckCircle, AlertCircle } from "lucide-react";

export default function AiTab({
  form,
  setForm,
  loading,
  result,
  onSubmit,
  tracks,
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">AI Rule Generation</h2>
      <p className="text-gray-600 mb-6">
        Generate high-quality legal rules using AI.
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
            max="10"
            value={form.count}
            onChange={(e) =>
              setForm({ ...form, count: parseInt(e.target.value) })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Difficulty Level
          </label>
          <select
            value={form.difficulty}
            onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom Instructions (Optional)
          </label>
          <textarea
            value={form.customPrompt}
            onChange={(e) =>
              setForm({ ...form, customPrompt: e.target.value })
            }
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Focus on modern applications, include state law variations..."
          />
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={!form.track || loading}
        className="mt-6 flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
      >
        {loading ? (
          <Loader className="animate-spin h-4 w-4" />
        ) : (
          <Brain className="h-4 w-4" />
        )}
        <span>{loading ? "Generating..." : "Generate Rules"}</span>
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
