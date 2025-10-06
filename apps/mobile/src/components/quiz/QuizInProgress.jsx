import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  XCircle,
  Clock,
  CheckCircle,
  XCircle as WrongIcon,
} from "lucide-react-native";
import { useQuiz } from "@/utils/quiz/useQuiz";

export default function QuizInProgress({
  questions,
  currentQuestion,
  userAnswers,
  quizType,
  handleAnswerSelect,
  handleNext,
  handlePrevious,
  restartQuiz,
}) {
  const insets = useSafeAreaInsets();
  const currentQ = questions[currentQuestion];
  const currentAnswer = userAnswers[currentQuestion];

  // Get additional quiz state from the hook
  const { showAnswerImmediately, answerRevealed, timeRemaining, formatTime } =
    useQuiz();

  const isAnswerCorrect = currentAnswer === currentQ?.correctAnswer;
  const showExplanation = showAnswerImmediately && answerRevealed;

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
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <TouchableOpacity
            onPress={restartQuiz}
            style={{
              backgroundColor: "#F1F5F9",
              padding: 10,
              borderRadius: 12,
            }}
          >
            <XCircle color="#64748B" size={20} />
          </TouchableOpacity>

          <View style={{ alignItems: "center" }}>
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}>
              Question {currentQuestion + 1} of {questions.length}
            </Text>
            <Text style={{ fontSize: 12, color: "#64748B" }}>
              {quizType === "rules" ? "Rules Quiz" : "Bar Exam Practice"}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#EEF2FF",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 12,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: "600", color: "#4F46E5" }}>
              {currentQ?.track}
            </Text>
          </View>
        </View>

        {/* Timer (if enabled) */}
        {timeRemaining !== null && (
          <View
            style={{
              backgroundColor: timeRemaining < 300 ? "#FEF2F2" : "#F0F9FF", // Red background if less than 5 minutes
              borderRadius: 12,
              padding: 12,
              marginBottom: 16,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Clock
              color={timeRemaining < 300 ? "#DC2626" : "#3B82F6"}
              size={16}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: timeRemaining < 300 ? "#DC2626" : "#3B82F6",
              }}
            >
              Time Remaining: {formatTime(timeRemaining)}
            </Text>
          </View>
        )}

        {/* Progress Bar */}
        <View
          style={{
            backgroundColor: "#E2E8F0",
            height: 4,
            borderRadius: 2,
            marginBottom: 24,
          }}
        >
          <View
            style={{
              backgroundColor: "#4F46E5",
              height: 4,
              borderRadius: 2,
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </View>

        {/* Question Card */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 24,
            marginBottom: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 16,
              lineHeight: 24,
            }}
          >
            {currentQ?.question}
          </Text>

          <View style={{ gap: 12 }}>
            {currentQ?.options.map((option, index) => {
              let backgroundColor = "#F8FAFC";
              let borderColor = "#E2E8F0";
              let textColor = "#475569";

              if (currentAnswer === index) {
                backgroundColor = "#EEF2FF";
                borderColor = "#4F46E5";
                textColor = "#3730A3";
              }

              // Show correct/incorrect answers if immediate feedback is enabled
              if (showExplanation) {
                if (index === currentQ.correctAnswer) {
                  backgroundColor = "#F0FDF4";
                  borderColor = "#10B981";
                  textColor = "#047857";
                } else if (
                  currentAnswer === index &&
                  index !== currentQ.correctAnswer
                ) {
                  backgroundColor = "#FEF2F2";
                  borderColor = "#EF4444";
                  textColor = "#DC2626";
                }
              }

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => !showExplanation && handleAnswerSelect(index)}
                  disabled={showExplanation}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    borderWidth: 2,
                    backgroundColor,
                    borderColor,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      color: textColor,
                      lineHeight: 20,
                      flex: 1,
                    }}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Text>

                  {/* Show correct/incorrect icons if immediate feedback is enabled */}
                  {showExplanation && (
                    <View style={{ marginLeft: 12 }}>
                      {index === currentQ.correctAnswer ? (
                        <CheckCircle color="#10B981" size={20} />
                      ) : currentAnswer === index &&
                        index !== currentQ.correctAnswer ? (
                        <WrongIcon color="#EF4444" size={20} />
                      ) : null}
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Answer Explanation (if immediate feedback is enabled and answer is revealed) */}
        {showExplanation && currentQ?.rationale && (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 3,
              borderLeftWidth: 4,
              borderLeftColor: isAnswerCorrect ? "#10B981" : "#F59E0B",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              {isAnswerCorrect ? (
                <CheckCircle color="#10B981" size={20} />
              ) : (
                <WrongIcon color="#F59E0B" size={20} />
              )}
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1E293B",
                  marginLeft: 8,
                }}
              >
                {isAnswerCorrect ? "Correct!" : "Incorrect"}
              </Text>
            </View>

            <Text
              style={{
                fontSize: 14,
                color: "#475569",
                lineHeight: 20,
              }}
            >
              {currentQ.rationale}
            </Text>
          </View>
        )}

        {/* Navigation */}
        <View style={{ flexDirection: "row", gap: 12 }}>
          <TouchableOpacity
            onPress={handlePrevious}
            disabled={currentQuestion === 0}
            style={{
              flex: 1,
              backgroundColor: currentQuestion === 0 ? "#F1F5F9" : "#FFFFFF",
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#E2E8F0",
            }}
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                fontWeight: "600",
                color: currentQuestion === 0 ? "#94A3B8" : "#64748B",
              }}
            >
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleNext}
            disabled={currentAnswer === null || currentAnswer === undefined}
            style={{
              flex: 1,
              backgroundColor:
                currentAnswer === null || currentAnswer === undefined
                  ? "#F1F5F9"
                  : "#4F46E5",
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 12,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                fontWeight: "600",
                color:
                  currentAnswer === null || currentAnswer === undefined
                    ? "#94A3B8"
                    : "#FFFFFF",
              }}
            >
              {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
