import sql from '@/app/api/utils/sql';

// Get comprehensive database statistics for admin dashboard
export async function GET() {
  try {
    // Get total rules count
    const totalRulesResult = await sql`SELECT COUNT(*) as total FROM rules`;
    const totalRules = parseInt(totalRulesResult[0].total);

    // Get track breakdown
    const trackBreakdownResult = await sql`
      SELECT track, COUNT(*) as count 
      FROM rules 
      GROUP BY track 
      ORDER BY count DESC
    `;

    // Get premium rules count
    const premiumRulesResult = await sql`
      SELECT COUNT(*) as total 
      FROM rules 
      WHERE is_premium = true
    `;
    const premiumRules = parseInt(premiumRulesResult[0].total);

    // Get recent additions (last 7 days)
    const recentAdditionsResult = await sql`
      SELECT COUNT(*) as total 
      FROM rules 
      WHERE created_at >= NOW() - INTERVAL '7 days'
    `;
    const recentAdditions = parseInt(recentAdditionsResult[0].total);

    // Get difficulty breakdown
    const difficultyBreakdownResult = await sql`
      SELECT difficulty_level, COUNT(*) as count 
      FROM rules 
      GROUP BY difficulty_level 
      ORDER BY count DESC
    `;

    // Get active tracks count
    const activeTracksResult = await sql`
      SELECT COUNT(DISTINCT track) as total 
      FROM rules
    `;
    const activeTracks = parseInt(activeTracksResult[0].total);

    // Get user stats
    const totalUsersResult = await sql`SELECT COUNT(*) as total FROM auth_users`;
    const totalUsers = parseInt(totalUsersResult[0].total);

    // Get user progress stats
    const totalProgressResult = await sql`SELECT COUNT(*) as total FROM user_progress`;
    const totalProgress = parseInt(totalProgressResult[0].total);

    // Get average completion rate
    const avgCompletionResult = await sql`
      SELECT AVG(CASE WHEN is_correct THEN 1.0 ELSE 0.0 END) as avg_correct
      FROM user_progress
    `;
    const avgCompletion = parseFloat(avgCompletionResult[0]?.avg_correct || 0) * 100;

    // Get top performing tracks
    const topTracksResult = await sql`
      SELECT r.track, 
             COUNT(up.id) as attempts,
             AVG(CASE WHEN up.is_correct THEN 1.0 ELSE 0.0 END) as success_rate
      FROM rules r
      LEFT JOIN user_progress up ON r.id = up.rule_id
      GROUP BY r.track
      HAVING COUNT(up.id) > 0
      ORDER BY success_rate DESC
      LIMIT 5
    `;

    // Get recent activity
    const recentActivityResult = await sql`
      SELECT r.track, r.title, up.created_at, up.is_correct
      FROM user_progress up
      JOIN rules r ON up.rule_id = r.id
      ORDER BY up.created_at DESC
      LIMIT 10
    `;

    // Compile all statistics
    const stats = {
      totalRules,
      activeTracks,
      premiumRules,
      recentAdditions,
      totalUsers,
      totalProgress,
      avgCompletion: Math.round(avgCompletion * 100) / 100, // Round to 2 decimal places
      
      trackBreakdown: trackBreakdownResult.map(row => ({
        track: row.track,
        count: parseInt(row.count)
      })),
      
      difficultyBreakdown: difficultyBreakdownResult.map(row => ({
        difficulty: row.difficulty_level,
        count: parseInt(row.count)
      })),
      
      topTracks: topTracksResult.map(row => ({
        track: row.track,
        attempts: parseInt(row.attempts),
        successRate: Math.round(parseFloat(row.success_rate) * 10000) / 100 // Convert to percentage
      })),
      
      recentActivity: recentActivityResult.map(row => ({
        track: row.track,
        title: row.title,
        timestamp: row.created_at,
        correct: row.is_correct
      }))
    };

    return Response.json({
      success: true,
      data: stats,
      // Include individual stats for backward compatibility
      ...stats
    });

  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch statistics', details: error.message },
      { status: 500 }
    );
  }
}