import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { BookOpen } from "lucide-react-native";

export default function RuleResults({ searchResults }) {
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
        <BookOpen color="#4F46E5" size={18} style={{ marginRight: 8 }} />
        <Text style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}>
          Rule Results ({searchResults.length})
        </Text>
      </View>
      {searchResults.map((rule) => (
        <TouchableOpacity
          key={rule.id}
          style={{
            padding: 16,
            backgroundColor: "#F8FAFC",
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <View
              style={{
                backgroundColor: "#EEF2FF",
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 8,
                marginRight: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "600",
                  color: "#4F46E5",
                }}
              >
                {rule.track}
              </Text>
            </View>
            {rule.difficulty_level && (
              <View
                style={{
                  backgroundColor:
                    rule.difficulty_level === "hard"
                      ? "#FEE2E2"
                      : rule.difficulty_level === "medium"
                        ? "#FEF3C7"
                        : "#DCFCE7",
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "600",
                    color:
                      rule.difficulty_level === "hard"
                        ? "#DC2626"
                        : rule.difficulty_level === "medium"
                          ? "#D97706"
                          : "#16A34A",
                  }}
                >
                  {rule.difficulty_level}
                </Text>
              </View>
            )}
          </View>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 6,
            }}
          >
            {rule.title}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: "#64748B",
              lineHeight: 16,
              numberOfLines: 3,
            }}
          >
            {rule.rule_text}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
