import { useState, useEffect, useRef } from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const tracks = [
  "Evidence",
  "Contracts",
  "Torts",
  "Criminal Law",
  "Property",
  "Constitutional Law",
  "Civil Procedure",
  "Federal Courts",
];

export const popularSearches = [
  "hearsay exceptions",
  "contract formation",
  "negligence elements",
  "constitutional due process",
  "property easements",
  "criminal intent",
  "evidence admissibility",
  "tort liability",
];

export function useResearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [caseResults, setCaseResults] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("rules");
  const [selectedTracks, setSelectedTracks] = useState([]);
  const [streak, setStreak] = useState(0);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const searchInputRef = useRef(null);
  const suggestionsTimeoutRef = useRef(null);

  useEffect(() => {
    loadUserTracks();
    loadUserStreak();
    loadRecentSearches();
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      if (suggestionsTimeoutRef.current) {
        clearTimeout(suggestionsTimeoutRef.current);
      }
      suggestionsTimeoutRef.current = setTimeout(() => {
        fetchSuggestions(searchQuery);
      }, 300);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
    return () => {
      if (suggestionsTimeoutRef.current) {
        clearTimeout(suggestionsTimeoutRef.current);
      }
    };
  }, [searchQuery, activeTab]);

  const loadRecentSearches = async () => {
    try {
      const searches = await AsyncStorage.getItem("recent_searches");
      if (searches) {
        setRecentSearches(JSON.parse(searches));
      }
    } catch (error) {
      console.error("Error loading recent searches:", error);
    }
  };

  const saveRecentSearch = async (query) => {
    try {
      const updatedSearches = [
        query,
        ...recentSearches.filter((s) => s !== query),
      ].slice(0, 10);
      setRecentSearches(updatedSearches);
      await AsyncStorage.setItem(
        "recent_searches",
        JSON.stringify(updatedSearches),
      );
    } catch (error) {
      console.error("Error saving recent search:", error);
    }
  };

  const fetchSuggestions = async (query) => {
    try {
      const trackFilter =
        selectedTracks.length > 0 ? `&tracks=${selectedTracks.join(",")}` : "";
      if (activeTab === "rules") {
        const response = await fetch(
          `/api/rules?search=${encodeURIComponent(query)}${trackFilter}&limit=5&suggestions=true`,
        );
        if (response.ok) {
          const { data } = await response.json();
          const ruleSuggestions = data.map((rule) => ({
            type: "rule",
            text: rule.title,
            subtitle: rule.track,
            icon: "book",
          }));
          const matchingPopular = popularSearches
            .filter((search) =>
              search.toLowerCase().includes(query.toLowerCase()),
            )
            .slice(0, 3)
            .map((search) => ({
              type: "popular",
              text: search,
              subtitle: "Popular search",
              icon: "trending",
            }));
          const matchingRecent = recentSearches
            .filter((search) =>
              search.toLowerCase().includes(query.toLowerCase()),
            )
            .slice(0, 2)
            .map((search) => ({
              type: "recent",
              text: search,
              subtitle: "Recent search",
              icon: "clock",
            }));
          const combinedSuggestions = [
            ...ruleSuggestions,
            ...matchingPopular,
            ...matchingRecent,
          ].slice(0, 8);
          setSuggestions(combinedSuggestions);
          setShowSuggestions(true);
        }
      } else {
        const matchingPopular = popularSearches
          .filter((search) =>
            search.toLowerCase().includes(query.toLowerCase()),
          )
          .slice(0, 4)
          .map((search) => ({
            type: "popular",
            text: search,
            subtitle: "Popular search",
            icon: "trending",
          }));
        const matchingRecent = recentSearches
          .filter((search) =>
            search.toLowerCase().includes(query.toLowerCase()),
          )
          .slice(0, 4)
          .map((search) => ({
            type: "recent",
            text: search,
            subtitle: "Recent search",
            icon: "clock",
          }));
        setSuggestions([...matchingPopular, ...matchingRecent].slice(0, 8));
        setShowSuggestions(true);
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  const handleSuggestionSelect = (suggestion) => {
    setSearchQuery(suggestion.text);
    setShowSuggestions(false);
    saveRecentSearch(suggestion.text);
    searchInputRef.current?.blur();
    performSearch(suggestion.text);
  };

  const performSearch = async (query = searchQuery) => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      if (activeTab === "rules") {
        await searchRules(query);
      } else if (activeTab === "cases") {
        await searchCases(query);
      } else if (activeTab === "books") {
        await searchBooks(query);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearchInputFocus = () => {
    if (searchQuery.trim().length > 1) {
      setShowSuggestions(true);
    } else if (recentSearches.length > 0 || popularSearches.length > 0) {
      const defaultSuggestions = [
        ...recentSearches.slice(0, 4).map((search) => ({
          type: "recent",
          text: search,
          subtitle: "Recent search",
          icon: "clock",
        })),
        ...popularSearches.slice(0, 4).map((search) => ({
          type: "popular",
          text: search,
          subtitle: "Popular search",
          icon: "trending",
        })),
      ];
      setSuggestions(defaultSuggestions);
      setShowSuggestions(true);
    }
  };

  const handleSearchInputBlur = () => {
    setTimeout(() => {
      setShowSuggestions(false);
    }, 150);
  };

  const loadUserTracks = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");
      if (userId) {
        const response = await fetch(`/api/user/settings?userId=${userId}`);
        if (response.ok) {
          const { data } = await response.json();
          setSelectedTracks(data.selectedTracks || tracks.slice(0, 6));
        }
      }
    } catch (error) {
      console.error("Error loading user tracks:", error);
      setSelectedTracks(tracks.slice(0, 6));
    }
  };

  const loadUserStreak = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");
      if (userId) {
        const response = await fetch(`/api/user/settings?userId=${userId}`);
        if (response.ok) {
          const { data } = await response.json();
          setStreak(data.current_streak || 0);
        }
      }
    } catch (error) {
      console.error("Error loading user streak:", error);
    }
  };

  const getLexLevel = () => {
    if (streak >= 200) return "chief_justice";
    if (streak >= 100) return "judge";
    if (streak >= 50) return "partner";
    if (streak >= 20) return "associate";
    return "student";
  };

  const getLexMood = () => {
    if (streak >= 7) return "excited";
    if (streak === 0) return "sad";
    return "happy";
  };

  const searchRules = async (query) => {
    try {
      const trackFilter =
        selectedTracks.length > 0 ? `&tracks=${selectedTracks.join(",")}` : "";
      const response = await fetch(
        `/api/rules?search=${encodeURIComponent(query)}${trackFilter}&limit=20`,
      );
      if (response.ok) {
        const { data } = await response.json();
        setSearchResults(data);
      }
    } catch (error) {
      console.error("Error searching rules:", error);
      Alert.alert("Error", "Failed to search rules");
    }
  };

  const searchCases = async (query) => {
    try {
      const searchQuery = `"${query}" law case precedent court ruling`;
      const response = await fetch(
        `/integrations/google-search/search?q=${encodeURIComponent(searchQuery)}`,
      );
      if (response.ok) {
        const data = await response.json();
        setCaseResults(data.items?.slice(0, 10) || []);
      }
    } catch (error) {
      console.error("Error searching cases:", error);
      Alert.alert("Error", "Failed to search legal cases");
    }
  };

  const searchBooks = async (query) => {
    try {
      const response = await fetch(
        `/integrations/book-search/?q=${encodeURIComponent(query + " law bar exam")}&limit=10&fields=*`,
      );
      if (response.ok) {
        const data = await response.json();
        setBooks(data.docs || []);
      }
    } catch (error) {
      console.error("Error searching books:", error);
      Alert.alert("Error", "Failed to search books");
    }
  };

  const handleSearch = async () => {
    await performSearch();
  };

  const toggleTrackFilter = (track) => {
    if (selectedTracks.includes(track)) {
      setSelectedTracks(selectedTracks.filter((t) => t !== track));
    } else {
      setSelectedTracks([...selectedTracks, track]);
    }
  };

  const searchByTopic = (track) => {
    setSearchQuery(track);
    setActiveTab("rules");
    setLoading(true);
    searchRules(track).finally(() => setLoading(false));
  };

  return {
    searchQuery,
    setSearchQuery,
    searchResults,
    caseResults,
    books,
    loading,
    activeTab,
    setActiveTab,
    selectedTracks,
    suggestions,
    showSuggestions,
    toggleTrackFilter,
    getLexLevel,
    getLexMood,
    handleSearch,
    handleSuggestionSelect,
    searchByTopic,
    searchInputRef,
    handleSearchInputFocus,
    handleSearchInputBlur,
  };
}
