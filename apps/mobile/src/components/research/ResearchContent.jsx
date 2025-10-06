import React from "react";
import { View } from "react-native";
import RuleResults from "./RuleResults";
import CaseResults from "./CaseResults";
import BookResults from "./BookResults";
import NoResults from "./NoResults";
import BrowseTopics from "./BrowseTopics";
import QuickAccess from "./QuickAccess";

export default function ResearchContent({
  searchQuery,
  activeTab,
  searchResults,
  caseResults,
  books,
  loading,
  searchByTopic,
}) {
  const hasQuery = searchQuery.trim().length > 0;

  if (hasQuery) {
    if (activeTab === "rules" && searchResults.length > 0) {
      return <RuleResults searchResults={searchResults} />;
    }
    if (activeTab === "cases" && caseResults.length > 0) {
      return <CaseResults caseResults={caseResults} />;
    }
    if (activeTab === "books" && books.length > 0) {
      return <BookResults books={books} />;
    }
    if (
      !loading &&
      ((activeTab === "rules" && searchResults.length === 0) ||
        (activeTab === "cases" && caseResults.length === 0) ||
        (activeTab === "books" && books.length === 0))
    ) {
      return <NoResults />;
    }
    return null;
  }

  if (activeTab === "rules") {
    return <BrowseTopics searchByTopic={searchByTopic} />;
  }

  return <QuickAccess activeTab={activeTab} />;
}
