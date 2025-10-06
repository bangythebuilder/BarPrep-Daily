import React, { useEffect } from "react";
import { View, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useResearch } from "@/utils/research/useResearch";
// Simplified trial management - will be implemented later
import ResearchHeader from "@/components/research/ResearchHeader";
import SearchBar from "@/components/research/SearchBar";
import SearchTabs from "@/components/research/SearchTabs";
import TopicFilters from "@/components/research/TopicFilters";
import ResearchContent from "@/components/research/ResearchContent";
import SmartSearchSuggestions from "@/components/research/SmartSearchSuggestions";

export default function ResearchScreen() {
  const insets = useSafeAreaInsets();
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    caseResults,
    books,
    loading,
    activeTab,
    setActiveTab,
    selectedTracks,
    toggleTrackFilter,
    getLexLevel,
    getLexMood,
    handleSearch,
    searchByTopic,
    searchInputRef,
    handleSearchInputFocus,
    handleSearchInputBlur,
    suggestions,
    showSuggestions,
    handleSuggestionSelect,
  } = useResearch();

  // Trial manager for premium access check
  // TODO: Implement proper premium access checking
  const checkPremiumAccess = async (feature) => {
    // For now, allow access to all features
    return true;
  };

  // Enhanced search function with premium check
  const handleSearchWithPremiumCheck = async () => {
    const hasAccess = await checkPremiumAccess("research");
    if (hasAccess) {
      handleSearch();
    }
    // If no access, checkPremiumAccess will show trial page
  };

  // Enhanced topic search with premium check
  const searchByTopicWithPremiumCheck = async (topic) => {
    const hasAccess = await checkPremiumAccess("research");
    if (hasAccess) {
      searchByTopic(topic);
    }
    // If no access, checkPremiumAccess will show trial page
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <ResearchHeader getLexLevel={getLexLevel} getLexMood={getLexMood} />

        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.04,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            handleSearch={handleSearchWithPremiumCheck} // Use premium check version
            loading={loading}
            searchInputRef={searchInputRef}
            handleSearchInputFocus={handleSearchInputFocus}
            handleSearchInputBlur={handleSearchInputBlur}
          />
          <SearchTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </View>

        {activeTab === "rules" && (
          <TopicFilters
            selectedTracks={selectedTracks}
            toggleTrackFilter={toggleTrackFilter}
          />
        )}

        <ResearchContent
          searchQuery={searchQuery}
          activeTab={activeTab}
          searchResults={searchResults}
          caseResults={caseResults}
          books={books}
          loading={loading}
          searchByTopic={searchByTopicWithPremiumCheck} // Use premium check version
        />
      </ScrollView>

      {/* Position suggestions at top level to avoid clipping */}
      <View
        style={{
          position: "absolute",
          top: insets.top + 20 + 80 + 16 + 16, // Account for header, padding, and search bar position
          left: 20,
          right: 80, // Leave space for search button
          zIndex: 10000,
        }}
      >
        <SmartSearchSuggestions
          suggestions={suggestions}
          showSuggestions={showSuggestions}
          onSuggestionSelect={handleSuggestionSelect}
        />
      </View>
    </View>
  );
}
