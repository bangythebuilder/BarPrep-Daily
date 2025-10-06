"use client";

import React, { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import {
  Play,
  Pause,
  RefreshCw,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Download,
  Settings,
  Zap,
} from "lucide-react";

export default function BarQuestionsAdminPage() {
  const { data: user, loading: userLoading } = useUser();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generationLoading, setGenerationLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [bulkGenerationStatus, setBulkGenerationStatus] = useState(null);

  // Check authentication and redirect if needed
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin/bar-questions";
    }
  }, [user, userLoading]);

  // Helper function to handle authentication errors
  const handleAuthError = (response) => {
    if (response.status === 401) {
      console.log("Authentication required, redirecting to signin");
      window.location.href =
        "/account/signin?callbackUrl=" +
        encodeURIComponent(window.location.pathname);
      return true;
    }
    return false;
  };

  // Fetch dashboard data
  useEffect(() => {
    fetchDashboardData();
    // Set up periodic refresh
    const interval = setInterval(fetchDashboardData, 30000); // 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch("/api/admin/bar-questions/dashboard");

      // Check for authentication error
      if (handleAuthError(response)) {
        return;
      }

      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      } else {
        console.error(
          "Failed to fetch dashboard data:",
          response.status,
          response.statusText,
        );
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const startBulkGeneration = async (template) => {
    setGenerationLoading(true);
    try {
      const response = await fetch("/api/admin/bar-questions/bulk-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          template,
          batch_name: `Admin Bulk Generation - ${new Date().toLocaleString()}`,
        }),
      });

      // Check for authentication error
      if (handleAuthError(response)) {
        return;
      }

      if (response.ok) {
        const result = await response.json();
        setBulkGenerationStatus(result);

        // Refresh dashboard data
        setTimeout(() => {
          fetchDashboardData();
        }, 2000);
      } else {
        const error = await response.json();
        setBulkGenerationStatus({
          success: false,
          error: error.error || "Generation failed",
        });
      }
    } catch (error) {
      setBulkGenerationStatus({
        success: false,
        error: error.message,
      });
    } finally {
      setGenerationLoading(false);
    }
  };

  // Show loading while checking authentication
  if (userLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, show message while redirecting
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Please sign in to access the bar questions admin
          </p>
          <a
            href="/account/signin?callbackUrl=/admin/bar-questions"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-red-500" />
          <p className="text-gray-600">Failed to load dashboard data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bar Exam Questions Admin
          </h1>
          <p className="text-gray-600">
            Manage and monitor the generation of bar exam questions across all
            subjects and formats
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => startBulkGeneration("full_mbe_prep")}
              disabled={generationLoading}
              className="flex items-center justify-center p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Zap className="w-5 h-5 mr-2" />
              {generationLoading
                ? "Generating..."
                : "Generate 400 MBE Questions"}
            </button>

            <button
              onClick={() => startBulkGeneration("essay_collection")}
              disabled={generationLoading}
              className="flex items-center justify-center p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              <FileText className="w-5 h-5 mr-2" />
              {generationLoading
                ? "Generating..."
                : "Generate 84 Essay Questions"}
            </button>

            <button
              onClick={() => startBulkGeneration("performance_tests")}
              disabled={generationLoading}
              className="flex items-center justify-center p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
            >
              <Settings className="w-5 h-5 mr-2" />
              {generationLoading
                ? "Generating..."
                : "Generate 24 Performance Tests"}
            </button>
          </div>

          {bulkGenerationStatus && (
            <div
              className={`mt-4 p-4 rounded-lg ${
                bulkGenerationStatus.success
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              {bulkGenerationStatus.success ? (
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-800">
                      Bulk Generation Started Successfully
                    </p>
                    <p className="text-green-700 text-sm mt-1">
                      {bulkGenerationStatus.summary.generated_questions} /{" "}
                      {bulkGenerationStatus.summary.target_questions} questions
                      generated ({bulkGenerationStatus.summary.success_rate}{" "}
                      success rate)
                    </p>
                    <p className="text-green-600 text-sm">
                      Batch ID: {bulkGenerationStatus.master_batch_id}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start">
                  <AlertTriangle className="w-5 h-5 text-red-500 mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-800">
                      Generation Failed
                    </p>
                    <p className="text-red-700 text-sm mt-1">
                      {bulkGenerationStatus.error}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Progress Overview */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProgressCard
            title="MBE Questions"
            current={dashboardData.progress.mbe.current}
            target={dashboardData.progress.mbe.target}
            percentage={dashboardData.progress.mbe.percentage}
            color="blue"
          />
          <ProgressCard
            title="Essay Questions"
            current={dashboardData.progress.essay.current}
            target={dashboardData.progress.essay.target}
            percentage={dashboardData.progress.essay.percentage}
            color="green"
          />
          <ProgressCard
            title="Performance Tests"
            current={dashboardData.progress.performance_test.current}
            target={dashboardData.progress.performance_test.target}
            percentage={dashboardData.progress.performance_test.percentage}
            color="purple"
          />
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: "overview", label: "Overview", icon: BarChart3 },
                {
                  id: "subjects",
                  label: "Subject Distribution",
                  icon: FileText,
                },
                { id: "quality", label: "Quality Control", icon: CheckCircle },
                {
                  id: "batches",
                  label: "Generation Batches",
                  icon: TrendingUp,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow">
          {activeTab === "overview" && <OverviewTab data={dashboardData} />}
          {activeTab === "subjects" && (
            <SubjectDistributionTab data={dashboardData} />
          )}
          {activeTab === "quality" && (
            <QualityControlTab data={dashboardData} />
          )}
          {activeTab === "batches" && (
            <GenerationBatchesTab data={dashboardData} />
          )}
        </div>

        {/* Recommendations */}
        {dashboardData.recommendations.length > 0 && (
          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-800 mb-4">
              Recommendations
            </h3>
            <div className="space-y-3">
              {dashboardData.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 mr-3 ${
                      rec.priority === "high"
                        ? "bg-red-500"
                        : rec.priority === "medium"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                    }`}
                  />
                  <div>
                    <p className="font-medium text-yellow-800">{rec.message}</p>
                    <p className="text-yellow-700 text-sm">{rec.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Progress Card Component
function ProgressCard({ title, current, target, percentage, color }) {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-100",
    green: "text-green-600 bg-green-100",
    purple: "text-purple-600 bg-purple-100",
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900">{title}</h3>
        <div
          className={`px-2 py-1 rounded-full text-xs font-medium ${colorClasses[color]}`}
        >
          {percentage}%
        </div>
      </div>
      <div className="mb-2">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>
            {current} / {target}
          </span>
          <span>{target - current} remaining</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full bg-${color}-500`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// Tab Content Components
function OverviewTab({ data }) {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900">
            {data.overview.total_questions}
          </div>
          <div className="text-gray-600">Total Questions</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">
            {data.overview.recent_additions}
          </div>
          <div className="text-gray-600">Recent Additions</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">
            {data.overview.average_quality}
          </div>
          <div className="text-gray-600">Avg Quality Score</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600">
            {data.overview.high_quality_percentage}%
          </div>
          <div className="text-gray-600">High Quality</div>
        </div>
      </div>

      {data.recent_activity.generation_trends.length > 0 && (
        <div>
          <h4 className="font-medium text-gray-900 mb-4">
            Recent Generation Activity
          </h4>
          <div className="space-y-2">
            {data.recent_activity.generation_trends.map((trend, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 bg-gray-50 rounded"
              >
                <span className="text-sm text-gray-600">
                  {trend.generation_date}
                </span>
                <span className="font-medium">
                  {trend.questions_generated} questions
                </span>
                <span className="text-sm text-gray-500">
                  Avg Quality: {trend.avg_quality}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SubjectDistributionTab({ data }) {
  return (
    <div className="p-6">
      <h4 className="font-medium text-gray-900 mb-4">Questions by Subject</h4>
      <div className="space-y-4">
        {data.distribution.by_subject.map((subject, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <h5 className="font-medium text-gray-900">{subject.subject}</h5>
              <span className="text-sm text-gray-500">
                Quality: {subject.avg_quality}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Total:</span>
                <span className="font-medium ml-2">
                  {subject.question_count}
                </span>
              </div>
              <div>
                <span className="text-gray-600">MBE:</span>
                <span className="font-medium ml-2">{subject.mbe_count}</span>
              </div>
              <div>
                <span className="text-gray-600">Essay:</span>
                <span className="font-medium ml-2">{subject.essay_count}</span>
              </div>
              <div>
                <span className="text-gray-600">PT:</span>
                <span className="font-medium ml-2">
                  {subject.performance_test_count}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QualityControlTab({ data }) {
  return (
    <div className="p-6">
      {data.quality_control.review_stats && (
        <div className="mb-8">
          <h4 className="font-medium text-gray-900 mb-4">
            Quality Review Statistics
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">
                {data.quality_control.review_stats.total_reviews}
              </div>
              <div className="text-gray-600">Total Reviews</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {data.quality_control.review_stats.approved_count}
              </div>
              <div className="text-gray-600">Approved</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {data.quality_control.review_stats.rejected_count}
              </div>
              <div className="text-gray-600">Rejected</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {data.quality_control.review_stats.approval_rate}%
              </div>
              <div className="text-gray-600">Approval Rate</div>
            </div>
          </div>
        </div>
      )}

      <div>
        <h4 className="font-medium text-gray-900 mb-4">
          Top Performing Subtopics
        </h4>
        <div className="space-y-2">
          {data.quality_control.top_subtopics
            .slice(0, 10)
            .map((subtopic, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 bg-gray-50 rounded"
              >
                <span className="font-medium">
                  {subtopic.subject} - {subtopic.subtopic}
                </span>
                <div className="text-right">
                  <div className="text-sm text-gray-600">
                    {subtopic.question_count} questions
                  </div>
                  <div className="text-sm font-medium">
                    Quality: {subtopic.avg_quality}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function GenerationBatchesTab({ data }) {
  return (
    <div className="p-6">
      <h4 className="font-medium text-gray-900 mb-4">
        Recent Generation Batches
      </h4>
      <div className="space-y-4">
        {data.recent_activity.generation_batches.map((batch, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h5 className="font-medium text-gray-900">
                  {batch.batch_name}
                </h5>
                <p className="text-sm text-gray-600">
                  {batch.subject} - {batch.question_type} | By:{" "}
                  {batch.created_by}
                </p>
              </div>
              <div
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  batch.status === "completed"
                    ? "bg-green-100 text-green-800"
                    : batch.status === "processing"
                      ? "bg-yellow-100 text-yellow-800"
                      : batch.status === "failed"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                }`}
              >
                {batch.status}
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">
                {batch.generated_count} / {batch.target_count} questions (
                {batch.success_rate}% success)
              </span>
              <span className="text-gray-500">
                {new Date(batch.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
