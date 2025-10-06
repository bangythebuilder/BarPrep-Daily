import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react-native";

const QuestionHeader = ({
  onBack,
  currentIndex,
  totalQuestions,
  practiceMode,
  time,
}) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 20,
      backgroundColor: "#FFFFFF",
      borderBottomWidth: 1,
      borderBottomColor: "#F3F4F6",
    }}
  >
    <TouchableOpacity onPress={onBack}>
      <ArrowLeft size={24} color="#1F2937" />
    </TouchableOpacity>
    <View style={{ alignItems: "center" }}>
      <Text style={{ fontSize: 14, color: "#6B7280" }}>
        {currentIndex + 1} of {totalQuestions}
      </Text>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
        {practiceMode}
      </Text>
    </View>
    <View style={{ alignItems: "center" }}>
      <Clock size={20} color="#6B7280" />
      <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 2 }}>
        {time}
      </Text>
    </View>
  </View>
);

const MBEOptions = ({ question, selectedAnswer, onSelect }) => (
  <View style={{ marginBottom: 24 }}>
    {["option_a", "option_b", "option_c", "option_d"].map((option, index) => {
      const isSelected = selectedAnswer === index;
      const isCorrect = index === question.correct_answer;
      let backgroundColor = "#FFFFFF";
      let borderColor = "#E5E7EB";
      let textColor = "#1F2937";
      if (selectedAnswer !== null) {
        if (isSelected) {
          backgroundColor = isCorrect ? "#DCFCE7" : "#FEE2E2";
          borderColor = isCorrect ? "#10B981" : "#EF4444";
          textColor = isCorrect ? "#065F46" : "#991B1B";
        } else if (isCorrect) {
          backgroundColor = "#DCFCE7";
          borderColor = "#10B981";
          textColor = "#065F46";
        }
      }
      return (
        <TouchableOpacity
          key={index}
          onPress={() => onSelect(index)}
          disabled={selectedAnswer !== null}
          style={{
            backgroundColor,
            borderWidth: 2,
            borderColor,
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: textColor,
              marginRight: 12,
            }}
          >
            {String.fromCharCode(65 + index)}.
          </Text>
          <Text style={{ fontSize: 16, color: textColor, flex: 1 }}>
            {question[option]}
          </Text>
          {selectedAnswer !== null &&
            isSelected &&
            (isCorrect ? (
              <CheckCircle size={20} color="#10B981" />
            ) : (
              <XCircle size={20} color="#EF4444" />
            ))}
        </TouchableOpacity>
      );
    })}
  </View>
);

const Explanation = ({ explanation, rule }) => (
  <View
    style={{
      backgroundColor: "#F8FAFC",
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
      borderLeftWidth: 4,
      borderLeftColor: "#3B82F6",
    }}
  >
    <Text
      style={{
        fontSize: 14,
        fontWeight: "600",
        color: "#1F2937",
        marginBottom: 8,
      }}
    >
      Explanation
    </Text>
    <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: 20 }}>
      {explanation}
    </Text>
    {rule && (
      <View style={{ marginTop: 12 }}>
        <Text style={{ fontSize: 12, fontWeight: "600", color: "#6B7280" }}>
          Rule Tested: {rule}
        </Text>
      </View>
    )}
  </View>
);

const EssayContent = ({ question }) => (
  <View
    style={{
      backgroundColor: "#FFFFFF",
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    }}
  >
    {question.suggested_outline?.length > 0 && (
      <View style={{ marginBottom: 16 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#1F2937",
            marginBottom: 8,
          }}
        >
          Suggested Outline:
        </Text>
        {question.suggested_outline.map((point, index) => (
          <Text
            key={index}
            style={{ fontSize: 14, color: "#4B5563", marginBottom: 4 }}
          >
            • {point}
          </Text>
        ))}
      </View>
    )}
    {question.key_issues?.length > 0 && (
      <View>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#1F2937",
            marginBottom: 8,
          }}
        >
          Key Issues:
        </Text>
        {question.key_issues.map((issue, index) => (
          <Text
            key={index}
            style={{ fontSize: 14, color: "#4B5563", marginBottom: 4 }}
          >
            • {issue}
          </Text>
        ))}
      </View>
    )}
  </View>
);

const NextButton = ({ insets, onPress, isLastQuestion }) => (
  <View
    style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: "#FFFFFF",
      borderTopWidth: 1,
      borderTopColor: "#F3F4F6",
      padding: 20,
      paddingBottom: insets.bottom + 20,
    }}
  >
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#3B82F6",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
        {isLastQuestion ? "Complete Session" : "Next Question"}
      </Text>
    </TouchableOpacity>
  </View>
);

export default function QuestionScreen({
  currentQuestion,
  currentIndex,
  questions,
  practiceMode,
  timeSpent,
  formatTime,
  handleAnswerSelect,
  selectedAnswer,
  showExplanation,
  nextQuestion,
  resetToModeSelection,
}) {
  const insets = useSafeAreaInsets();
  if (!currentQuestion) return null;
  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <QuestionHeader
        onBack={resetToModeSelection}
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        practiceMode={practiceMode}
        time={formatTime(timeSpent)}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 100,
        }}
      >
        <View
          style={{
            alignSelf: "flex-start",
            backgroundColor: "#EBF4FF",
            borderRadius: 20,
            paddingHorizontal: 12,
            paddingVertical: 6,
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: "600", color: "#3B82F6" }}>
            {currentQuestion.subject}
          </Text>
        </View>
        <Text
          style={{
            fontSize: 16,
            color: "#1F2937",
            lineHeight: 24,
            marginBottom: 24,
          }}
        >
          {currentQuestion.question}
        </Text>
        {practiceMode === "MBE" && currentQuestion.option_a && (
          <MBEOptions
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            onSelect={handleAnswerSelect}
          />
        )}
        {showExplanation && currentQuestion.explanation && (
          <Explanation
            explanation={currentQuestion.explanation}
            rule={currentQuestion.rule_tested}
          />
        )}
        {(practiceMode === "Essay" || practiceMode === "Performance Test") && (
          <EssayContent question={currentQuestion} />
        )}
      </ScrollView>
      {(showExplanation || practiceMode !== "MBE") && (
        <NextButton
          insets={insets}
          onPress={nextQuestion}
          isLastQuestion={currentIndex >= questions.length - 1}
        />
      )}
    </View>
  );
}
