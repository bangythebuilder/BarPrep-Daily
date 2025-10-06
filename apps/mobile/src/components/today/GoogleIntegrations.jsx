import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Search, Globe } from "lucide-react-native";

const IntegrationControls = ({
  loadingSearch,
  searchLegalContent,
  loadingTranslation,
  translateRuleToSpanish,
}) => (
  <View
    style={{
      flexDirection: "row",
      gap: 12,
      marginBottom: 20,
    }}
  >
    <TouchableOpacity
      onPress={searchLegalContent}
      disabled={loadingSearch}
      style={{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#8B5CF6",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        opacity: loadingSearch ? 0.6 : 1,
      }}
    >
      <Search color="#FFFFFF" size={18} />
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 14,
          fontWeight: "600",
          marginLeft: 8,
        }}
      >
        {loadingSearch ? "Searching..." : "Find Cases"}
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      onPress={translateRuleToSpanish}
      disabled={loadingTranslation}
      style={{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F59E0B",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        opacity: loadingTranslation ? 0.6 : 1,
      }}
    >
      <Globe color="#FFFFFF" size={18} />
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 14,
          fontWeight: "600",
          marginLeft: 8,
        }}
      >
        {loadingTranslation ? "Translating..." : "Translate"}
      </Text>
    </TouchableOpacity>
  </View>
);

const TranslationCard = ({ translatedText }) => (
  <View
    style={{
      backgroundColor: "#FFFFFF",
      borderRadius: 24,
      padding: 20,
      marginBottom: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 6,
    }}
  >
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <View
        style={{
          backgroundColor: "#FEF3C7",
          padding: 8,
          borderRadius: 12,
          marginRight: 12,
        }}
      >
        <Globe color="#F59E0B" size={18} />
      </View>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1E293B",
        }}
      >
        Spanish Translation
      </Text>
    </View>
    <View
      style={{
        backgroundColor: "#F8FAFC",
        padding: 16,
        borderRadius: 12,
      }}
    >
      <Text
        style={{
          fontSize: 14,
          color: "#475569",
          lineHeight: 20,
        }}
      >
        {translatedText}
      </Text>
    </View>
  </View>
);

const SearchResultsCard = ({ searchResults }) => (
  <View
    style={{
      backgroundColor: "#FFFFFF",
      borderRadius: 24,
      padding: 20,
      marginBottom: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 6,
    }}
  >
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <View
        style={{
          backgroundColor: "#EDE9FE",
          padding: 8,
          borderRadius: 12,
          marginRight: 12,
        }}
      >
        <Search color="#8B5CF6" size={18} />
      </View>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1E293B",
        }}
      >
        Related Legal Cases
      </Text>
    </View>

    {searchResults.map((result, index) => (
      <View
        key={index}
        style={{
          padding: 12,
          backgroundColor: "#F8FAFC",
          borderRadius: 12,
          marginBottom: 8,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#1E293B",
            marginBottom: 4,
          }}
          numberOfLines={1}
        >
          {result.title}
        </Text>
        <Text
          style={{
            fontSize: 12,
            color: "#64748B",
            marginBottom: 4,
          }}
          numberOfLines={2}
        >
          {result.snippet}
        </Text>
        <Text
          style={{
            fontSize: 11,
            color: "#94A3B8",
          }}
        >
          {result.displayLink}
        </Text>
      </View>
    ))}
  </View>
);

export default function GoogleIntegrations({
  isRevealed,
  loadingSearch,
  searchLegalContent,
  loadingTranslation,
  translateRuleToSpanish,
  translatedText,
  searchResults,
}) {
  if (!isRevealed) {
    return null;
  }

  return (
    <>
      <IntegrationControls
        loadingSearch={loadingSearch}
        searchLegalContent={searchLegalContent}
        loadingTranslation={loadingTranslation}
        translateRuleToSpanish={translateRuleToSpanish}
      />
      {translatedText && <TranslationCard translatedText={translatedText} />}
      {searchResults.length > 0 && (
        <SearchResultsCard searchResults={searchResults} />
      )}
    </>
  );
}
