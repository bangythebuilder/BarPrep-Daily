import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Upload,
  FileText,
  CheckCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Copy,
  Sparkles,
} from 'lucide-react-native';

const ImportWizard = ({ visible, onClose, onComplete }) => {
  const insets = useSafeAreaInsets();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState(null);
  const [importData, setImportData] = useState('');
  const [trackPreference, setTrackPreference] = useState('');
  const [instructions, setInstructions] = useState({});
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  const steps = [
    'Choose Format',
    'Get Instructions',
    'Import Data',
    'Preview & Settings',
    'Complete'
  ];

  const lawTracks = [
    'Evidence',
    'Contracts', 
    'Torts',
    'Criminal Law',
    'Property',
    'Constitutional Law',
    'General'
  ];

  // Fetch import instructions on component mount
  useEffect(() => {
    if (visible) {
      fetchInstructions();
    }
  }, [visible]);

  const fetchInstructions = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/user/import-flashcards');
      if (response.ok) {
        const result = await response.json();
        setInstructions(result.data.instructions);
      }
    } catch (error) {
      console.error('Error fetching instructions:', error);
      Alert.alert('Error', 'Failed to load import instructions');
    } finally {
      setLoading(false);
    }
  };

  const handleFormatSelect = (format) => {
    setSelectedFormat(format);
    setCurrentStep(1);
  };

  const handleDataInput = (text) => {
    setImportData(text);
  };

  const previewImport = () => {
    if (!importData.trim()) {
      Alert.alert('Error', 'Please enter your flashcard data');
      return;
    }

    // Simple preview parsing - just show first few lines
    const lines = importData.split('\n').filter(line => line.trim()).slice(0, 3);
    const preview = lines.map((line, index) => {
      const separators = ['\t', '|', ';;', ' - ', ': '];
      let term = '', definition = '';
      
      for (const sep of separators) {
        if (line.includes(sep)) {
          const parts = line.split(sep);
          term = parts[0]?.trim() || '';
          definition = parts.slice(1).join(sep).trim() || '';
          break;
        }
      }
      
      if (!term && !definition) {
        term = line.trim();
        definition = 'Definition will be processed during import';
      }
      
      return { term, definition };
    });

    setPreviewData(preview);
    setCurrentStep(3);
  };

  const performImport = async () => {
    try {
      setImporting(true);
      
      const response = await fetch('/api/user/import-flashcards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          format: selectedFormat,
          data: importData,
          source: instructions[selectedFormat]?.name,
          track_preference: trackPreference || undefined,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setCurrentStep(4); // Move to completion step
        setTimeout(() => {
          onComplete?.(result.data);
        }, 2000);
      } else {
        Alert.alert('Import Failed', result.error || 'Failed to import flashcards');
      }
    } catch (error) {
      console.error('Error importing:', error);
      Alert.alert('Error', 'Failed to import flashcards');
    } finally {
      setImporting(false);
    }
  };

  const resetWizard = () => {
    setCurrentStep(0);
    setSelectedFormat(null);
    setImportData('');
    setTrackPreference('');
    setPreviewData(null);
  };

  const handleClose = () => {
    resetWizard();
    onClose?.();
  };

  const renderFormatSelection = () => {
    const formats = Object.entries(instructions);
    
    return (
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Text style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#1E293B',
          textAlign: 'center',
          marginBottom: 8,
        }}>
          Choose Your Flashcard App
        </Text>
        <Text style={{
          fontSize: 15,
          color: '#64748B',
          textAlign: 'center',
          marginBottom: 24,
        }}>
          Select where your flashcards are coming from
        </Text>

        {formats.map(([key, format]) => (
          <TouchableOpacity
            key={key}
            onPress={() => handleFormatSelect(key)}
            style={{
              backgroundColor: '#FFFFFF',
              padding: 20,
              borderRadius: 16,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: '#E2E8F0',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 24, marginRight: 12 }}>
                {format.icon}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 18,
                  fontWeight: '600',
                  color: '#1E293B',
                  marginBottom: 4,
                }}>
                  {format.name}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#64748B',
                }}>
                  {format.description}
                </Text>
              </View>
              <ChevronRight color="#94A3B8" size={20} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderInstructions = () => {
    const format = instructions[selectedFormat];
    if (!format) return null;

    return (
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <Text style={{ fontSize: 32, marginBottom: 8 }}>
            {format.icon}
          </Text>
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#1E293B',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            Import from {format.name}
          </Text>
          <Text style={{
            fontSize: 15,
            color: '#64748B',
            textAlign: 'center',
          }}>
            Follow these steps to export your flashcards
          </Text>
        </View>

        <View style={{
          backgroundColor: '#F8FAFC',
          padding: 20,
          borderRadius: 16,
          marginBottom: 20,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#1E293B',
            marginBottom: 12,
          }}>
            Export Steps:
          </Text>
          {format.steps.map((step, index) => (
            <View key={index} style={{
              flexDirection: 'row',
              marginBottom: 8,
              alignItems: 'flex-start',
            }}>
              <View style={{
                backgroundColor: '#4F46E5',
                width: 20,
                height: 20,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
                marginTop: 2,
              }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 12,
                  fontWeight: '600',
                }}>
                  {index + 1}
                </Text>
              </View>
              <Text style={{
                fontSize: 14,
                color: '#475569',
                lineHeight: 20,
                flex: 1,
              }}>
                {step}
              </Text>
            </View>
          ))}
        </View>

        {format.example && (
          <View style={{
            backgroundColor: '#EEF2FF',
            padding: 16,
            borderRadius: 12,
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#4F46E5',
              marginBottom: 8,
            }}>
              Example Format:
            </Text>
            <Text style={{
              fontSize: 12,
              color: '#6366F1',
              fontFamily: 'monospace',
              lineHeight: 18,
            }}>
              {format.example}
            </Text>
          </View>
        )}

        <TouchableOpacity
          onPress={() => setCurrentStep(2)}
          style={{
            backgroundColor: '#4F46E5',
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <Text style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
          }}>
            I'm Ready to Import
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  const renderDataInput = () => {
    return (
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Text style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#1E293B',
          textAlign: 'center',
          marginBottom: 8,
        }}>
          Paste Your Flashcards
        </Text>
        <Text style={{
          fontSize: 15,
          color: '#64748B',
          textAlign: 'center',
          marginBottom: 24,
        }}>
          Copy the exported data from {instructions[selectedFormat]?.name} and paste it below
        </Text>

        <View style={{
          backgroundColor: '#F8FAFC',
          borderRadius: 16,
          borderWidth: 2,
          borderColor: '#E2E8F0',
          marginBottom: 20,
        }}>
          <TextInput
            style={{
              padding: 16,
              fontSize: 14,
              color: '#1E293B',
              minHeight: 200,
              textAlignVertical: 'top',
            }}
            multiline
            placeholder={`Paste your ${instructions[selectedFormat]?.name} data here...\n\nExample:\nTerm 1\tDefinition 1\nTerm 2\tDefinition 2`}
            placeholderTextColor="#94A3B8"
            value={importData}
            onChangeText={handleDataInput}
          />
        </View>

        <TouchableOpacity
          onPress={previewImport}
          disabled={!importData.trim()}
          style={{
            backgroundColor: importData.trim() ? '#10B981' : '#94A3B8',
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 12,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          <Sparkles color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
          <Text style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
          }}>
            Preview Import
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  const renderPreview = () => {
    return (
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Text style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#1E293B',
          textAlign: 'center',
          marginBottom: 8,
        }}>
          Preview & Settings
        </Text>
        <Text style={{
          fontSize: 15,
          color: '#64748B',
          textAlign: 'center',
          marginBottom: 24,
        }}>
          Review your data and choose preferences
        </Text>

        {/* Track Preference */}
        <View style={{
          backgroundColor: '#F8FAFC',
          padding: 16,
          borderRadius: 12,
          marginBottom: 20,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#1E293B',
            marginBottom: 12,
          }}>
            Law Track (Optional)
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#64748B',
            marginBottom: 12,
          }}>
            Assign all imported cards to a specific track, or let AI auto-detect
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              onPress={() => setTrackPreference('')}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: !trackPreference ? '#4F46E5' : '#FFFFFF',
                borderWidth: 1,
                borderColor: !trackPreference ? '#4F46E5' : '#E2E8F0',
                marginRight: 8,
              }}
            >
              <Text style={{
                color: !trackPreference ? '#FFFFFF' : '#64748B',
                fontSize: 14,
                fontWeight: '600',
              }}>
                Auto-Detect
              </Text>
            </TouchableOpacity>
            {lawTracks.map((track) => (
              <TouchableOpacity
                key={track}
                onPress={() => setTrackPreference(track)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: trackPreference === track ? '#4F46E5' : '#FFFFFF',
                  borderWidth: 1,
                  borderColor: trackPreference === track ? '#4F46E5' : '#E2E8F0',
                  marginRight: 8,
                }}
              >
                <Text style={{
                  color: trackPreference === track ? '#FFFFFF' : '#64748B',
                  fontSize: 14,
                  fontWeight: '600',
                }}>
                  {track}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Preview Cards */}
        {previewData && (
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 16,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: '#E2E8F0',
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#1E293B',
              marginBottom: 12,
            }}>
              Preview (first 3 cards):
            </Text>
            {previewData.map((card, index) => (
              <View key={index} style={{
                backgroundColor: '#F8FAFC',
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
              }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#1E293B',
                  marginBottom: 4,
                }}>
                  {card.term}
                </Text>
                <Text style={{
                  fontSize: 13,
                  color: '#64748B',
                }}>
                  {card.definition}
                </Text>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          onPress={performImport}
          disabled={importing}
          style={{
            backgroundColor: importing ? '#94A3B8' : '#10B981',
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 12,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          {importing ? (
            <ActivityIndicator size="small" color="#FFFFFF" style={{ marginRight: 8 }} />
          ) : (
            <Upload color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
          )}
          <Text style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
          }}>
            {importing ? 'Importing...' : 'Import Flashcards'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  const renderComplete = () => {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <CheckCircle color="#10B981" size={64} style={{ marginBottom: 24 }} />
        <Text style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#1E293B',
          textAlign: 'center',
          marginBottom: 8,
        }}>
          Import Complete!
        </Text>
        <Text style={{
          fontSize: 15,
          color: '#64748B',
          textAlign: 'center',
          marginBottom: 24,
        }}>
          Your flashcards have been successfully imported and converted to study rules
        </Text>
        <TouchableOpacity
          onPress={handleClose}
          style={{
            backgroundColor: '#4F46E5',
            paddingVertical: 16,
            paddingHorizontal: 32,
            borderRadius: 12,
            alignItems: 'center',
          }}
        >
          <Text style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
          }}>
            Start Studying
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderStepContent = () => {
    if (loading) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={{ marginTop: 16, color: '#64748B' }}>Loading...</Text>
        </View>
      );
    }

    switch (currentStep) {
      case 0: return renderFormatSelection();
      case 1: return renderInstructions();
      case 2: return renderDataInput();
      case 3: return renderPreview();
      case 4: return renderComplete();
      default: return renderFormatSelection();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={{
        flex: 1,
        backgroundColor: '#FAFBFC',
        paddingTop: insets.top,
      }}>
        {/* Header */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 16,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E2E8F0',
        }}>
          {currentStep > 0 && currentStep < 4 ? (
            <TouchableOpacity
              onPress={() => setCurrentStep(currentStep - 1)}
              style={{ padding: 8 }}
            >
              <ChevronLeft color="#64748B" size={24} />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 40 }} />
          )}
          
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: '#1E293B',
          }}>
            {steps[currentStep]}
          </Text>
          
          <TouchableOpacity onPress={handleClose} style={{ padding: 8 }}>
            <X color="#64748B" size={24} />
          </TouchableOpacity>
        </View>

        {/* Progress Bar */}
        {currentStep < 4 && (
          <View style={{
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingVertical: 12,
            backgroundColor: '#FFFFFF',
          }}>
            {steps.slice(0, 4).map((step, index) => (
              <View key={index} style={{ flex: 1, marginRight: index < 3 ? 8 : 0 }}>
                <View style={{
                  height: 4,
                  backgroundColor: index <= currentStep ? '#4F46E5' : '#E2E8F0',
                  borderRadius: 2,
                }} />
              </View>
            ))}
          </View>
        )}

        {/* Content */}
        <View style={{ flex: 1, padding: 20 }}>
          {renderStepContent()}
        </View>
      </View>
    </Modal>
  );
};

export default ImportWizard;