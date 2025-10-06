import React from "react";
import { View, Text } from "react-native";
import { BookOpen } from "lucide-react-native";

export default function NoRuleScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FAFBFC",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
      }}
    >
      <View
        style={{
          backgroundColor: "#FFFFFF",
          padding: 32,
          borderRadius: 24,
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 6,
          maxWidth: 300,
        }}
      >
        <BookOpen color="#94A3B8" size={48} style={{ marginBottom: 16 }} />
        <Text
          style={{
            fontSize: 20,
            fontWeight: "600",
            color: "#1E293B",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          No Rule Available
        </Text>
        <Text
          style={{
            fontSize: 15,
            color: "#64748B",
            textAlign: "center",
            lineHeight: 22,
          }}
        >
          Please check your settings and try again.
        </Text>
      </View>
    </View>
  );
}
