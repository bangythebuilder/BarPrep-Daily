import { useCallback } from "react";
import { signIn, signOut } from "@auth/create/react";

function useAuth() {
  const callbackUrl =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("callbackUrl")
      : null;

  const signInWithCredentials = useCallback(
    (options) => {
      return signIn("credentials-signin", {
        ...options,
        callbackUrl: callbackUrl ?? options.callbackUrl,
      });
    },
    [callbackUrl],
  );

  const signUpWithCredentials = useCallback(
    (options) => {
      return signIn("credentials-signup", {
        ...options,
        callbackUrl: callbackUrl ?? options.callbackUrl,
      });
    },
    [callbackUrl],
  );

  const signInWithGoogle = useCallback(
    (options) => {
      return signIn("google", {
        ...options,
        callbackUrl: callbackUrl ?? options.callbackUrl,
      });
    },
    [callbackUrl],
  );

  const signInWithApple = useCallback(
    (options) => {
      return signIn("apple", {
        ...options,
        callbackUrl: callbackUrl ?? options.callbackUrl,
      });
    },
    [callbackUrl],
  );

  const signInWithProvider = useCallback(
    (provider, options = {}) => {
      return signIn(provider, {
        ...options,
        callbackUrl: callbackUrl ?? options.callbackUrl,
      });
    },
    [callbackUrl],
  );

  const signInWithFacebook = useCallback((options) => {
    return signIn("facebook", options);
  }, []);
  const signInWithTwitter = useCallback((options) => {
    return signIn("twitter", options);
  }, []);

  return {
    signInWithCredentials,
    signUpWithCredentials,
    signInWithGoogle,
    signInWithApple,
    signInWithProvider,
    signInWithFacebook,
    signInWithTwitter,
    signOut,
  };
}

export default useAuth;
