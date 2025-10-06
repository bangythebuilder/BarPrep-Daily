import { useState, useEffect, useCallback } from 'react';
import { useUser } from './useUser';

export const usePremiumStatus = () => {
  const { user, loading: userLoading } = useUser();
  const [premiumStatus, setPremiumStatus] = useState({
    isPremium: false,
    hasLifetimeAccess: false,
    isInTrial: false,
    trialDaysLeft: 0,
    trialEndDate: null,
    loading: true,
    lastUpdated: null
  });

  const fetchPremiumStatus = useCallback(async () => {
    if (!user?.id) {
      setPremiumStatus(prev => ({ ...prev, loading: false }));
      return;
    }

    try {
      const response = await fetch('/api/user/premium-status');
      
      if (!response.ok) {
        throw new Error('Failed to fetch premium status');
      }

      const { success, data } = await response.json();
      
      if (success) {
        setPremiumStatus({
          isPremium: data.isPremium,
          hasLifetimeAccess: data.hasLifetimeAccess,
          isInTrial: data.trialStatus?.isInTrial || false,
          trialDaysLeft: data.trialStatus?.daysLeft || 0,
          trialEndDate: data.trialStatus?.trialEndDate ? new Date(data.trialStatus.trialEndDate) : null,
          loading: false,
          lastUpdated: new Date(data.lastUpdated)
        });
      } else {
        throw new Error(data.error || 'Failed to fetch premium status');
      }
    } catch (error) {
      console.error('Error fetching premium status:', error);
      setPremiumStatus(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
    }
  }, [user?.id]);

  // Fetch premium status when user changes
  useEffect(() => {
    if (user && !userLoading) {
      fetchPremiumStatus();
    } else if (!user) {
      setPremiumStatus({
        isPremium: false,
        hasLifetimeAccess: false,
        isInTrial: false,
        trialDaysLeft: 0,
        trialEndDate: null,
        loading: false,
        lastUpdated: null
      });
    }
  }, [user, userLoading, fetchPremiumStatus]);

  // Refresh premium status
  const refreshPremiumStatus = useCallback(() => {
    fetchPremiumStatus();
  }, [fetchPremiumStatus]);

  // Check if user has access to premium features
  const hasPremiumAccess = useCallback(() => {
    return premiumStatus.isPremium || premiumStatus.hasLifetimeAccess || premiumStatus.isInTrial;
  }, [premiumStatus]);

  // Check if trial is expired
  const isTrialExpired = useCallback(() => {
    if (!premiumStatus.isInTrial || !premiumStatus.trialEndDate) {
      return false;
    }
    return new Date() > premiumStatus.trialEndDate;
  }, [premiumStatus]);

  return {
    ...premiumStatus,
    refreshPremiumStatus,
    hasPremiumAccess: hasPremiumAccess(),
    isTrialExpired: isTrialExpired(),
  };
};

export default usePremiumStatus;

