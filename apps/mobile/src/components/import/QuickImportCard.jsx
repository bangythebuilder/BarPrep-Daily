import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Upload, X } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ImportWizard from './ImportWizard';

const QuickImportCard = ({ onDismiss, onImportComplete }) => {
  const [showImportWizard, setShowImportWizard] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Check if card was previously dismissed
  React.useEffect(() => {
    checkDismissedStatus();
  }, []);

  const checkDismissedStatus = async () => {
    try {
      const dismissed = await AsyncStorage.getItem('quickImportCardDismissed');
      setIsDismissed(dismissed === 'true');
    } catch (error) {
      console.error('Error checking dismissed status:', error);
    }
  };

  const handleDismiss = async () => {
    try {
      await AsyncStorage.setItem('quickImportCardDismissed', 'true');
      setIsDismissed(true);
      onDismiss?.();
    } catch (error) {
      console.error('Error dismissing card:', error);
    }
  };

  const handleImportComplete = (importData) => {
    setShowImportWizard(false);
    setIsDismissed(true);
    
    Alert.alert(
      'Import Successful!', 
      `Successfully imported ${importData.imported_count} flashcards. They're now part of your study plan!`,
      [
        {
          text: 'Great!',
          onPress: () => onImportComplete?.(importData),
        }
      ]
    );
  };

  if (isDismissed) {
    return null;
  }

  return (
    <>
      <View
        style={{
          backgroundColor: '#EEF2FF',
          borderRadius: 20,
          padding: 20,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: '#C7D2FE',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        {/* Dismiss Button */}
        <TouchableOpacity
          onPress={handleDismiss}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            padding: 4,
            zIndex: 1,
          }}
        >
          <X color="#6366F1" size={16} />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <View
            style={{
              backgroundColor: '#4F46E5',
              padding: 8,
              borderRadius: 12,
              marginRight: 12,
            }}
          >
            <Upload color="#FFFFFF" size={18} />
          </View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#4F46E5',
              flex: 1,
              paddingRight: 20, // Account for dismiss button
            }}
          >
            Have existing flashcards?
          </Text>
        </View>

        <Text
          style={{
            fontSize: 14,
            color: '#6366F1',
            marginBottom: 16,
            lineHeight: 20,
          }}
        >
          Import your study materials from Quizlet, Anki, StudyBlue, and more! 
          Convert them to practice questions instantly.
        </Text>

        <TouchableOpacity
          onPress={() => setShowImportWizard(true)}
          style={{
            backgroundColor: '#4F46E5',
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'flex-start',
          }}
        >
          <Upload color="#FFFFFF" size={16} style={{ marginRight: 8 }} />
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: '600',
            }}
          >
            Import Now
          </Text>
        </TouchableOpacity>
      </View>

      {/* Import Wizard Modal */}
      <ImportWizard
        visible={showImportWizard}
        onClose={() => setShowImportWizard(false)}
        onComplete={handleImportComplete}
      />
    </>
  );
};

export default QuickImportCard;