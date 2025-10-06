import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { action, origin } = await request.json();
    
    // For now, we'll simulate Stripe integration
    // In a real implementation, you would integrate with Stripe SDK

    if (action === 'start_trial') {
      // Check if user already had a trial
      const existingSubscription = await sql`
        SELECT * FROM subscriptions 
        WHERE user_id = ${session.user.id} 
        AND (status = 'trial' OR status = 'lifetime' OR status = 'active')
      `;

      if (existingSubscription.length > 0) {
        return Response.json({ 
          error: "You have already used your free trial or have an active subscription" 
        }, { status: 400 });
      }

      // Create trial subscription
      const trialEnd = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
      
      const trialSubscription = await sql`
        INSERT INTO subscriptions (
          user_id, 
          status, 
          subscription_type,
          trial_start_date,
          trial_end_date,
          current_period_end
        )
        VALUES (
          ${session.user.id}, 
          'trial', 
          'trial',
          NOW(),
          ${trialEnd},
          ${trialEnd}
        )
        RETURNING *
      `;

      // Update user settings to premium
      await sql`
        UPDATE user_settings 
        SET is_premium = true
        WHERE user_id = ${session.user.id}
      `;

      return Response.json({ 
        success: true, 
        action: 'trial_started',
        subscription: trialSubscription[0],
        trialEndDate: trialEnd.toISOString(),
        message: "7-day free trial activated! Enjoy full access to all premium features."
      });
    }

    if (action === 'create_lifetime_checkout') {
      // In a real implementation, this would create a Stripe checkout session
      // For now, we'll return a mock checkout URL
      
      const checkoutSession = {
        id: `cs_test_${Date.now()}`,
        url: `${origin}/api/stripe-checkout/simulate-payment?session_id=cs_test_${Date.now()}&user_id=${session.user.id}`,
        amount: 9900, // $99.00 in cents
        currency: 'usd',
        payment_method_types: ['card'],
        mode: 'payment', // one-time payment
        success_url: `${origin}/?payment=success`,
        cancel_url: `${origin}/?payment=cancelled`
      };

      return Response.json({ 
        success: true, 
        checkoutUrl: checkoutSession.url,
        sessionId: checkoutSession.id 
      });
    }

    return Response.json({ error: "Invalid action" }, { status: 400 });

  } catch (error) {
    console.error("Checkout error:", error);
    return Response.json({ error: "Failed to process checkout" }, { status: 500 });
  }
}

// Simulate payment completion (in real app, this would be handled by Stripe webhooks)
export async function GET(request) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get('session_id');
  const userId = url.searchParams.get('user_id');

  if (!sessionId || !userId) {
    return Response.redirect(`${url.origin}/?payment=error`);
  }

  try {
    // Simulate successful payment
    const lifetimePurchaseDate = new Date();
    
    // Update or create subscription
    const existingSubscription = await sql`
      SELECT * FROM subscriptions 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
      LIMIT 1
    `;

    let lifetimeSubscription;
    if (existingSubscription.length > 0) {
      lifetimeSubscription = await sql`
        UPDATE subscriptions 
        SET 
          status = 'lifetime', 
          subscription_type = 'lifetime',
          stripe_subscription_id = ${sessionId},
          lifetime_purchase_date = ${lifetimePurchaseDate},
          current_period_end = ${new Date('2099-12-31')}
        WHERE user_id = ${userId} AND id = ${existingSubscription[0].id}
        RETURNING *
      `;
    } else {
      lifetimeSubscription = await sql`
        INSERT INTO subscriptions (
          user_id, 
          stripe_subscription_id, 
          status, 
          subscription_type,
          lifetime_purchase_date,
          current_period_end
        )
        VALUES (
          ${userId}, 
          ${sessionId}, 
          'lifetime', 
          'lifetime',
          ${lifetimePurchaseDate},
          ${new Date('2099-12-31')}
        )
        RETURNING *
      `;
    }

    // Update user settings
    await sql`
      UPDATE user_settings 
      SET is_premium = true
      WHERE user_id = ${userId}
    `;

    // Redirect to success page
    return Response.redirect(`${url.origin}/?payment=success&type=lifetime`);

  } catch (error) {
    console.error("Payment simulation error:", error);
    return Response.redirect(`${url.origin}/?payment=error`);
  }
}