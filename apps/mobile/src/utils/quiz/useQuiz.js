import { useState, useEffect } from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useUser } from "@/utils/auth/useUser";
import { usePremiumStatus } from "@/utils/auth/usePremiumStatus";

// Sample data removed - all questions now come from API

export const useQuiz = () => {
  const [quizType, setQuizType] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [showConfiguration, setShowConfiguration] = useState(false);
  const [selectedQuizType, setSelectedQuizType] = useState(null);
  const [quizConfig, setQuizConfig] = useState(null);
  const [showAnswerImmediately, setShowAnswerImmediately] = useState(false);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [timerInterval, setTimerInterval] = useState(null);
  const [userStats, setUserStats] = useState({ streak: 0, totalRulesStudied: 0 });
  
  const { user } = useUser();
  const { isPremium, hasPremiumAccess } = usePremiumStatus();

  useEffect(() => {
    if (user?.id) {
      loadUserStats();
    }
  }, [user?.id]);

  // Timer effect
  useEffect(() => {
    if (timeRemaining !== null && timeRemaining > 0) {
      const interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setQuizComplete(true);
            setShowResults(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      setTimerInterval(interval);
      return () => clearInterval(interval);
    }
  }, [timeRemaining]);

  const loadUserStats = async () => {
    try {
      const response = await fetch('/api/user/progress');
      if (response.ok) {
        const { data } = await response.json();
        setUserStats({
          streak: data.currentStreak || 0,
          totalRulesStudied: data.totalRulesStudied || 0
        });
      }
    } catch (error) {
      console.error("Error loading user stats:", error);
    }
  };

  const getLexLevel = () => {
    const streak = userStats.streak;
    if (streak >= 100) return "judge";
    if (streak >= 50) return "partner";
    if (streak >= 20) return "associate";
    return "student";
  };

  const getLexMood = () => {
    const streak = userStats.streak;
    if (streak >= 7) return "excited";
    if (streak === 0) return "sad";
    return "happy";
  };

  const userAchievements = {
    perfect_week: userStats.streak >= 7,
    subject_master: userStats.streak >= 15,
    quiz_champion: userStats.streak >= 10,
    study_streak: userStats.streak >= 30,
    bookworm: userStats.streak >= 50,
    scholar: userStats.streak >= 100,
  };

  const handleUpgradeToPremium = () => {
    router.push("/premium");
  };

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const processQuestionsWithConfig = (rawQuestions, config) => {
    let processedQuestions = rawQuestions.map((rule) => ({
      id: rule.id,
      question: rule.question,
      options: [rule.option_a, rule.option_b, rule.option_c, rule.option_d],
      correctAnswer: rule.correct_answer,
      rationale: rule.rationale,
      title: rule.title,
      track: rule.track,
    }));

    // Shuffle answers if enabled
    if (config.shuffleAnswers) {
      processedQuestions = processedQuestions.map(q => {
        const originalOptions = [q.options[0], q.options[1], q.options[2], q.options[3]];
        const optionsWithIndex = originalOptions.map((option, index) => ({ option, originalIndex: index }));
        const shuffledOptions = shuffleArray(optionsWithIndex);
        
        const newCorrectAnswer = shuffledOptions.findIndex(item => item.originalIndex === q.correctAnswer);
        
        return {
          ...q,
          options: shuffledOptions.map(item => item.option),
          correctAnswer: newCorrectAnswer,
        };
      });
    }

    // Shuffle questions if enabled
    if (config.shuffleQuestions) {
      processedQuestions = shuffleArray(processedQuestions);
    }

    return processedQuestions;
  };

  const buildApiUrl = (config) => {
    const params = new URLSearchParams();
    params.append('limit', config.questionCount.toString());
    params.append('randomize', 'true');
    
    if (config.tracks && config.tracks.length > 0) {
      params.append('subjects[]', config.tracks);
    }
    
    if (config.difficulty && config.difficulty.length > 0) {
      params.append('difficulty', config.difficulty.join(','));
    }
    
    return `/api/bar-exam-questions?${params.toString()}`;
  };

  const startConfigurableQuiz = (type) => {
    setSelectedQuizType(type);
    setShowConfiguration(true);
  };

  const startQuizWithConfig = async (config) => {
    setLoading(true);
    setQuizConfig(config);
    setShowConfiguration(false);
    
    try {
      let questionsData;
      
      // Fetch questions from API for both bar and rules quizzes
      const response = await fetch(buildApiUrl(config));
      if (!response.ok) throw new Error("Failed to load questions");

      const { questions: apiQuestions } = await response.json();
      
      // Process questions for consistent format
      const processedQuestions = apiQuestions.map(q => ({
        id: q.id,
        question: q.question || q.fact_pattern,
        options: [
          q.option_a,
          q.option_b, 
          q.option_c,
          q.option_d
        ].filter(Boolean),
        correctAnswer: q.correct_answer,
        rationale: q.explanation,
        title: q.title,
        track: q.subject,
        difficulty: q.difficulty_level,
        questionType: q.question_type
      }));
      
      setQuestions(config.shuffleQuestions ? shuffleArray(processedQuestions) : processedQuestions);

      setQuizType(selectedQuizType);
      setCurrentQuestion(0);
      setUserAnswers([]);
      setShowResults(false);
      setQuizComplete(false);
      setShowAnswerImmediately(config.showAnswersImmediately);
      setAnswerRevealed(false);
      
      // Set up timer if enabled
      if (config.timeLimit) {
        setTimeRemaining(config.timeLimitMinutes * 60);
      } else {
        setTimeRemaining(null);
      }
      
    } catch (error) {
      console.error("Error loading quiz:", error);
      Alert.alert("Error", "Failed to load quiz questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const startRulesQuiz = () => {
    startConfigurableQuiz("rules");
  };

  const startBarPrepQuiz = () => {
    startConfigurableQuiz("bar");
  };

  const startAdvancedQuiz = () => {
    if (!isPremium) {
      Alert.alert(
        "Premium Feature",
        "Advanced quizzes are available with BarPrep Premium. Upgrade to access unlimited practice tests and advanced analytics.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Upgrade", onPress: handleUpgradeToPremium },
        ],
      );
      return;
    }
    startConfigurableQuiz("advanced");
  };

  const startWeakAreaQuiz = () => {
    if (!isPremium) {
      Alert.alert(
        "Premium Feature",
        "Personalized weak area focus is available with BarPrep Premium.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Upgrade", onPress: handleUpgradeToPremium },
        ],
      );
      return;
    }
    startConfigurableQuiz("weak-area");
  };

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setUserAnswers(newAnswers);
    
    if (showAnswerImmediately) {
      setAnswerRevealed(true);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswerRevealed(false);
    } else {
      setQuizComplete(true);
      setShowResults(true);
      // Clear timer
      if (timerInterval) {
        clearInterval(timerInterval);
        setTimerInterval(null);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswerRevealed(showAnswerImmediately && userAnswers[currentQuestion - 1] !== undefined);
    }
  };

  const restartQuiz = () => {
    setQuizType(null);
    setCurrentQuestion(0);
    setQuestions([]);
    setUserAnswers([]);
    setShowResults(false);
    setQuizComplete(false);
    setShowConfiguration(false);
    setSelectedQuizType(null);
    setQuizConfig(null);
    setShowAnswerImmediately(false);
    setAnswerRevealed(false);
    setTimeRemaining(null);
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
  };

  const goBackToSelection = () => {
    setShowConfiguration(false);
    setSelectedQuizType(null);
  };

  const getScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (userAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: questions.length };
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    quizType,
    currentQuestion,
    questions,
    userAnswers,
    showResults,
    loading,
    quizComplete,
    isPremium: hasPremiumAccess,
    streak: userStats.streak,
    userStats,
    showConfiguration,
    selectedQuizType,
    quizConfig,
    showAnswerImmediately,
    answerRevealed,
    timeRemaining,
    getLexLevel,
    getLexMood,
    userAchievements,
    startRulesQuiz,
    startBarPrepQuiz,
    startAdvancedQuiz,
    startWeakAreaQuiz,
    startQuizWithConfig,
    goBackToSelection,
    handleAnswerSelect,
    handleNext,
    handlePrevious,
    restartQuiz,
    getScore,
    handleUpgradeToPremium,
    formatTime,
  };
};