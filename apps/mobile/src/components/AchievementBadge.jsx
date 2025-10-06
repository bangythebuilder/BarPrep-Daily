import React from 'react';
import { View, Text } from 'react-native';
import { Trophy, Target, Flame, BookOpen, Brain, Award } from 'lucide-react-native';

const AchievementBadge = ({ type, unlocked = false, size = 'medium' }) => {
  const badgeSize = size === 'small' ? 32 : size === 'large' ? 48 : 40;
  const iconSize = badgeSize * 0.5;

  const achievements = {
    'perfect_week': {
      icon: Trophy,
      title: 'Perfect Week',
      description: 'Complete 7 days in a row',
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
    'subject_master': {
      icon: Brain,
      title: 'Subject Master',
      description: 'Get 10 questions correct in one subject',
      color: '#8B5CF6',
      bgColor: '#F3E8FF',
    },
    'quiz_champion': {
      icon: Target,
      title: 'Quiz Champion',
      description: 'Score 90% or higher on a quiz',
      color: '#10B981',
      bgColor: '#DCFCE7',
    },
    'study_streak': {
      icon: Flame,
      title: 'Study Streak',
      description: 'Maintain a 30-day streak',
      color: '#EF4444',
      bgColor: '#FEE2E2',
    },
    'bookworm': {
      icon: BookOpen,
      title: 'Bookworm',
      description: 'Study 100 different rules',
      color: '#3B82F6',
      bgColor: '#DBEAFE',
    },
    'scholar': {
      icon: Award,
      title: 'Scholar',
      description: 'Reach partner level with Lex',
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
  };

  const achievement = achievements[type] || achievements.perfect_week;
  const IconComponent = achievement.icon;

  return (
    <View style={{
      alignItems: 'center',
      opacity: unlocked ? 1 : 0.4,
    }}>
      <View style={{
        width: badgeSize,
        height: badgeSize,
        borderRadius: badgeSize / 2,
        backgroundColor: unlocked ? achievement.bgColor : '#F1F5F9',
        borderWidth: 2,
        borderColor: unlocked ? achievement.color : '#E2E8F0',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <IconComponent
          color={unlocked ? achievement.color : '#94A3B8'}
          size={iconSize}
        />
      </View>
      {size !== 'small' && (
        <Text style={{
          fontSize: 10,
          fontWeight: '600',
          color: unlocked ? '#1E293B' : '#94A3B8',
          marginTop: 4,
          textAlign: 'center',
          maxWidth: 60,
        }}>
          {achievement.title}
        </Text>
      )}
    </View>
  );
};

export default AchievementBadge;