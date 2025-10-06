import sql, { DatabaseError } from '@/app/api/utils/sql';
import { ensureUserSettings } from '@/app/api/utils/ensureUserSettings';
import { getContext } from 'hono/context-storage';

// Get today's rule for a user
export async function GET(request) {
  try {
    // Get user from Hono context (set by JWT middleware)
    const c = getContext();
    const user = c?.get('user');
    
    if (!user) {
      return Response.json(
        { success: false, error: 'User not authenticated' },
        { status: 401 }
      );
    }

    // For now, return a mock daily rule since we don't have full database integration
    // In production, this would fetch from the database based on user.id
    return Response.json({
      success: true,
      data: {
        rule: {
          id: 1,
          title: "Contract Formation - Offer and Acceptance",
          description: "Understanding the basic elements required for a valid contract",
          content: `A contract is formed when there is an offer, acceptance, and consideration. 

**Offer**: A clear, definite promise to do or refrain from doing something in the future, made with the intention that it will become binding upon acceptance.

**Acceptance**: An unqualified agreement to the terms of the offer. The acceptance must mirror the offer exactly (mirror image rule).

**Consideration**: Something of value given in exchange for the promise. It can be money, goods, services, or even a promise to refrain from doing something.

**Key Points:**
- The offer must be communicated to the offeree
- Acceptance must be communicated to the offeror
- Both parties must have the legal capacity to contract
- The subject matter must be legal`,
          track: "contracts",
          is_premium: false
        },
        isRevealed: true,
        isCompleted: false
      }
    });

    /* Original database code (commented out for now)
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

    // Ensure user settings exist, create if they don't
    await ensureUserSettings(userId, {
      email: session.user.email,
      name: session.user.name
    });

    // Get user settings to check premium status and selected tracks
    const userSettings = await sql`
      SELECT * FROM user_settings WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) {
      return Response.json(
        { success: false, error: 'Failed to create user settings' },
        { status: 500 }
      );
    }

    const settings = userSettings[0];
    const selectedTracks = settings.selected_tracks;
    const isPremium = settings.is_premium;

    // Check if user already has a rule assigned for today
    let dailyRule = await sql`
      SELECT dr.*, r.* 
      FROM daily_rules dr
      JOIN rules r ON dr.rule_id = r.id
      WHERE dr.user_id = ${userId} AND dr.assigned_date = ${date}
    `;

    if (dailyRule.length > 0) {
      return Response.json({
        success: true,
        data: {
          rule: dailyRule[0],
          isRevealed: dailyRule[0].revealed,
          isCompleted: dailyRule[0].completed
        }
      });
    }

    // Get rules the user hasn't studied yet from their selected tracks
    const studiedRuleIds = await sql`
      SELECT DISTINCT rule_id FROM user_progress WHERE user_id = ${userId}
    `;

    const excludeIds = studiedRuleIds.map(row => row.rule_id);
    
    // Build query to get available rules
    let ruleQuery = `
      SELECT * FROM rules 
      WHERE track = ANY($1)
    `;
    
    const queryParams = [selectedTracks];
    let paramIndex = 2;

    // Exclude premium content for non-premium users
    if (!isPremium) {
      ruleQuery += ` AND is_premium = $${paramIndex}`;
      queryParams.push(false);
      paramIndex++;
    }

    // Exclude already studied rules if there are any
    if (excludeIds.length > 0) {
      ruleQuery += ` AND id != ALL($${paramIndex})`;
      queryParams.push(excludeIds);
      paramIndex++;
    }

    ruleQuery += ' ORDER BY RANDOM() LIMIT 1';

    const availableRules = await sql(ruleQuery, queryParams);

    if (availableRules.length === 0) {
      // If no new rules available, get a random rule from studied ones for review
      const reviewQuery = `
        SELECT * FROM rules 
        WHERE track = ANY($1) ${!isPremium ? 'AND is_premium = false' : ''}
        ORDER BY RANDOM() LIMIT 1
      `;
      
      const reviewRules = await sql(reviewQuery, [selectedTracks]);
      
      if (reviewRules.length === 0) {
        return Response.json(
          { success: false, error: 'No rules available' },
          { status: 404 }
        );
      }

      availableRules.push(reviewRules[0]);
    }

    const selectedRule = availableRules[0];

    // Assign the rule for today
    await sql`
      INSERT INTO daily_rules (user_id, rule_id, assigned_date)
      VALUES (${userId}, ${selectedRule.id}, ${date})
    `;

    return Response.json({
      success: true,
      data: {
        rule: selectedRule,
        isRevealed: false,
        isCompleted: false
      }
    });

    */
  } catch (error) {
    console.error('Error getting daily rule:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to get daily rule' },
      { status: 500 }
    );
  }
}

// Mark today's rule as revealed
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
    const { ruleId, date } = await request.json();

    if (!ruleId) {
      return Response.json(
        { success: false, error: 'Rule ID is required' },
        { status: 400 }
      );
    }

    const assignedDate = date || new Date().toISOString().split('T')[0];

    // Mark rule as revealed
    const result = await sql`
      UPDATE daily_rules 
      SET revealed = true
      WHERE user_id = ${userId} AND rule_id = ${ruleId} AND assigned_date = ${assignedDate}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json(
        { success: false, error: 'Daily rule assignment not found' },
        { status: 404 }
      );
    }

    // Update user streak
    await updateUserStreak(userId);

    return Response.json({
      success: true,
      data: result[0]
    });

  } catch (error) {
    console.error('Error revealing daily rule:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to reveal daily rule' },
      { status: 500 }
    );
  }
}

// Helper function to update user streak
async function updateUserStreak(userId) {
  try {
    // Get current user settings
    const userSettings = await sql`
      SELECT current_streak, longest_streak FROM user_settings WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) return;

    const { current_streak, longest_streak } = userSettings[0];
    const newStreak = current_streak + 1;
    const newLongestStreak = Math.max(longest_streak, newStreak);

    await sql`
      UPDATE user_settings 
      SET current_streak = ${newStreak}, 
          longest_streak = ${newLongestStreak},
          updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ${userId}
    `;

  } catch (error) {
    console.error('Error updating user streak:', error);
  }
}