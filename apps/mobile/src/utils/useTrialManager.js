import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import useUser from '@/utils/auth/useUser';
import { usePremiumStatus } from '@/utils/auth/usePremiumStatus';

const STORAGE_KEYS = {
  RULES_VIEWED: 'rulesViewedCount',
  TRIAL_SHOWN: 'trialPageShown',
  PREMIUM_STATUS: 'isPremium',
  TRIAL_ACTIVE: 'isTrialActive',
  TRIAL_START: 'trialStartDate',
  TRIAL_END: 'trialEndDate',
  LIFETIME_ACCESS: 'hasLifetimeAccess',
  ONBOARDING_COMPLETE: 'onboardingComplete',
};

const TRIAL_TRIGGERS = {
  AFTER_ONBOARDING: 'after_onboarding',
  THREE_RULES_VIEWED: 'three_rules_viewed',
  PREMIUM_FEATURE_ACCESS: 'premium_feature_access',
  WEEKEND_DRILL: 'weekend_drill',
  RESEARCH_ACCESS: 'research_access',
  BAR_EXAM_QUESTIONS: 'bar_exam_questions',
};

export const useTrialManager = () => {
  const router = useRouter();
  const { data: user, loading: userLoading } = useUser();
  const premiumStatus = usePremiumStatus();
  const [trialState, setTrialState] = useState({
    isPremium: false,
    isTrialActive: false,
    hasLifetimeAccess: false,
    trialEndDate: null,
    rulesViewedCount: 0,
    isLoading: true,
  });

  // Initialize trial state from storage
  useEffect(() => {
    const initializeTrialState = async () => {
      try {
        const [
          isPremium,
          isTrialActive,
          hasLifetimeAccess,
          trialEndDate,
          rulesViewedCount,
        ] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.PREMIUM_STATUS),
          AsyncStorage.getItem(STORAGE_KEYS.TRIAL_ACTIVE),
          AsyncStorage.getItem(STORAGE_KEYS.LIFETIME_ACCESS),
          AsyncStorage.getItem(STORAGE_KEYS.TRIAL_END),
          AsyncStorage.getItem(STORAGE_KEYS.RULES_VIEWED),
        ]);

        // Check if trial has expired
        let trialExpired = false;
        if (isTrialActive === 'true' && trialEndDate) {
          const endDate = new Date(trialEndDate);
          const now = new Date();
          trialExpired = now > endDate;
          
          if (trialExpired) {
            // Clear trial status if expired
            await AsyncStorage.multiSet([
              [STORAGE_KEYS.TRIAL_ACTIVE, 'false'],
              [STORAGE_KEYS.PREMIUM_STATUS, 'false'],
            ]);
          }
        }

        setTrialState({
          isPremium: premiumStatus.isPremium || (isPremium === 'true' || hasLifetimeAccess === 'true') && !trialExpired,
          isTrialActive: premiumStatus.isInTrial || (isTrialActive === 'true' && !trialExpired),
          hasLifetimeAccess: premiumStatus.hasLifetimeAccess || hasLifetimeAccess === 'true',
          trialEndDate: premiumStatus.trialEndDate || (trialEndDate ? new Date(trialEndDate) : null),
          rulesViewedCount: parseInt(rulesViewedCount || '0'),
          isLoading: false,
        });
      } catch (error) {
        console.error('Error initializing trial state:', error);
        setTrialState(prev => ({ ...prev, isLoading: false }));
      }
    };

    if (!userLoading) {
      initializeTrialState();
    }
  }, [userLoading]);

  // Check if user should see trial page
  const shouldShowTrial = useCallback(async (trigger) => {
    if (trialState.isPremium || trialState.hasLifetimeAccess) {
      return false;
    }

    // Check if user is authenticated
    if (!user) {
      return false;
    }

    try {
      const trialShown = await AsyncStorage.getItem(STORAGE_KEYS.TRIAL_SHOWN);
      
      // If trial page has already been shown and dismissed, don't show again for some triggers
      if (trialShown === 'true' && trigger !== TRIAL_TRIGGERS.PREMIUM_FEATURE_ACCESS) {
        return false;
      }

      switch (trigger) {
        case TRIAL_TRIGGERS.AFTER_ONBOARDING:
          const onboardingComplete = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
          return onboardingComplete === 'true';

        case TRIAL_TRIGGERS.THREE_RULES_VIEWED:
          return trialState.rulesViewedCount >= 3;

        case TRIAL_TRIGGERS.PREMIUM_FEATURE_ACCESS:
        case TRIAL_TRIGGERS.WEEKEND_DRILL:
        case TRIAL_TRIGGERS.RESEARCH_ACCESS:
        case TRIAL_TRIGGERS.BAR_EXAM_QUESTIONS:
          return true; // Always show for premium feature access

        default:
          return false;
      }
    } catch (error) {
      console.error('Error checking trial visibility:', error);
      return false;
    }
  }, [trialState, user]);

  // Show trial page
  const showTrialPage = useCallback(async (trigger) => {
    const should = await shouldShowTrial(trigger);
    if (should) {
      router.push('/trial');
      await AsyncStorage.setItem(STORAGE_KEYS.TRIAL_SHOWN, 'true');
      return true;
    }
    return false;
  }, [shouldShowTrial, router]);

  // Check premium access
  const checkPremiumAccess = useCallback(async (feature) => {
    if (trialState.isPremium || trialState.hasLifetimeAccess) {
      return true;
    }

    // Show trial page for premium features
    const shown = await showTrialPage(TRIAL_TRIGGERS.PREMIUM_FEATURE_ACCESS);
    return false; // Block access
  }, [trialState, showTrialPage]);

  // Increment rules viewed counter
  const incrementRulesViewed = useCallback(async () => {
    if (trialState.isPremium) {
      return; // Don't count for premium users
    }

    const newCount = trialState.rulesViewedCount + 1;
    setTrialState(prev => ({ ...prev, rulesViewedCount: newCount }));
    
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.RULES_VIEWED, newCount.toString());
      
      // Check if should show trial after 3 rules
      if (newCount >= 3) {
        setTimeout(() => {
          showTrialPage(TRIAL_TRIGGERS.THREE_RULES_VIEWED);
        }, 1000); // Small delay to let user finish reading current rule
      }
    } catch (error) {
      console.error('Error incrementing rules viewed:', error);
    }
  }, [trialState, showTrialPage]);

  // Update premium status (called after successful trial/purchase)
  const updatePremiumStatus = useCallback(async (premiumData) => {
    try {
      // Update local storage for offline access
      const updates = [
        [STORAGE_KEYS.PREMIUM_STATUS, 'true'],
      ];

      if (premiumData.isTrialActive) {
        updates.push([STORAGE_KEYS.TRIAL_ACTIVE, 'true']);
        updates.push([STORAGE_KEYS.TRIAL_END, premiumData.trialEndDate]);
      }

      if (premiumData.hasLifetimeAccess) {
        updates.push([STORAGE_KEYS.LIFETIME_ACCESS, 'true']);
      }

      await AsyncStorage.multiSet(updates);

      // Refresh premium status from API to ensure sync
      premiumStatus.refreshPremiumStatus();

      setTrialState(prev => ({
        ...prev,
        isPremium: true,
        isTrialActive: premiumData.isTrialActive || false,
        hasLifetimeAccess: premiumData.hasLifetimeAccess || false,
        trialEndDate: premiumData.trialEndDate ? new Date(premiumData.trialEndDate) : null,
      }));
    } catch (error) {
      console.error('Error updating premium status:', error);
    }
  }, [premiumStatus]);

  // Get trial days remaining
  const getTrialDaysRemaining = useCallback(() => {
    if (!trialState.isTrialActive || !trialState.trialEndDate) {
      return 0;
    }

    const now = new Date();
    const endDate = new Date(trialState.trialEndDate);
    const diffTime = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  }, [trialState]);

  // Reset trial state (for testing/debugging)
  const resetTrialState = useCallback(async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.PREMIUM_STATUS,
        STORAGE_KEYS.TRIAL_ACTIVE,
        STORAGE_KEYS.TRIAL_START,
        STORAGE_KEYS.TRIAL_END,
        STORAGE_KEYS.LIFETIME_ACCESS,
        STORAGE_KEYS.RULES_VIEWED,
        STORAGE_KEYS.TRIAL_SHOWN,
      ]);

      setTrialState({
        isPremium: false,
        isTrialActive: false,
        hasLifetimeAccess: false,
        trialEndDate: null,
        rulesViewedCount: 0,
        isLoading: false,
      });
    } catch (error) {
      console.error('Error resetting trial state:', error);
    }
  }, []);

  return {
    ...trialState,
    shouldShowTrial,
    showTrialPage,
    checkPremiumAccess,
    incrementRulesViewed,
    updatePremiumStatus,
    getTrialDaysRemaining,
    resetTrialState,
    TRIAL_TRIGGERS,
  };
};

export default useTrialManager;