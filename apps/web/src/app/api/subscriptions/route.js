import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const subscription = await sql`
      SELECT * FROM subscriptions 
      WHERE user_id = ${session.user.id} 
      ORDER BY created_at DESC 
      LIMIT 1
    `;

    const currentSub = subscription[0];

    // Check trial status
    let trialStatus = null;
    if (currentSub) {
      const now = new Date();
      const createdDate = new Date(currentSub.created_at);
      const trialEndDate = new Date(
        createdDate.getTime() + 7 * 24 * 60 * 60 * 1000,
      ); // 7 days

      if (currentSub.status === "trial" && now < trialEndDate) {
        const daysLeft = Math.ceil(
          (trialEndDate - now) / (1000 * 60 * 60 * 24),
        );
        trialStatus = {
          isInTrial: true,
          daysLeft: daysLeft,
          trialEndDate: trialEndDate.toISOString(),
        };
      } else if (currentSub.status === "trial" && now >= trialEndDate) {
        trialStatus = {
          isInTrial: false,
          trialExpired: true,
          trialEndDate: trialEndDate.toISOString(),
        };
      }
    }

    return Response.json({
      subscription: currentSub || null,
      isPremium:
        currentSub?.status === "active" || currentSub?.status === "lifetime",
      trialStatus: trialStatus,
      hasLifetimeAccess: currentSub?.status === "lifetime",
    });
  } catch (error) {
    console.error("Error fetching subscription:", error);
    return Response.json(
      { error: "Failed to fetch subscription" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { action, stripeSubscriptionId, stripePaymentId, status } =
      await request.json();

    // Handle starting free trial
    if (action === "start_trial") {
      // Check if user already had a trial
      const existingTrial = await sql`
        SELECT * FROM subscriptions 
        WHERE user_id = ${session.user.id} 
        AND (status = 'trial' OR status = 'lifetime' OR status = 'active')
      `;

      if (existingTrial.length > 0) {
        return Response.json(
          { error: "Trial already used or user already has access" },
          { status: 400 },
        );
      }

      const trialSubscription = await sql`
        INSERT INTO subscriptions (user_id, status, current_period_end)
        VALUES (${session.user.id}, 'trial', ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)})
        RETURNING *
      `;

      // Update user settings
      await sql`
        UPDATE user_settings 
        SET is_premium = true
        WHERE user_id = ${session.user.id}
      `;

      return Response.json({
        success: true,
        subscription: trialSubscription[0],
        action: "trial_started",
      });
    }

    // Handle lifetime purchase
    if (action === "lifetime_purchase") {
      if (!stripePaymentId) {
        return Response.json(
          { error: "Stripe payment ID is required for lifetime purchase" },
          { status: 400 },
        );
      }

      // Update existing subscription to lifetime or create new one
      const existing = await sql`
        SELECT * FROM subscriptions 
        WHERE user_id = ${session.user.id}
        ORDER BY created_at DESC
        LIMIT 1
      `;

      let lifetimeSubscription;
      if (existing.length > 0) {
        lifetimeSubscription = await sql`
          UPDATE subscriptions 
          SET status = 'lifetime', 
              stripe_subscription_id = ${stripePaymentId},
              current_period_end = ${new Date("2099-12-31")} -- Far future date for lifetime
          WHERE user_id = ${session.user.id} AND id = ${existing[0].id}
          RETURNING *
        `;
      } else {
        lifetimeSubscription = await sql`
          INSERT INTO subscriptions (user_id, stripe_subscription_id, status, current_period_end)
          VALUES (${session.user.id}, ${stripePaymentId}, 'lifetime', ${new Date("2099-12-31")})
          RETURNING *
        `;
      }

      // Update user settings
      await sql`
        UPDATE user_settings 
        SET is_premium = true
        WHERE user_id = ${session.user.id}
      `;

      return Response.json({
        success: true,
        subscription: lifetimeSubscription[0],
        action: "lifetime_activated",
      });
    }

    // Handle subscription status updates (for webhooks)
    if (stripeSubscriptionId || stripePaymentId) {
      const existing = await sql`
        SELECT * FROM subscriptions 
        WHERE user_id = ${session.user.id} 
        AND (stripe_subscription_id = ${stripeSubscriptionId || stripePaymentId})
      `;

      if (existing.length > 0) {
        const updated = await sql`
          UPDATE subscriptions 
          SET status = ${status}
          WHERE user_id = ${session.user.id} AND stripe_subscription_id = ${stripeSubscriptionId || stripePaymentId}
          RETURNING *
        `;

        // Update user settings premium status
        await sql`
          UPDATE user_settings 
          SET is_premium = ${status === "active" || status === "lifetime"}
          WHERE user_id = ${session.user.id}
        `;

        return Response.json({ success: true, subscription: updated[0] });
      } else {
        // Create new subscription
        const newSubscription = await sql`
          INSERT INTO subscriptions (user_id, stripe_subscription_id, status, current_period_end)
          VALUES (${session.user.id}, ${stripeSubscriptionId || stripePaymentId}, ${status}, ${status === "lifetime" ? new Date("2099-12-31") : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)})
          RETURNING *
        `;

        // Update user settings premium status
        await sql`
          UPDATE user_settings 
          SET is_premium = ${status === "active" || status === "lifetime"}
          WHERE user_id = ${session.user.id}
        `;

        return Response.json({
          success: true,
          subscription: newSubscription[0],
        });
      }
    }

    return Response.json(
      { error: "Invalid request parameters" },
      { status: 400 },
    );
  } catch (error) {
    console.error("Error managing subscription:", error);
    return Response.json(
      { error: "Failed to manage subscription" },
      { status: 500 },
    );
  }
}
