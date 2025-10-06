import { Zap, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function QuickSetupBanner({ onQuickSetupClick }) {
  const [isExecuting, setIsExecuting] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const executeAutoScale = async () => {
    setIsExecuting(true);
    setError(null);
    setResults(null);

    try {
      console.log("🚀 Starting auto-scale setup execution...");

      // Execute auto-scale setup (runs all immediate implementations)
      const autoScaleResponse = await fetch("/api/admin/auto-scale-setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!autoScaleResponse.ok) {
        throw new Error(`Auto-scale setup failed: ${autoScaleResponse.status}`);
      }

      const autoScaleData = await autoScaleResponse.json();
      console.log("✅ Auto-scale setup completed:", autoScaleData);

      // Test additional systems
      const testPromises = [
        fetch("/api/bar-exam-questions?type=all&limit=5").catch(() => null),
        fetch("/api/research", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: "hearsay exceptions",
            category: "cases",
            jurisdiction: "federal",
          }),
        }).catch(() => null),
      ];

      const [barExamResponse, researchResponse] =
        await Promise.all(testPromises);

      setResults({
        autoScale: autoScaleData,
        summary: {
          rulesAdded: autoScaleData.data?.total_rules_added || 0,
          operationsCompleted: autoScaleData.data?.operations?.length || 0,
          duration: autoScaleData.data?.duration_seconds || 0,
          success: autoScaleData.success,
        },
        systems: {
          barExam: barExamResponse?.ok || false,
          research: researchResponse?.ok || false,
        },
      });

      // Call the original callback if provided
      if (onQuickSetupClick) {
        onQuickSetupClick();
      }
    } catch (err) {
      console.error("❌ Execution failed:", err);
      setError(err.message);
    } finally {
      setIsExecuting(false);
    }
  };

  if (results) {
    return (
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 mb-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="h-8 w-8 text-green-200" />
              <h2 className="text-2xl font-bold">🎉 Scaling Complete!</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-200">
                  {results.summary.rulesAdded}
                </div>
                <div className="text-green-100 text-sm">Rules Added</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-200">
                  {results.summary.operationsCompleted}
                </div>
                <div className="text-green-100 text-sm">Operations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-200">
                  {results.summary.duration}s
                </div>
                <div className="text-green-100 text-sm">Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl">
                  {results.systems.barExam && results.systems.research
                    ? "🚀"
                    : "⚠️"}
                </div>
                <div className="text-green-100 text-sm">Systems</div>
              </div>
            </div>

            <p className="text-green-100">
              Your bar prep system now includes comprehensive legal rules,
              advanced research capabilities, bar exam questions, and enhanced
              performance optimizations!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 mb-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <AlertCircle className="h-8 w-8 text-red-200" />
              <h2 className="text-2xl font-bold">❌ Setup Failed</h2>
            </div>
            <p className="text-red-100 mb-4">{error}</p>
            <p className="text-red-200 text-sm">
              Check the browser console for detailed error information.
            </p>
          </div>
          <button
            onClick={executeAutoScale}
            className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 flex items-center space-x-2"
          >
            <Zap className="h-5 w-5" />
            <span>Retry Setup</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 mb-8 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">
            🚀 Welcome to BarPrep Admin!
          </h2>
          <p className="text-blue-100 mb-2">
            Scale your system with 1000+ comprehensive legal rules, enhanced
            research, and bar exam questions in seconds!
          </p>
          {isExecuting && (
            <div className="mt-4 bg-blue-500 bg-opacity-30 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="animate-spin w-5 h-5 border-2 border-blue-200 border-t-transparent rounded-full"></div>
                <div>
                  <p className="text-blue-100 font-semibold">
                    Executing scaling implementation...
                  </p>
                  <p className="text-blue-200 text-sm">
                    This may take a few minutes. Please wait...
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        <button
          onClick={executeAutoScale}
          disabled={isExecuting}
          className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center space-x-2 ${
            isExecuting
              ? "bg-gray-500 cursor-not-allowed text-gray-200"
              : "bg-white text-blue-600 hover:bg-gray-100"
          }`}
        >
          {isExecuting ? (
            <>
              <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
              <span>Executing...</span>
            </>
          ) : (
            <>
              <Zap className="h-5 w-5" />
              <span>Execute Scale-Up</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
