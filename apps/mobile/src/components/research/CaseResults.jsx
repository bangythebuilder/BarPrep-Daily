import React from "react";
import { View, Text } from "react-native";
import { Gavel, Globe } from "lucide-react-native";

export default function CaseResults({ caseResults }) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Gavel color="#DC2626" size={18} style={{ marginRight: 8 }} />
        <Text style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}>
          Legal Cases ({caseResults.length})
        </Text>
      </View>
      {caseResults.map((result, index) => (
        <View
          key={index}
          style={{
            padding: 16,
            backgroundColor: "#F8FAFC",
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 6,
            }}
          >
            {result.title}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: "#64748B",
              lineHeight: 16,
              marginBottom: 8,
            }}
          >
            {result.snippet}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Globe color="#94A3B8" size={12} style={{ marginRight: 4 }} />
            <Text style={{ fontSize: 11, color: "#94A3B8" }}>
              {result.displayLink}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
