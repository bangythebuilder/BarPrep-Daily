import { Loader } from "lucide-react";

export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="flex items-center space-x-3">
        <Loader className="animate-spin h-6 w-6 text-blue-600" />
        <span className="text-gray-600">Loading dashboard...</span>
      </div>
    </div>
  );
}
