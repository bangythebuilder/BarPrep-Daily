import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { Audio } from "expo-av";

export const useAudioPlayer = () => {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playRuleAudio = async (textToSpeak) => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
        setIsPlaying(false);
        return;
      }

      const response = await fetch(
        `/integrations/text-to-speech/speech?text=${encodeURIComponent(textToSpeak)}`
      );
      if (!response.ok) throw new Error("Failed to generate audio");

      const audioBlob = await response.blob();
      const audioUri = URL.createObjectURL(audioBlob);

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUri },
        { shouldPlay: true }
      );

      setSound(newSound);
      setIsPlaying(true);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
          setSound(null);
        }
      });
    } catch (error) {
      console.error("Error playing audio:", error);
      Alert.alert("Error", "Could not play audio. Please try again.");
    }
  };

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return { isPlaying, playRuleAudio };
};
