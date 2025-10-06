import React from "react";
import { View, Text } from "react-native";
import {
  BookOpen,
  Smartphone,
  Target,
  TrendingUp,
  Briefcase,
} from "lucide-react-native";

export default function WelcomeStep() {
  return (
    <View style={{ alignItems: "center", paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 28,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        Welcome to BarPrep Daily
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
        Master one legal rule every day with targeted practice questions
        designed for law students and bar exam success.
      </Text>

      <View style={{ width: "100%" }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Smartphone color="#3B82F6" size={24} />
          <Text style={{ fontSize: 16, color: "#374151", marginLeft: 12 }}>
            Daily rules delivered to your phone
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Target color="#3B82F6" size={24} />
          <Text style={{ fontSize: 16, color: "#374151", marginLeft: 12 }}>
            MBE-style practice questions
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <TrendingUp color="#3B82F6" size={24} />
          <Text style={{ fontSize: 16, color: "#374151", marginLeft: 12 }}>
            Track your progress and build streaks
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Briefcase color="#3B82F6" size={24} />
          <Text style={{ fontSize: 16, color: "#374151", marginLeft: 12 }}>
            Content tailored to your career goals
          </Text>
        </View>
      </View>
    </View>
  );
}
