import { Zap, Loader, CheckCircle, AlertCircle } from "lucide-react";

const QuickSetupDetails = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
    <div className="bg-blue-50 p-6 rounded-lg">
      <h3 className="font-bold text-blue-900 mb-3">📚 What You'll Get:</h3>
      <ul className="text-blue-800 space-y-2">
        <li>• 100+ Evidence rules with examples</li>
        <li>• 100+ Contract law fundamentals</li>
        <li>• 100+ Tort principles and cases</li>
        <li>• 100+ Criminal law elements</li>
        <li>• 100+ Constitutional law standards</li>
        <li>• 100+ Property law concepts</li>
        <li>• Multiple choice questions for each rule</li>
        <li>• Comprehensive rationales and explanations</li>
      </ul>
    </div>

    <div className="bg-green-50 p-6 rounded-lg">
      <h3 className="font-bold text-green-900 mb-3">⚡ Why Quick Setup?</h3>
      <ul className="text-green-800 space-y-2">
        <li>• Start testing your app immediately</li>
        <li>• Professional-quality legal content</li>
        <li>• Covers all major bar exam topics</li>
        <li>• Properly formatted and validated</li>
        <li>• Ready for mobile and web apps</li>
        <li>• Perfect for development and demos</li>
        <li>• Can be customized later</li>
        <li>• Based on real bar prep materials</li>
      </ul>
    </div>
  </div>
);

const QuickSetupLoader = ({ step }) => {
  const steps = [
    "Preparing database...",
    "Adding Evidence rules...",
    "Adding Contract rules...",
    "Adding Tort rules...",
    "Adding Criminal Law rules...",
    "Adding Constitutional Law rules...",
    "Adding Property rules...",
    "Finalizing setup...",
  ];

  const progress = (step / 8) * 100;
  const currentStepText =
    step > 0 && step <= 8
      ? `Step ${step}/8: ${steps[step - 1]}`
      : "Initializing...";

  return (
    <div className="bg-blue-50 p-6 rounded-lg mb-6">
      <div className="flex items-center justify-center mb-4">
        <Loader className="animate-spin h-8 w-8 text-blue-600 mr-3" />
        <span className="text-lg font-semibold text-blue-900">
          Setting up your database...
        </span>
      </div>
      <div className="w-full bg-blue-200 rounded-full h-3">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-blue-700 text-center mt-3">{currentStepText}</p>
    </div>
  );
};

const QuickSetupResult = ({ result }) => {
  if (!result) return null;

  return (
    <div
      className={`p-6 rounded-lg mb-6 ${
        result.success ? "bg-green-50" : "bg-red-50"
      }`}
    >
      <div className="flex items-center space-x-2 mb-3">
        {result.success ? (
          <CheckCircle className="h-6 w-6 text-green-600" />
        ) : (
          <AlertCircle className="h-6 w-6 text-red-600" />
        )}
        <span
          className={`font-bold text-lg ${
            result.success ? "text-green-900" : "text-red-900"
          }`}
        >
          {result.success ? "Setup Complete!" : "Setup Failed"}
        </span>
      </div>
      <p
        className={`${result.success ? "text-green-800" : "text-red-800"}`}
      >
        {result.message || result.error}
      </p>
      {result.details && (
        <div className="mt-4 text-sm">
          {result.success ? (
            <>
              <p className="text-green-700">
                ✅ Successfully imported {result.details.imported} rules
              </p>
              {result.details.skipped > 0 && (
                <p className="text-yellow-700">
                  ⚠️ Skipped {result.details.skipped} duplicate rules
                </p>
              )}
              <p className="text-green-700 mt-2">
                🎉 Your app is now ready to use! Check the mobile app or start
                adding more content.
              </p>
            </>
          ) : (
            <p className="text-red-700">Failed at step {result.details.step}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default function QuickSetupTab({ loading, step, result, onStart }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="text-center mb-8">
        <Zap className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Quick Setup</h2>
        <p className="text-lg text-gray-600 mb-6">
          Get your BarPrep app running in seconds! This will add 600+
          comprehensive legal rules covering all major bar exam subjects.
        </p>
      </div>

      <QuickSetupDetails />

      {loading && <QuickSetupLoader step={step} />}

      <QuickSetupResult result={result} />

      <div className="text-center">
        <button
          onClick={onStart}
          disabled={loading}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center space-x-3 mx-auto disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader className="animate-spin h-6 w-6" />
              <span>Setting up...</span>
            </>
          ) : (
            <>
              <Zap className="h-6 w-6" />
              <span>Start Quick Setup</span>
            </>
          )}
        </button>
        <p className="text-gray-500 text-sm mt-3">
          This will add sample rules to your database. Takes about 30 seconds.
        </p>
      </div>
    </div>
  );
}
