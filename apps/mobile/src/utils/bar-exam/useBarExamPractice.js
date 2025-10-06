import { useState, useEffect, useRef } from "react";
import { Alert } from "react-native";
// Simplified trial management - will be implemented later

export default function useBarExamPractice() {
  const [practiceMode, setPracticeMode] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    correct: 0,
    incorrect: 0,
    total: 0,
    startTime: Date.now(),
  });
  const [loading, setLoading] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [subjects] = useState([
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Constitutional Law",
    "Property",
  ]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [difficulty, setDifficulty] = useState("medium");

  const timerRef = useRef(null);

  // TODO: Implement proper premium access checking
  const checkAccess = async (feature) => {
    // For now, allow access to all features
    return true;
  };

  useEffect(() => {
    verifyAccess();
  }, []);

  const verifyAccess = async () => {
    await checkAccess("bar_exam_questions");
  };

  useEffect(() => {
    if (currentQuestion && !sessionComplete) {
      timerRef.current = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentQuestion, sessionComplete]);

  const fetchQuestions = async (mode, subjects = [], count = 10) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        question_type: mode,
        difficulty: difficulty,
        limit: count.toString(),
      });

      if (subjects.length > 0) {
        subjects.forEach((subject) => params.append("subjects[]", subject));
      }

      const response = await fetch(`/api/bar-exam-questions?${params}`);

      if (!response.ok) {
        throw new Error("Failed to fetch questions");
      }

      const data = await response.json();

      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setCurrentQuestion(data.questions[0]);
        setCurrentIndex(0);
        setSessionStats({
          correct: 0,
          incorrect: 0,
          total: data.questions.length,
          startTime: Date.now(),
        });
      } else {
        Alert.alert(
          "No Questions",
          "No questions found for the selected criteria. Please try different settings.",
        );
      }
    } catch (error) {
      console.error("Error fetching questions:", error);
      Alert.alert("Error", "Failed to load questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const startPracticeSession = async (mode) => {
    const hasAccess = await checkAccess("bar_exam_questions");
    if (!hasAccess) return;

    setPracticeMode(mode);

    if (mode === "MBE") {
      setSelectedSubjects(subjects.slice(0, 3));
    } else {
      fetchQuestions(mode, subjects, mode === "Essay" ? 5 : 3);
    }
  };

  const handleSubjectToggle = (subject) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject],
    );
  };

  const startMBESession = () => {
    if (selectedSubjects.length === 0) {
      Alert.alert(
        "Select Subjects",
        "Please select at least one subject to practice.",
      );
      return;
    }
    fetchQuestions("MBE", selectedSubjects, 20);
  };

  const handleAnswerSelect = (answerIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);

    const isCorrect = answerIndex === currentQuestion.correct_answer;
    setSessionStats((prev) => ({
      ...prev,
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
    }));

    setTimeout(() => {
      setShowExplanation(true);
    }, 500);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentQuestion(questions[currentIndex + 1]);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      completeSession();
    }
  };

  const completeSession = () => {
    setSessionComplete(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const restartSession = () => {
    setCurrentIndex(0);
    setCurrentQuestion(questions[0]);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setSessionComplete(false);
    setSessionStats({
      correct: 0,
      incorrect: 0,
      total: questions.length,
      startTime: Date.now(),
    });
    setTimeSpent(0);
  };

  const resetToModeSelection = () => {
    setPracticeMode(null);
    setCurrentQuestion(null);
    setQuestions([]);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setSessionComplete(false);
    setSessionStats({
      correct: 0,
      incorrect: 0,
      total: 0,
      startTime: Date.now(),
    });
    setTimeSpent(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return {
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
  };
}
