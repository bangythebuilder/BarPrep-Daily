import { Upload, Loader, CheckCircle, AlertCircle } from "lucide-react";

export default function ImportTab({
  form,
  setForm,
  loading,
  result,
  onSubmit,
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">
        Import Existing Content
      </h2>
      <p className="text-gray-600 mb-6">
        Import rules from JSON, CSV, or other bar prep formats.
      </p>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Format
            </label>
            <select
              value={form.format}
              onChange={(e) =>
                setForm({ ...form, format: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="json">JSON</option>
              <option value="csv">CSV</option>
              <option value="barbri">BARBRI</option>
              <option value="kaplan">Kaplan</option>
              <option value="themis">Themis</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Source Name (Optional)
            </label>
            <input
              type="text"
              value={form.source}
              onChange={(e) =>
                setForm({ ...form, source: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., BARBRI Outlines 2024"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Data to Import
          </label>
          <textarea
            value={form.data}
            onChange={(e) =>
              setForm({ ...form, data: e.target.value })
            }
            rows={10}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste your JSON, CSV, or formatted data here..."
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="validate"
            checked={form.validate}
            onChange={(e) =>
              setForm({ ...form, validate: e.target.checked })
            }
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label
            htmlFor="validate"
            className="ml-2 block text-sm text-gray-900"
          >
            Validate data before import (recommended)
          </label>
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={!form.data || loading}
        className="mt-6 flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? (
          <Loader className="animate-spin h-4 w-4" />
        ) : (
          <Upload className="h-4 w-4" />
        )}
        <span>{loading ? "Importing..." : "Import Rules"}</span>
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
          {result.data && (
            <div className="mt-2 text-sm">
              <p>Imported: {result.data.imported_count} rules</p>
              {result.data.skipped_count > 0 && (
                <p>Skipped: {result.data.skipped_count} rules</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
