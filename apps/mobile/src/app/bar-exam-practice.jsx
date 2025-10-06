import React from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useBarExamPractice from "@/utils/bar-exam/useBarExamPractice";
import LoadingScreen from "@/components/bar-exam/LoadingScreen";
import ModeSelection from "@/components/bar-exam/ModeSelection";
import MBESubjectSelection from "@/components/bar-exam/MBESubjectSelection";
import SessionComplete from "@/components/bar-exam/SessionComplete";
import QuestionScreen from "@/components/bar-exam/QuestionScreen";

export default function BarExamPracticeScreen() {
  const insets = useSafeAreaInsets();
  const {
    practiceMode,
    currentQuestion,
    questions,
    currentIndex,
    selectedAnswer,
    showExplanation,
    sessionStats,
    loading,
    sessionComplete,
    timeSpent,
    subjects,
    selectedSubjects,
    difficulty,
    setDifficulty,
    startPracticeSession,
    handleSubjectToggle,
    startMBESession,
    handleAnswerSelect,
    nextQuestion,
    restartSession,
    resetToModeSelection,
    formatTime,
  } = useBarExamPractice();

  const renderContent = () => {
    if (loading) {
      return <LoadingScreen />;
    }
    if (sessionComplete) {
      return (
        <SessionComplete
          sessionStats={sessionStats}
          timeSpent={timeSpent}
          formatTime={formatTime}
          restartSession={restartSession}
          resetToModeSelection={resetToModeSelection}
        />
      );
    }
    if (currentQuestion) {
      return (
        <QuestionScreen
          currentQuestion={currentQuestion}
          currentIndex={currentIndex}
          questions={questions}
          practiceMode={practiceMode}
          timeSpent={timeSpent}
          formatTime={formatTime}
          handleAnswerSelect={handleAnswerSelect}
          selectedAnswer={selectedAnswer}
          showExplanation={showExplanation}
          nextQuestion={nextQuestion}
          resetToModeSelection={resetToModeSelection}
        />
      );
    }
    if (practiceMode === "MBE") {
      return (
        <MBESubjectSelection
          subjects={subjects}
          selectedSubjects={selectedSubjects}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          handleSubjectToggle={handleSubjectToggle}
          startMBESession={startMBESession}
          resetToModeSelection={resetToModeSelection}
        />
      );
    }
    if (!practiceMode) {
      return <ModeSelection startPracticeSession={startPracticeSession} />;
    }
    return null;
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />
      {renderContent()}
    </View>
  );
}
