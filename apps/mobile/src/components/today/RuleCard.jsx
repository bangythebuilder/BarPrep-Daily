import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Eye } from "lucide-react-native";
import QuestionCard from "@/components/today/QuestionCard";

export default function RuleCard({
  todayRule,
  isRevealed,
  handleReveal,
  selectedAnswer,
  showResult,
  handleAnswerSelect,
}) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 24,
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
          backgroundColor: "#EEF2FF",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
          alignSelf: "flex-start",
          marginBottom: 16,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: "600",
            color: "#4F46E5",
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {todayRule.track}
        </Text>
      </View>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          color: "#1E293B",
          marginBottom: 16,
          lineHeight: 28,
        }}
      >
        {todayRule.title}
      </Text>

      {!isRevealed ? (
        <TouchableOpacity
          onPress={handleReveal}
          style={{
            backgroundColor: "#4F46E5",
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 16,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Eye color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Reveal Today's Rule
          </Text>
        </TouchableOpacity>
      ) : (
        <>
          <View
            style={{
              backgroundColor: "#F8FAFC",
              padding: 16,
              borderRadius: 12,
              marginBottom: 20,
            }}
          >
            <Text
              style={{
                fontSize: 15,
                color: "#475569",
                lineHeight: 22,
              }}
            >
              {todayRule.rule_text}
            </Text>
          </View>

          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#10B981",
                marginBottom: 8,
              }}
            >
              ✓ Applies Example:
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#475569",
                marginBottom: 12,
                lineHeight: 20,
              }}
            >
              {todayRule.applies_example}
            </Text>

            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#EF4444",
                marginBottom: 8,
              }}
            >
              ✗ Does Not Apply Example:
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#475569",
                lineHeight: 20,
              }}
            >
              {todayRule.does_not_apply_example}
            </Text>
          </View>

          <QuestionCard
            todayRule={todayRule}
            selectedAnswer={selectedAnswer}
            showResult={showResult}
            handleAnswerSelect={handleAnswerSelect}
          />
        </>
      )}
    </View>
  );
}
