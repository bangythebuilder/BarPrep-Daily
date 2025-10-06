import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  Mail, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle,
  Send
} from 'lucide-react-native';

export default function ContactScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [emailValidation, setEmailValidation] = useState(null);
  const [validatingEmail, setValidatingEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validateEmailDebounced = async (emailAddress) => {
    if (!emailAddress || emailAddress.length < 3) {
      setEmailValidation(null);
      return;
    }

    setValidatingEmail(true);
    try {
      const response = await fetch('/api/validate-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailAddress, type: 'general' })
      });

      if (!response.ok) {
        throw new Error('Validation failed');
      }

      const result = await response.json();
      setEmailValidation(result.data);
    } catch (error) {
      console.error('Email validation error:', error);
      setEmailValidation({ valid: false, reason: 'Could not validate email' });
    } finally {
      setValidatingEmail(false);
    }
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    // Debounce email validation
    setTimeout(() => validateEmailDebounced(text), 500);
  };

  const handleSubmit = async () => {
    if (!email.trim() || !subject.trim() || !message.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    if (emailValidation && !emailValidation.valid) {
      Alert.alert('Invalid Email', emailValidation.reason);
      return;
    }

    setSubmitting(true);
    try {
      // Simulate API call - in real app this would send the contact form
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Message Sent!', 
        'Thank you for contacting us. We\'ll get back to you soon.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const canSubmit = email.trim() && subject.trim() && message.trim() && 
                   (!emailValidation || emailValidation.valid);

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <StatusBar style="dark" />
      
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB'
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity 
              onPress={() => router.back()}
              style={{ marginRight: 16 }}
            >
              <ArrowLeft color="#1F2937" size={24} />
            </TouchableOpacity>
            
            <View style={{ flex: 1 }}>
              <Text style={{ 
                fontSize: 20, 
                fontWeight: '700', 
                color: '#1F2937' 
              }}>
                Contact Support
              </Text>
              <Text style={{ 
                fontSize: 14, 
                color: '#6B7280', 
                marginTop: 2 
              }}>
                Get help with BarPrep Daily
              </Text>
            </View>
          </View>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ 
            padding: 20,
            paddingBottom: insets.bottom + 20 
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Email Field */}
          <View style={{ marginBottom: 24 }}>
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              marginBottom: 8 
            }}>
              <Mail color="#6B7280" size={16} />
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '600', 
                color: '#1F2937',
                marginLeft: 8
              }}>
                Email Address
              </Text>
            </View>
            
            <View style={{ position: 'relative' }}>
              <TextInput
                value={email}
                onChangeText={handleEmailChange}
                placeholder="your.email@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderWidth: 2,
                  borderColor: emailValidation?.valid === true ? '#10B981' : 
                             emailValidation?.valid === false ? '#EF4444' : '#E5E7EB',
                  borderRadius: 12,
                  padding: 16,
                  fontSize: 16,
                  color: '#1F2937',
                  paddingRight: 50
                }}
              />
              
              {/* Validation icon */}
              <View style={{ position: 'absolute', right: 16, top: 16 }}>
                {validatingEmail ? (
                  <View style={{ 
                    width: 20, 
                    height: 20, 
                    backgroundColor: '#E5E7EB', 
                    borderRadius: 10 
                  }} />
                ) : emailValidation?.valid === true ? (
                  <CheckCircle color="#10B981" size={20} />
                ) : emailValidation?.valid === false ? (
                  <AlertCircle color="#EF4444" size={20} />
                ) : null}
              </View>
            </View>

            {/* Validation message */}
            {emailValidation && (
              <View style={{
                marginTop: 8,
                padding: 12,
                borderRadius: 8,
                backgroundColor: emailValidation.valid ? '#F0FDF4' : '#FEF2F2'
              }}>
                <Text style={{
                  fontSize: 14,
                  color: emailValidation.valid ? '#059669' : '#DC2626',
                  lineHeight: 20
                }}>
                  {emailValidation.reason}
                </Text>
                {emailValidation.warning && (
                  <Text style={{ fontSize: 12, color: '#D97706', marginTop: 4 }}>
                    {emailValidation.warning}
                  </Text>
                )}
              </View>
            )}
          </View>

          {/* Subject Field */}
          <View style={{ marginBottom: 24 }}>
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              marginBottom: 8 
            }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '600', 
                color: '#1F2937' 
              }}>
                Subject
              </Text>
            </View>
            
            <TextInput
              value={subject}
              onChangeText={setSubject}
              placeholder="What can we help you with?"
              style={{
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 12,
                padding: 16,
                fontSize: 16,
                color: '#1F2937'
              }}
            />
          </View>

          {/* Message Field */}
          <View style={{ marginBottom: 32 }}>
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              marginBottom: 8 
            }}>
              <MessageSquare color="#6B7280" size={16} />
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '600', 
                color: '#1F2937',
                marginLeft: 8
              }}>
                Message
              </Text>
            </View>
            
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Please describe your question or issue in detail..."
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              style={{
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 12,
                padding: 16,
                fontSize: 16,
                color: '#1F2937',
                minHeight: 120
              }}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!canSubmit || submitting}
            style={{
              backgroundColor: canSubmit && !submitting ? '#3B82F6' : '#D1D5DB',
              paddingVertical: 16,
              paddingHorizontal: 24,
              borderRadius: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: canSubmit && !submitting ? '#3B82F6' : 'transparent',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Send color="#FFFFFF" size={18} />
            <Text style={{
              color: '#FFFFFF',
              fontSize: 16,
              fontWeight: '600',
              marginLeft: 8
            }}>
              {submitting ? 'Sending...' : 'Send Message'}
            </Text>
          </TouchableOpacity>

          {/* Help Text */}
          <View style={{
            backgroundColor: '#F8FAFC',
            borderRadius: 12,
            padding: 16,
            marginTop: 24,
            borderWidth: 1,
            borderColor: '#E2E8F0'
          }}>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: '600', 
              color: '#475569',
              marginBottom: 8
            }}>
              💡 Common Questions:
            </Text>
            <Text style={{ fontSize: 14, color: '#64748B', lineHeight: 20 }}>
              • Trouble accessing daily rules{'\n'}
              • Questions about premium features{'\n'}
              • Technical issues with the app{'\n'}
              • Study schedule and streak problems{'\n'}
              • Account and settings help
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}