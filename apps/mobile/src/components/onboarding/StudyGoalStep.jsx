import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { CheckSquare } from "lucide-react-native";
import { studyGoals } from "../../utils/onboarding/constants";

export default function StudyGoalStep({ studyGoal, setStudyGoal }) {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 18,
          color: "#6B7280",
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        Your goal helps us recommend study intensity and focus areas.
      </Text>

      {studyGoals.map((goal) => (
        <TouchableOpacity
          key={goal.id}
          onPress={() => setStudyGoal(goal.id)}
          style={{
            backgroundColor: studyGoal === goal.id ? "#EEF2FF" : "#FFFFFF",
            borderWidth: 2,
            borderColor: studyGoal === goal.id ? "#3B82F6" : "#E5E7EB",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: studyGoal === goal.id ? "#3B82F6" : "#1F2937",
                marginBottom: 4,
              }}
            >
              {goal.title}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: studyGoal === goal.id ? "#6366F1" : "#6B7280",
                lineHeight: 20,
              }}
            >
              {goal.description}
            </Text>
          </View>

          {studyGoal === goal.id && <CheckSquare color="#3B82F6" size={24} />}
        </TouchableOpacity>
      ))}
    </View>
  );
}
