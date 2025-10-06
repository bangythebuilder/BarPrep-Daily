/**
 * Email validation utility using EMAIL_CHECK_2 integration
 */

export async function validateEmail(email) {
  try {
    if (!email || typeof email !== "string") {
      return {
        valid: false,
        reason: "Email is required",
        details: null,
      };
    }

    // Basic format check first
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        valid: false,
        reason: "Invalid email format",
        details: null,
      };
    }

    // Check if it's an educational domain - be more lenient with .edu addresses
    const isEducationalDomain = /\.(edu|ac\.|university|college)/i.test(email);

    try {
      // Call EMAIL_CHECK_2 integration
      const response = await fetch(
        `/integrations/email-check-2/v1/email/verify?email=${encodeURIComponent(email)}`,
      );

      if (!response.ok) {
        console.error(
          "Email validation API error:",
          response.status,
          response.statusText,
        );
        // Fall back to basic validation if API fails
        return {
          valid: true,
          reason: isEducationalDomain
            ? "Educational email accepted (validation service unavailable)"
            : "Could not verify email deliverability, but format is valid",
          details: null,
        };
      }

      const result = await response.json();

      // For educational domains, be much more lenient
      if (isEducationalDomain) {
        // Accept edu emails even if they show as undeliverable (common with university systems)
        if (result.status === "undeliverable" || result.status === "risky") {
          return {
            valid: true,
            reason: "Educational email accepted",
            details: result,
            warning:
              "University email systems may show delivery warnings - this is normal",
          };
        }
      }

      // Check if email is deliverable and not disposable
      const isDeliverable = result.status === "deliverable";
      const isRisky = result.status === "risky";
      const isDisposable = result.domain?.disposable === "yes";
      const isRoleAccount = result.role === "yes";

      // Accept risky emails with a warning instead of blocking them
      if (isRisky && !isEducationalDomain) {
        return {
          valid: true,
          reason: "Email accepted with delivery uncertainty",
          details: result,
          warning:
            "This email may have delivery issues, but we'll let you proceed",
        };
      }

      if (!isDeliverable && !isEducationalDomain && !isRisky) {
        return {
          valid: false,
          reason: "Email address cannot receive messages",
          details: result,
        };
      }

      if (isDisposable) {
        return {
          valid: false,
          reason:
            "Please use a permanent email address (no temporary/disposable emails)",
          details: result,
        };
      }

      // Be more lenient with role accounts for educational domains
      if (isRoleAccount && !isEducationalDomain) {
        return {
          valid: true,
          reason: "Role account accepted",
          details: result,
          warning: "Consider using a personal email for better delivery",
        };
      }

      return {
        valid: true,
        reason: isEducationalDomain
          ? "Educational email verified"
          : "Email is valid and deliverable",
        details: result,
      };
    } catch (apiError) {
      console.error("Email validation API error:", apiError);
      // Always fall back gracefully - don't block users
      return {
        valid: true,
        reason: isEducationalDomain
          ? "Educational email accepted (verification service unavailable)"
          : "Could not verify email, but format appears valid",
        details: null,
        warning: "Unable to verify delivery - we'll trust you on this one!",
      };
    }
  } catch (error) {
    console.error("Email validation error:", error);
    // Graceful fallback - don't block user if validation service fails
    const isEducationalDomain = /\.(edu|ac\.|university|college)/i.test(email);
    return {
      valid: true,
      reason: isEducationalDomain
        ? "Educational email accepted"
        : "Could not verify email, but format appears valid",
      details: null,
    };
  }
}

export async function validateEmailForRegistration(email) {
  const result = await validateEmail(email);

  // For registration, we're more strict about email quality
  if (!result.valid) {
    return result;
  }

  // Additional checks for registration
  if (result.details) {
    const { domain } = result.details;

    // Warn about free email providers for professional use
    if (domain?.free === "yes") {
      return {
        valid: true,
        reason:
          "Valid email (note: consider using a professional email for bar exam communications)",
        details: result.details,
        warning: "Free email provider detected",
      };
    }
  }

  return result;
}
