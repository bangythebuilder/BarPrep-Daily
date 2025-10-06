import { useState, useEffect } from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUser } from "../auth/useUser";

const createUserSettings = async (userId) => {
  try {
    const email = await AsyncStorage.getItem("email");
    const lawSchool = await AsyncStorage.getItem("lawSchool");
    const graduationYear = await AsyncStorage.getItem("graduationYear");
    const careerPath = await AsyncStorage.getItem("careerPath");
    const jurisdiction = await AsyncStorage.getItem("jurisdiction");
    const studyGoal = await AsyncStorage.getItem("studyGoal");
    const selectedTracks = await AsyncStorage.getItem("selectedTracks");
    const examDateData = await AsyncStorage.getItem("examDate");
    const notificationTime = await AsyncStorage.getItem("notificationTime");
    const notificationsEnabled = await AsyncStorage.getItem(
      "notificationsEnabled",
    );
    const isPremium = await AsyncStorage.getItem("isPremium");

    const response = await fetch("/api/user/settings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email || null,
        lawSchool: lawSchool || null,
        graduationYear: graduationYear || null,
        careerPath: careerPath || null,
        jurisdiction: jurisdiction || null,
        studyGoal: studyGoal || null,
        selectedTracks: selectedTracks
          ? JSON.parse(selectedTracks)
          : ["Evidence", "Contracts", "Torts"],
        examDate: examDateData,
        notificationTime: notificationTime || "09:00:00",
        notificationsEnabled: notificationsEnabled !== "false",
        isPremium: isPremium === "true",
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create user settings");
    }
  } catch (error) {
    console.error("Error creating user settings:", error);
  }
};

export const useTodayScreenData = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [streak, setStreak] = useState(0);
  const [examDate, setExamDate] = useState(null);
  const [daysLeft, setDaysLeft] = useState(null);
  const [todayRule, setTodayRule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [voiceNotes, setVoiceNotes] = useState([]);
  const [relatedBooks, setRelatedBooks] = useState([]);
  const [loadingBooks, setLoadingBooks] = useState(false);
  
  const { user, loading: userLoading } = useUser();

  useEffect(() => {
    if (user && !userLoading) {
      initializeUser();
    }
  }, [user, userLoading]);

  useEffect(() => {
    if (user) {
      loadVoiceNotes();
    }
  }, [user]);

  useEffect(() => {
    if (isRevealed && todayRule) {
      searchRelatedBooks();
    }
  }, [isRevealed, todayRule]);

  const initializeUser = async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    try {
      await Promise.all([
        loadUserData(),
        loadTodayRule(),
      ]);
    } catch (error) {
      console.error("Error initializing user:", error);
      Alert.alert("Error", "Failed to load user data");
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const response = await fetch(`/api/user/progress`);
      if (!response.ok) return;

      const { data } = await response.json();
      setStreak(data.currentStreak);
      setDaysLeft(data.daysLeft);

      if (data.daysLeft) {
        const examDateObj = new Date();
        examDateObj.setDate(examDateObj.getDate() + data.daysLeft);
        setExamDate(examDateObj);
      }
    } catch (error) {
      console.error("Error loading user data:", error);
      const streakData = await AsyncStorage.getItem("streak");
      const examDateData = await AsyncStorage.getItem("examDate");

      if (streakData) setStreak(parseInt(streakData));
      if (examDateData) {
        const examDateObj = new Date(examDateData);
        const today = new Date();
        const diffTime = examDateObj - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setDaysLeft(diffDays > 0 ? diffDays : 0);
        setExamDate(examDateObj);
      }
    }
  };

  const loadTodayRule = async () => {
    try {
      const response = await fetch(`/api/user/daily-rule`);
      if (!response.ok) throw new Error("Failed to load today's rule");

      const { data } = await response.json();
      setTodayRule(data.rule);
      setIsRevealed(data.isRevealed);

      if (data.isCompleted) {
        setShowResult(true);
      }
    } catch (error) {
      console.error("Error loading today's rule:", error);
      Alert.alert("Error", "Failed to load today's rule. Please try again.");
    }
  };

  const handleReveal = async () => {
    if (!user?.id || !todayRule) return;

    try {
      const response = await fetch("/api/user/daily-rule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ruleId: todayRule.id }),
      });

      if (!response.ok) throw new Error("Failed to reveal rule");

      setIsRevealed(true);
      const newStreak = streak + 1;
      setStreak(newStreak);
      await AsyncStorage.setItem("streak", newStreak.toString());
    } catch (error) {
      console.error("Error revealing rule:", error);
      Alert.alert("Error", "Failed to reveal rule. Please try again.");
    }
  };

  const handleAnswerSelect = async (index) => {
    if (showResult || !user?.id || !todayRule) return;

    setSelectedAnswer(index);

    try {
      const response = await fetch("/api/user/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ruleId: todayRule.id,
          answerSelected: index,
          timeSpentSeconds: 60,
        }),
      });

      if (!response.ok) throw new Error("Failed to submit answer");

      setShowResult(true);
    } catch (error) {
      console.error("Error submitting answer:", error);
      Alert.alert("Error", "Failed to submit answer. Please try again.");
    }
  };

  const searchRelatedBooks = async () => {
    if (!todayRule) return;
    setLoadingBooks(true);
    try {
      const searchQuery = `${todayRule.track} law bar exam study guide`;
      const response = await fetch(
        `/integrations/book-search/?q=${encodeURIComponent(searchQuery)}&limit=5&fields=*`
      );
      if (response.ok) {
        const data = await response.json();
        setRelatedBooks(data.docs || []);
      }
    } catch (error) {
      console.error("Error searching books:", error);
    } finally {
      setLoadingBooks(false);
    }
  };

  const loadVoiceNotes = async () => {
    if (!user?.id) return;
    
    try {
      const saved = await AsyncStorage.getItem(`voiceNotes_${user.id}`);
      if (saved) {
        setVoiceNotes(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading voice notes:", error);
    }
  };

  const addVoiceNote = async (note) => {
    const updatedNotes = [...voiceNotes, note];
    setVoiceNotes(updatedNotes);
    await AsyncStorage.setItem(`voiceNotes_${user?.id}`, JSON.stringify(updatedNotes));
  };

  return {
    isRevealed,
    selectedAnswer,
    showResult,
    streak,
    daysLeft,
    todayRule,
    loading: loading || userLoading,
    user,
    voiceNotes,
    relatedBooks,
    loadingBooks,
    handleReveal,
    handleAnswerSelect,
    addVoiceNote,
  };
};
