import sql, { DatabaseError } from '@/app/api/utils/sql';
import { auth } from '@/auth';

// Get user's premium status and trial information
export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // Get user settings
    const userSettings = await sql`
      SELECT is_premium FROM user_settings WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) {
      return Response.json(
        { success: false, error: 'User settings not found' },
        { status: 404 }
      );
    }

    // Get subscription information
    const subscription = await sql`
      SELECT * FROM subscriptions 
      WHERE user_id = ${userId} 
      ORDER BY created_at DESC 
      LIMIT 1
    `;

    const currentSub = subscription[0];
    const isPremium = userSettings[0].is_premium;

    // Check trial status
    let trialStatus = null;
    if (currentSub) {
      const now = new Date();
      const createdDate = new Date(currentSub.created_at);
      const trialEndDate = new Date(
        createdDate.getTime() + 7 * 24 * 60 * 60 * 1000
      ); // 7 days

      if (currentSub.status === "trial" && now < trialEndDate) {
        const daysLeft = Math.ceil(
          (trialEndDate - now) / (1000 * 60 * 60 * 24)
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
      success: true,
      data: {
        isPremium: isPremium || currentSub?.status === "active" || currentSub?.status === "lifetime",
        hasLifetimeAccess: currentSub?.status === "lifetime",
        subscription: currentSub || null,
        trialStatus: trialStatus,
        lastUpdated: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error getting premium status:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to get premium status' },
      { status: 500 }
    );
  }
}

// Update premium status (for webhooks or manual updates)
export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { isPremium, hasLifetimeAccess, trialStatus } = await request.json();

    // Update user settings
    if (isPremium !== undefined) {
      await sql`
        UPDATE user_settings 
        SET is_premium = ${isPremium}
        WHERE user_id = ${userId}
      `;
    }

    return Response.json({
      success: true,
      message: 'Premium status updated successfully'
    });

  } catch (error) {
    console.error('Error updating premium status:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to update premium status' },
      { status: 500 }
    );
  }
}

