import React from "react";
import { View, Text } from "react-native";
import { Search } from "lucide-react-native";

export default function NoResults() {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 32,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <Search color="#94A3B8" size={32} style={{ marginBottom: 16 }} />
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1E293B",
          marginBottom: 8,
        }}
      >
        No results found
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#64748B",
          textAlign: "center",
        }}
      >
        Try adjusting your search terms or browse by topic
      </Text>
    </View>
  );
}
