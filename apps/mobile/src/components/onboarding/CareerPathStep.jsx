import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { careerPaths } from "../../utils/onboarding/constants";

export default function CareerPathStep({ careerPath, setCareerPath }) {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        Career Goals
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#6B7280",
          textAlign: "center",
          lineHeight: 22,
          marginBottom: 32,
        }}
      >
        What's your dream legal career? We'll tailor your study content to help
        you get there.
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {careerPaths.map((path) => (
          <TouchableOpacity
            key={path.id}
            onPress={() => setCareerPath(path.id)}
            style={{
              backgroundColor: careerPath === path.id ? "#EEF2FF" : "#FFFFFF",
              borderWidth: 2,
              borderColor: careerPath === path.id ? "#3B82F6" : "#E5E7EB",
              borderRadius: 16,
              padding: 20,
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: careerPath === path.id ? "#3B82F6" : "#1F2937",
                marginBottom: 4,
              }}
            >
              {path.title}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: careerPath === path.id ? "#6366F1" : "#6B7280",
                lineHeight: 20,
              }}
            >
              {path.description}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
