import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CheckCircle,
  XCircle,
  RefreshCw,
} from "lucide-react-native";

export default function QuizResults({
  questions,
  userAnswers,
  quizType,
  getScore,
  restartQuiz,
}) {
  const insets = useSafeAreaInsets();
  const { correct, total } = getScore();
  const percentage = Math.round((correct / total) * 100);

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#1E293B",
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </Text>
          <Text style={{ fontSize: 16, color: "#64748B" }}>
            {quizType === "rules" ? "Rules Quiz" : "Bar Exam Practice"}
          </Text>
        </View>

        {/* Score Card */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 24,
            marginBottom: 24,
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
          }}
        >
          <View
            style={{
              backgroundColor: percentage >= 70 ? "#DCFCE7" : "#FEE2E2",
              padding: 16,
              borderRadius: 20,
              marginBottom: 16,
            }}
          >
            {percentage >= 70 ? (
              <CheckCircle color="#16A34A" size={48} />
            ) : (
              <XCircle color="#DC2626" size={48} />
            )}
          </View>

          <Text
            style={{
              fontSize: 32,
              fontWeight: "700",
              color: "#1E293B",
              marginBottom: 8,
            }}
          >
            {percentage}%
          </Text>
          <Text style={{ fontSize: 16, color: "#64748B", marginBottom: 16 }}>
            {correct} out of {total} correct
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: percentage >= 70 ? "#16A34A" : "#DC2626",
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            {percentage >= 70
              ? "Great job! Keep up the excellent work!"
              : "Keep practicing! You're improving with each quiz."}
          </Text>
        </View>

        {/* Question Review */}
        <View style={{ gap: 16 }}>
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <View
                key={index}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 16,
                  padding: 16,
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
                    marginBottom: 12,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: isCorrect ? "#DCFCE7" : "#FEE2E2",
                      padding: 6,
                      borderRadius: 8,
                      marginRight: 12,
                    }}
                  >
                    {isCorrect ? (
                      <CheckCircle color="#16A34A" size={16} />
                    ) : (
                      <XCircle color="#DC2626" size={16} />
                    )}
                  </View>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1E293B",
                      flex: 1,
                    }}
                  >
                    Question {index + 1}
                  </Text>
                  <Text style={{ fontSize: 12, color: "#64748B" }}>
                    {question.track}
                  </Text>
                </View>

                <Text
                  style={{
                    fontSize: 13,
                    color: "#475569",
                    marginBottom: 12,
                    lineHeight: 18,
                  }}
                >
                  {question.question}
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    color: isCorrect ? "#16A34A" : "#DC2626",
                    fontWeight: "600",
                  }}
                >
                  Your answer: {String.fromCharCode(65 + userAnswer)} |
                  Correct: {String.fromCharCode(65 + question.correctAnswer)}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Action Buttons */}
        <View style={{ gap: 12, marginTop: 24 }}>
          <TouchableOpacity
            onPress={restartQuiz}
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
            <RefreshCw color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
            <Text
              style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}
            >
              Take Another Quiz
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
