"use client";

import React, { useEffect } from "react";
import useUser from "@/utils/useUser";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import DashboardHeader from "@/components/admin/DashboardHeader";
import QuickSetupBanner from "@/components/admin/QuickSetupBanner";
import StatsOverview from "@/components/admin/StatsOverview";
import DashboardTabs from "@/components/admin/DashboardTabs";
import OverviewTab from "@/components/admin/tabs/OverviewTab";
import QuickSetupTab from "@/components/admin/tabs/QuickSetupTab";
import ManualTab from "@/components/admin/tabs/ManualTab";
import AiTab from "@/components/admin/tabs/AiTab";
import ImportTab from "@/components/admin/tabs/ImportTab";
import { BookOpen, FileText, BarChart3, Settings } from "lucide-react";

export default function AdminDashboard() {
  const { data: user, loading: userLoading } = useUser();

  const {
    stats,
    loading,
    activeTab,
    setActiveTab,
    quickSetupLoading,
    quickSetupResult,
    quickSetupStep,
    handleQuickSetup,
    aiForm,
    setAiForm,
    aiLoading,
    aiResult,
    handleAiGeneration,
    importForm,
    setImportForm,
    importLoading,
    importResult,
    handleImport,
    manualForm,
    setManualForm,
    manualLoading,
    manualResult,
    handleManualAddition,
    loadStats,
    tracks,
  } = useAdminDashboard();

  // Check authentication and redirect if needed
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin";
    }
  }, [user, userLoading]);

  // Show loading while checking authentication
  if (userLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // If not authenticated, show message while redirecting
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Please sign in to access the admin dashboard
          </p>
          <a
            href="/account/signin?callbackUrl=/admin"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab stats={stats} />;
      case "quick-setup":
        return (
          <QuickSetupTab
            loading={quickSetupLoading}
            step={quickSetupStep}
            result={quickSetupResult}
            onStart={handleQuickSetup}
          />
        );
      case "manual":
        return (
          <ManualTab
            form={manualForm}
            setForm={setManualForm}
            loading={manualLoading}
            result={manualResult}
            onSubmit={handleManualAddition}
            tracks={tracks}
          />
        );
      case "ai":
        return (
          <AiTab
            form={aiForm}
            setForm={setAiForm}
            loading={aiLoading}
            result={aiResult}
            onSubmit={handleAiGeneration}
            tracks={tracks}
          />
        );
      case "import":
        return (
          <ImportTab
            form={importForm}
            setForm={setImportForm}
            loading={importLoading}
            result={importResult}
            onSubmit={handleImport}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader onRefresh={loadStats} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Navigation */}
        <div className="mb-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">
            Admin Sections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/admin"
              className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <BookOpen className="w-6 h-6 text-blue-600 mr-3" />
              <div>
                <h3 className="font-medium text-blue-900">Daily Rules</h3>
                <p className="text-sm text-blue-700">
                  Manage daily study rules
                </p>
              </div>
            </a>
            <a
              href="/admin/bar-questions"
              className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <FileText className="w-6 h-6 text-green-600 mr-3" />
              <div>
                <h3 className="font-medium text-green-900">Bar Questions</h3>
                <p className="text-sm text-green-700">
                  Generate MBE, Essays & PTs
                </p>
              </div>
            </a>
            <a
              href="/admin"
              className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <BarChart3 className="w-6 h-6 text-purple-600 mr-3" />
              <div>
                <h3 className="font-medium text-purple-900">Analytics</h3>
                <p className="text-sm text-purple-700">
                  User progress & metrics
                </p>
              </div>
            </a>
            <a
              href="/admin"
              className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Settings className="w-6 h-6 text-gray-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Settings</h3>
                <p className="text-sm text-gray-700">System configuration</p>
              </div>
            </a>
          </div>
        </div>

        {stats.totalRules === 0 && activeTab !== "quick-setup" && (
          <QuickSetupBanner
            onQuickSetupClick={() => setActiveTab("quick-setup")}
          />
        )}
        <StatsOverview stats={stats} />
        <DashboardTabs activeTab={activeTab} onTabClick={setActiveTab} />
        <div>{renderTabContent()}</div>
      </main>
    </div>
  );
}
