import sql, { DatabaseError } from '@/app/api/utils/sql';
import { auth } from '@/auth';
import { ensureUserSettings } from '@/app/api/utils/ensureUserSettings';

// Get user's archive of completed rules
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
    const { searchParams } = new URL(request.url);
    const track = searchParams.get('track');
    const limit = parseInt(searchParams.get('limit')) || 50;
    const offset = parseInt(searchParams.get('offset')) || 0;

    // Ensure user settings exist
    await ensureUserSettings(userId, {
      email: session.user.email,
      name: session.user.name
    });

    // Get user settings to check premium status
    const userSettings = await sql`
      SELECT is_premium FROM user_settings WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) {
      return Response.json(
        { success: false, error: 'User settings not found' },
        { status: 404 }
      );
    }

    const isPremium = userSettings[0].is_premium;

    // Build query for user's archive
    let query = `
      SELECT 
        dr.assigned_date as date,
        r.id,
        r.track,
        r.title,
        r.is_premium,
        dr.completed,
        dr.revealed,
        CASE WHEN up.is_correct IS NOT NULL THEN up.is_correct ELSE NULL END as is_correct
      FROM daily_rules dr
      JOIN rules r ON dr.rule_id = r.id
      LEFT JOIN user_progress up ON dr.rule_id = up.rule_id AND up.user_id = dr.user_id
      WHERE dr.user_id = $1
    `;

    const queryParams = [userId];
    let paramIndex = 2;

    // Filter by track if specified
    if (track && track !== 'All') {
      query += ` AND r.track = $${paramIndex}`;
      queryParams.push(track);
      paramIndex++;
    }

    // For non-premium users, limit to last 7 days of free content
    if (!isPremium) {
      query += ` AND (r.is_premium = false OR dr.assigned_date >= CURRENT_DATE - INTERVAL '7 days')`;
    }

    query += ` ORDER BY dr.assigned_date DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    queryParams.push(limit, offset);

    const archiveRules = await sql(query, queryParams);

    // Separate free and premium content
    const freeArchive = archiveRules.filter(rule => !rule.is_premium);
    const premiumArchive = archiveRules.filter(rule => rule.is_premium);

    // Get total counts
    let countQuery = `
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN r.is_premium = false THEN 1 END) as free_count,
        COUNT(CASE WHEN r.is_premium = true THEN 1 END) as premium_count
      FROM daily_rules dr
      JOIN rules r ON dr.rule_id = r.id
      WHERE dr.user_id = $1
    `;

    const countParams = [userId];
    if (track && track !== 'All') {
      countQuery += ` AND r.track = $2`;
      countParams.push(track);
    }

    const counts = await sql(countQuery, countParams);

    return Response.json({
      success: true,
      data: {
        freeArchive,
        premiumArchive,
        isPremium,
        counts: counts[0]
      }
    });

  } catch (error) {
    console.error('Error getting user archive:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to get user archive' },
      { status: 500 }
    );
  }
}

// Get a specific archived rule with full details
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

    // Check if user has access to this rule
    const userSettings = await sql`
      SELECT is_premium FROM user_settings WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) {
      return Response.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    const isPremium = userSettings[0].is_premium;

    // Get the rule with user's progress
    let ruleQuery = `
      SELECT 
        r.*,
        dr.assigned_date,
        dr.completed as rule_completed,
        dr.revealed as rule_revealed,
        up.answer_selected,
        up.is_correct,
        up.completed_at as answer_completed_at
      FROM rules r
      LEFT JOIN daily_rules dr ON r.id = dr.rule_id AND dr.user_id = $1
      LEFT JOIN user_progress up ON r.id = up.rule_id AND up.user_id = $1
      WHERE r.id = $2
    `;

    if (date) {
      ruleQuery += ` AND dr.assigned_date = $3`;
    }

    const queryParams = date ? [userId, ruleId, date] : [userId, ruleId];
    const ruleData = await sql(ruleQuery, queryParams);

    if (ruleData.length === 0) {
      return Response.json(
        { success: false, error: 'Rule not found' },
        { status: 404 }
      );
    }

    const rule = ruleData[0];

    // Check if user has access to premium content
    if (rule.is_premium && !isPremium) {
      // Allow access only if it's within the last 7 days
      if (!rule.assigned_date || new Date() - new Date(rule.assigned_date) > 7 * 24 * 60 * 60 * 1000) {
        return Response.json(
          { success: false, error: 'Premium access required' },
          { status: 403 }
        );
      }
    }

    return Response.json({
      success: true,
      data: {
        rule,
        hasAccess: true,
        isPremium
      }
    });

  } catch (error) {
    console.error('Error getting archived rule:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to get archived rule' },
      { status: 500 }
    );
  }
}