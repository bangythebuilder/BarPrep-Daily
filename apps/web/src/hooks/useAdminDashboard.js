"use client";

import { useState, useEffect } from "react";

export function useAdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  // Quick Setup State
  const [quickSetupLoading, setQuickSetupLoading] = useState(false);
  const [quickSetupResult, setQuickSetupResult] = useState(null);
  const [quickSetupStep, setQuickSetupStep] = useState(0);

  // AI Generation State
  const [aiForm, setAiForm] = useState({
    track: "",
    count: 5,
    difficulty: "medium",
    topics: [],
    customPrompt: "",
  });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  // Import State
  const [importForm, setImportForm] = useState({
    format: "json",
    data: "",
    source: "",
    validate: true,
  });
  const [importLoading, setImportLoading] = useState(false);
  const [importResult, setImportResult] = useState(null);

  // Manual Add State
  const [manualForm, setManualForm] = useState({
    track: "",
    count: 10,
  });
  const [manualLoading, setManualLoading] = useState(false);
  const [manualResult, setManualResult] = useState(null);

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

  // Load dashboard stats
  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/stats");

      // Check for authentication error
      if (handleAuthError(response)) {
        return;
      }

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      } else {
        console.error(
          "Failed to load stats:",
          response.status,
          response.statusText,
        );
        setStats({}); // Set empty stats on error
      }
    } catch (error) {
      console.error("Error loading stats:", error);
      setStats({}); // Set empty stats on error
    } finally {
      setLoading(false);
    }
  };

  // Quick Setup Handler
  const handleQuickSetup = async () => {
    setQuickSetupLoading(true);
    setQuickSetupResult(null);
    setQuickSetupStep(0);

    try {
      setQuickSetupStep(1);
      const sampleResponse = await fetch("/api/admin/sample-rules-1000");

      if (handleAuthError(sampleResponse)) {
        return;
      }

      if (!sampleResponse.ok) {
        throw new Error("Failed to get sample rules");
      }

      const sampleData = await sampleResponse.json();

      for (let i = 2; i <= 7; i++) {
        setQuickSetupStep(i);
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      setQuickSetupStep(8);
      const importResponse = await fetch("/api/admin/import-rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          format: "json",
          data: sampleData.data,
          source: "Quick Setup - Comprehensive Bar Prep Rules",
          validate: true,
        }),
      });

      if (handleAuthError(importResponse)) {
        return;
      }

      const importResultData = await importResponse.json();

      if (importResultData.success) {
        setQuickSetupResult({
          success: true,
          message: `Quick Setup Complete! Added ${importResultData.data?.imported_count || 0} rules to your database.`,
          details: {
            imported: importResultData.data?.imported_count || 0,
            skipped: importResultData.data?.skipped_count || 0,
          },
        });
        loadStats();
      } else {
        throw new Error(importResultData.error || "Import failed");
      }
    } catch (error) {
      setQuickSetupResult({
        success: false,
        error: `Quick Setup failed: ${error.message}`,
        details: { step: quickSetupStep },
      });
    } finally {
      setQuickSetupLoading(false);
      setQuickSetupStep(0);
    }
  };

  // AI Generation Handler
  const handleAiGeneration = async () => {
    setAiLoading(true);
    setAiResult(null);

    try {
      const response = await fetch("/api/admin/generate-ai-rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aiForm),
      });

      if (handleAuthError(response)) {
        return;
      }

      const data = await response.json();
      setAiResult(data);

      if (data.success) {
        loadStats();
      }
    } catch (error) {
      setAiResult({ success: false, error: error.message });
    } finally {
      setAiLoading(false);
    }
  };

  // Import Handler
  const handleImport = async () => {
    setImportLoading(true);
    setImportResult(null);

    try {
      const response = await fetch("/api/admin/import-rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(importForm),
      });

      if (handleAuthError(response)) {
        return;
      }

      const data = await response.json();
      setImportResult(data);

      if (data.success) {
        loadStats();
        setImportForm({ ...importForm, data: "" });
      }
    } catch (error) {
      setImportResult({ success: false, error: error.message });
    } finally {
      setImportLoading(false);
    }
  };

  // Manual Addition Handler
  const handleManualAddition = async () => {
    setManualLoading(true);
    setManualResult(null);

    try {
      const response = await fetch("/api/admin/generate-rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(manualForm),
      });

      if (handleAuthError(response)) {
        return;
      }

      const data = await response.json();
      setManualResult(data);

      if (data.success) {
        loadStats();
      }
    } catch (error) {
      setManualResult({ success: false, error: error.message });
    } finally {
      setManualLoading(false);
    }
  };

  const tracks = [
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Constitutional Law",
    "Property",
    "Civil Procedure",
    "Professional Responsibility",
    "Family Law",
    "Corporations",
    "Wills and Trusts",
    "Tax Law",
  ];

  return {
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
  };
}
