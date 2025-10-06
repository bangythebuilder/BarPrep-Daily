import React, { useState, useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTextToSpeech, useVoiceRecorder } from "@/utils/useAudio";
import { useTodayScreenData } from "@/utils/today/useTodayScreenData";
import { useWidget } from "@/utils/widget/useWidget";
import { useGoogleIntegrations } from "@/utils/today/useGoogleIntegrations";

import QuickImportCard from "@/components/import/QuickImportCard";
import LoadingScreen from "@/components/today/LoadingScreen";
import NoRuleScreen from "@/components/today/NoRuleScreen";
import TodayHeader from "@/components/today/TodayHeader";
import RuleCard from "@/components/today/RuleCard";
import AudioControls from "@/components/today/AudioControls";
import GoogleIntegrations from "@/components/today/GoogleIntegrations";
import RelatedBooks from "@/components/today/RelatedBooks";
import VoiceNotes from "@/components/today/VoiceNotes";

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const [showQuickImport, setShowQuickImport] = useState(true);

  const {
    isRevealed,
    selectedAnswer,
    showResult,
    streak,
    daysLeft,
    todayRule,
    loading,
    userId,
    voiceNotes,
    relatedBooks,
    handleReveal,
    handleAnswerSelect,
    addVoiceNote,
  } = useTodayScreenData();

  const { isWidgetSupported, needsUpdate, updateWidget } = useWidget();
  const { isPlaying, playText } = useTextToSpeech();
  const { isRecording, startRecording, stopRecording } = useVoiceRecorder(
    (note) => {
      addVoiceNote(note);
    },
  );

  const {
    searchResults,
    loadingSearch,
    translatedText,
    loadingTranslation,
    searchLegalContent,
    translateRuleToSpanish,
  } = useGoogleIntegrations(todayRule);

  // Simple trial tracking - will be implemented later
  const isPremium = false; // TODO: Implement proper premium status

  // Track when user reveals a rule (views it completely)
  const handleRevealWithTracking = async () => {
    handleReveal();

    // TODO: Implement rule view tracking for trial management
  };

  useEffect(() => {
    const updateWidgetIfNeeded = async () => {
      if (todayRule && isWidgetSupported) {
        const shouldUpdate = await needsUpdate(todayRule);
        if (shouldUpdate) {
          await updateWidget(todayRule, {
            streak,
            isRevealed,
            userId,
          });
        }
      }
    };

    updateWidgetIfNeeded();
  }, [
    todayRule,
    streak,
    isRevealed,
    isWidgetSupported,
    needsUpdate,
    updateWidget,
    userId,
  ]);

  const handleQuickImportComplete = () => {
    setShowQuickImport(false);
  };

  if (loading) {
    return <LoadingScreen />;
  }

  if (!todayRule) {
    return <NoRuleScreen />;
  }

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
        <TodayHeader streak={streak} />

        {daysLeft !== null && (
          <View style={{ alignItems: "center", marginBottom: 24 }}>
            <Text style={{ fontSize: 24, fontWeight: "700", color: "#1E293B" }}>
              {daysLeft}
            </Text>
            <Text style={{ fontSize: 12, color: "#64748B" }}>days left</Text>
          </View>
        )}

        {showQuickImport && streak < 3 && (
          <QuickImportCard
            onDismiss={() => setShowQuickImport(false)}
            onImportComplete={handleQuickImportComplete}
          />
        )}

        <RuleCard
          todayRule={todayRule}
          isRevealed={isRevealed}
          handleReveal={handleRevealWithTracking} // Use the tracking version
          selectedAnswer={selectedAnswer}
          showResult={showResult}
          handleAnswerSelect={handleAnswerSelect}
        />

        {isRevealed && (
          <AudioControls
            todayRule={todayRule}
            isPlaying={isPlaying}
            playText={playText}
            isRecording={isRecording}
            startRecording={startRecording}
            stopRecording={stopRecording}
          />
        )}

        <GoogleIntegrations
          isRevealed={isRevealed}
          loadingSearch={loadingSearch}
          searchLegalContent={searchLegalContent}
          loadingTranslation={loadingTranslation}
          translateRuleToSpanish={translateRuleToSpanish}
          translatedText={translatedText}
          searchResults={searchResults}
        />

        <RelatedBooks isRevealed={isRevealed} relatedBooks={relatedBooks} />

        <VoiceNotes voiceNotes={voiceNotes} />
      </ScrollView>
    </View>
  );
}
