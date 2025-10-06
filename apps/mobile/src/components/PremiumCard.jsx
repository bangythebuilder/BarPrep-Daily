import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Crown, Star, Zap, TrendingUp, Target, Brain } from 'lucide-react-native';

const PremiumCard = ({ onUpgrade, compact = false }) => {
  const premiumFeatures = [
    { icon: TrendingUp, text: 'Advanced Analytics & Weak Area Focus' },
    { icon: Target, text: 'Unlimited Practice Tests' },
    { icon: Brain, text: 'Personalized Study Plans' },
    { icon: Zap, text: 'Weekend Drill Sessions' },
    { icon: Star, text: 'Priority Support' },
  ];

  if (compact) {
    return (
      <View style={{
        backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
      }}>
        <View style={{
          backgroundColor: '#4F46E5',
          borderRadius: 12,
          padding: 16,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Crown color="#FEF3C7" size={20} style={{ marginRight: 8 }} />
            <Text style={{
              color: '#FFFFFF',
              fontSize: 16,
              fontWeight: '700',
            }}>
              Unlock Premium Features
            </Text>
          </View>
          <Text style={{
            color: '#E2E8F0',
            fontSize: 13,
            marginBottom: 12,
            lineHeight: 18,
          }}>
            Get unlimited practice tests, advanced analytics, and personalized study plans.
          </Text>
          <TouchableOpacity
            onPress={onUpgrade}
            style={{
              backgroundColor: '#FFFFFF',
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 8,
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: '#4F46E5',
              fontSize: 14,
              fontWeight: '600',
            }}>
              Start Free Trial
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 24,
      padding: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 6,
      borderWidth: 2,
      borderColor: '#F59E0B',
    }}>
      {/* Header */}
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <View style={{
          backgroundColor: '#FEF3C7',
          padding: 12,
          borderRadius: 20,
          marginBottom: 12,
        }}>
          <Crown color="#F59E0B" size={32} />
        </View>
        <Text style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#1E293B',
          marginBottom: 4,
        }}>
          BarPrep Premium
        </Text>
        <Text style={{
          fontSize: 14,
          color: '#64748B',
          textAlign: 'center',
        }}>
          Supercharge your bar exam preparation
        </Text>
      </View>

      {/* Features */}
      <View style={{ marginBottom: 24 }}>
        {premiumFeatures.map((feature, index) => (
          <View key={index} style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
          }}>
            <View style={{
              backgroundColor: '#DCFCE7',
              padding: 6,
              borderRadius: 8,
              marginRight: 12,
            }}>
              <feature.icon color="#10B981" size={16} />
            </View>
            <Text style={{
              fontSize: 14,
              color: '#475569',
              flex: 1,
            }}>
              {feature.text}
            </Text>
          </View>
        ))}
      </View>

      {/* Pricing */}
      <View style={{
        backgroundColor: '#F8FAFC',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'center' }}>
          <Text style={{
            fontSize: 32,
            fontWeight: '700',
            color: '#1E293B',
          }}>
            $9.99
          </Text>
          <Text style={{
            fontSize: 16,
            color: '#64748B',
            marginLeft: 4,
          }}>
            /month
          </Text>
        </View>
        <Text style={{
          fontSize: 12,
          color: '#64748B',
          textAlign: 'center',
          marginTop: 4,
        }}>
          or $79.99/year (save 33%)
        </Text>
      </View>

      {/* CTA Button */}
      <TouchableOpacity
        onPress={onUpgrade}
        style={{
          backgroundColor: '#4F46E5',
          paddingVertical: 16,
          paddingHorizontal: 24,
          borderRadius: 16,
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text style={{
          color: '#FFFFFF',
          fontSize: 16,
          fontWeight: '600',
        }}>
          Start 7-Day Free Trial
        </Text>
      </TouchableOpacity>

      <Text style={{
        fontSize: 11,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 16,
      }}>
        Cancel anytime. No commitment required.
      </Text>
    </View>
  );
};

export default PremiumCard;