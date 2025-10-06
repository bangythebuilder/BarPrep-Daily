import { useState } from "react";
import { Alert } from "react-native";

export const useGoogleIntegrations = (todayRule) => {
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [translatedText, setTranslatedText] = useState(null);
  const [loadingTranslation, setLoadingTranslation] = useState(false);

  const searchLegalContent = async () => {
    if (!todayRule) return;

    setLoadingSearch(true);
    setSearchResults([]);
    try {
      const searchQuery = `"${todayRule.title}" ${todayRule.track} law case precedent court ruling`;
      const response = await fetch(
        `/api/integrations/google-search?q=${encodeURIComponent(searchQuery)}`,
      );

      if (response.ok) {
        const data = await response.json();
        setSearchResults(data.items?.slice(0, 5) || []);
      } else {
        throw new Error("Failed to fetch search results");
      }
    } catch (error) {
      console.error("Error searching legal content:", error);
      Alert.alert("Error", "Failed to search for legal content");
    } finally {
      setLoadingSearch(false);
    }
  };

  const translateRuleToSpanish = async () => {
    if (!todayRule) return;

    setLoadingTranslation(true);
    setTranslatedText(null);
    try {
      const textToTranslate = `${todayRule.title}: ${todayRule.rule_text}`;
      const response = await fetch("/api/integrations/google-translate", {
        method: "POST",
        body: new URLSearchParams({
          q: textToTranslate,
          target: "es",
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setTranslatedText(data.data.translations[0].translatedText);
      } else {
        throw new Error("Failed to fetch translation");
      }
    } catch (error) {
      console.error("Error translating text:", error);
      Alert.alert("Error", "Failed to translate rule");
    } finally {
      setLoadingTranslation(false);
    }
  };

  return {
    searchResults,
    loadingSearch,
    translatedText,
    loadingTranslation,
    searchLegalContent,
    translateRuleToSpanish,
  };
};
