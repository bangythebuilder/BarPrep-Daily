import { useState } from "react";
import { Alert } from "react-native";

export function useTextToSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);

  const playText = async (text) => {
    try {
      if (isPlaying) {
        setIsPlaying(false);
        return;
      }

      setIsPlaying(true);
      
      const response = await fetch(
        `/integrations/text-to-speech/speech?text=${encodeURIComponent(text)}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to generate audio');
      }

      // For web implementation, we can create an audio element
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
      
      audio.onerror = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
        Alert.alert("Error", "Could not play audio");
      };

      await audio.play();
      
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
      Alert.alert('Error', 'Could not play audio. Please try again.');
    }
  };

  return { isPlaying, playText };
}

export function useVoiceRecorder(onNoteAdded) {
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        Alert.alert("Not Supported", "Voice recording is not supported on this device.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks = [];

      setIsRecording(true);

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      
      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach(track => track.stop());
        
        const audioBlob = new Blob(chunks, { type: 'audio/wav' });
        
        try {
          // Transcribe the audio
          const transcribeResponse = await fetch('/integrations/transcribe-audio-2/listen', {
            method: 'POST',
            headers: { 'Content-Type': 'audio/wav' },
            body: audioBlob,
          });

          if (transcribeResponse.ok) {
            const transcription = await transcribeResponse.json();
            const text = transcription.results?.channels?.[0]?.alternatives?.[0]?.transcript || 'Could not transcribe audio';
            
            const newNote = {
              id: Date.now(),
              text,
              timestamp: new Date().toISOString(),
            };
            
            onNoteAdded(newNote);
            Alert.alert('Voice Note Saved', `"${text.substring(0, 50)}..."`);
          } else {
            Alert.alert('Error', 'Could not transcribe audio');
          }
        } catch (error) {
          console.error('Transcription error:', error);
          Alert.alert('Error', 'Could not process voice note');
        }
        
        setIsRecording(false);
      };

      mediaRecorder.start();
      
      // Auto-stop after 30 seconds
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
        }
      }, 30000);

      // Store recorder reference for manual stop
      window.currentRecorder = mediaRecorder;
      
    } catch (error) {
      console.error('Recording error:', error);
      setIsRecording(false);
      Alert.alert('Error', 'Could not start recording. Please check microphone permissions.');
    }
  };

  const stopRecording = () => {
    if (window.currentRecorder && window.currentRecorder.state === 'recording') {
      window.currentRecorder.stop();
    }
  };

  return { isRecording, startRecording, stopRecording };
}