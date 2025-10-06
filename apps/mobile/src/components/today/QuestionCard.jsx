import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function QuestionCard({
  todayRule,
  selectedAnswer,
  showResult,
  handleAnswerSelect,
}) {
  const options = [
    todayRule.option_a,
    todayRule.option_b,
    todayRule.option_c,
    todayRule.option_d,
  ];

  return (
    <>
      {/* Question */}
      <View
        style={{
          backgroundColor: "#FEF3C7",
          padding: 16,
          borderRadius: 12,
          marginBottom: 16,
        }}
      >
        <Text
          style={{
            fontSize: 15,
            fontWeight: "600",
            color: "#92400E",
            marginBottom: 8,
          }}
        >
          Practice Question:
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#78350F",
            lineHeight: 20,
          }}
        >
          {todayRule.question}
        </Text>
      </View>

      {/* Answer Options */}
      <View style={{ marginBottom: 16 }}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleAnswerSelect(index)}
            disabled={showResult}
            style={{
              padding: 14,
              marginBottom: 8,
              borderRadius: 12,
              borderWidth: 2,
              backgroundColor:
                selectedAnswer === index
                  ? showResult
                    ? index === todayRule.correct_answer
                      ? "#DCFCE7"
                      : "#FEE2E2"
                    : "#EEF2FF"
                  : "#F8FAFC",
              borderColor:
                selectedAnswer === index
                  ? showResult
                    ? index === todayRule.correct_answer
                      ? "#10B981"
                      : "#EF4444"
                    : "#4F46E5"
                  : "#E2E8F0",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                color:
                  selectedAnswer === index
                    ? showResult
                      ? index === todayRule.correct_answer
                        ? "#065F46"
                        : "#991B1B"
                      : "#3730A3"
                    : "#475569",
                lineHeight: 20,
              }}
            >
              {String.fromCharCode(65 + index)}. {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Result and Rationale */}
      {showResult && (
        <View
          style={{
            backgroundColor: "#F0FDF4",
            padding: 16,
            borderRadius: 12,
            borderLeftWidth: 4,
            borderLeftColor: "#10B981",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#065F46",
              marginBottom: 8,
            }}
          >
            Correct Answer:{" "}
            {String.fromCharCode(65 + todayRule.correct_answer)}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#047857",
              lineHeight: 20,
            }}
          >
            {todayRule.rationale}
          </Text>
        </View>
      )}
    </>
  );
}
