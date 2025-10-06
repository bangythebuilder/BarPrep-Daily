import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { Search, Clock, TrendingUp, BookOpen } from "lucide-react-native";

export default function SmartSearchSuggestions({
  suggestions,
  showSuggestions,
  onSuggestionSelect,
}) {
  if (!showSuggestions || suggestions.length === 0) {
    return null;
  }

  const getIconForType = (type) => {
    switch (type) {
      case "rule":
        return BookOpen;
      case "recent":
        return Clock;
      case "popular":
        return TrendingUp;
      default:
        return Search;
    }
  };

  const getColorForType = (type) => {
    switch (type) {
      case "rule":
        return "#4F46E5";
      case "recent":
        return "#64748B";
      case "popular":
        return "#F59E0B";
      default:
        return "#64748B";
    }
  };

  const renderSuggestion = ({ item, index }) => {
    const Icon = getIconForType(item.type);
    const iconColor = getColorForType(item.type);

    return (
      <TouchableOpacity
        onPress={() => onSuggestionSelect(item)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderBottomWidth: index < suggestions.length - 1 ? 1 : 0,
          borderBottomColor: "#F1F5F9",
        }}
      >
        <View
          style={{
            backgroundColor: item.type === "rule" ? "#EEF2FF" : "#F8FAFC",
            padding: 8,
            borderRadius: 8,
            marginRight: 12,
          }}
        >
          <Icon color={iconColor} size={14} />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "500",
              color: "#1E293B",
              marginBottom: 2,
            }}
          >
            {item.text}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: "#64748B",
            }}
          >
            {item.subtitle}
          </Text>
        </View>

        {item.type === "rule" && (
          <View
            style={{
              backgroundColor: "#EEF2FF",
              paddingHorizontal: 6,
              paddingVertical: 2,
              borderRadius: 4,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontWeight: "600",
                color: "#4F46E5",
              }}
            >
              {item.subtitle}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        maxHeight: 300,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
      }}
    >
      <FlatList
        data={suggestions}
        keyExtractor={(item, index) => `${item.type}-${index}`}
        renderItem={renderSuggestion}
        showsVerticalScrollIndicator={false}
        style={{
          borderRadius: 12,
        }}
      />
    </View>
  );
}
