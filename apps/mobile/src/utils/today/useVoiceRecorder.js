import { useState } from "react";
import { Alert } from "react-native";
import { Audio } from "expo-av";

export const useVoiceRecorder = (userId, onAddNote) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState(null);

  const startRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission needed",
          "Please enable microphone access to record voice notes."
        );
        return;
      }
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(newRecording);
      setIsRecording(true);
    } catch (error) {
      console.error("Failed to start recording", error);
      Alert.alert("Error", "Could not start recording. Please try again.");
    }
  };

  const stopRecording = async () => {
    try {
      if (!recording) return;

      setIsRecording(false);
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      const audioBlob = await fetch(uri).then((r) => r.blob());
      const transcribeResponse = await fetch(
        "/integrations/transcribe-audio-2/listen",
        {
          method: "POST",
          headers: { "Content-Type": "audio/m4a" },
          body: audioBlob,
        }
      );

      if (transcribeResponse.ok) {
        const transcription = await transcribeResponse.json();
        const text =
          transcription.results?.channels?.[0]?.alternatives?.[0]
            ?.transcript || "Could not transcribe audio";

        const newNote = {
          id: Date.now(),
          text,
          timestamp: new Date().toISOString(),
          audioUri: uri,
        };
        onAddNote(newNote);
        Alert.alert("Voice Note Saved", `"${text.substring(0, 50)}..."`);
      }
      setRecording(null);
    } catch (error) {
      console.error("Failed to stop recording", error);
      Alert.alert("Error", "Could not process recording. Please try again.");
    }
  };

  return { isRecording, startRecording, stopRecording };
};
