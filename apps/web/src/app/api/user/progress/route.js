import sql, { DatabaseError } from '@/app/api/utils/sql';
import { auth } from '@/auth';
import { ensureUserSettings } from '@/app/api/utils/ensureUserSettings';

// Submit user's answer to a question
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
    const { ruleId, answerSelected, timeSpentSeconds = 0 } = await request.json();

    if (!ruleId || answerSelected === undefined) {
      return Response.json(
        { success: false, error: 'Rule ID and answer are required' },
        { status: 400 }
      );
    }

    // Get the rule to check correct answer
    const rules = await sql`
      SELECT correct_answer FROM rules WHERE id = ${ruleId}
    `;

    if (rules.length === 0) {
      return Response.json(
        { success: false, error: 'Rule not found' },
        { status: 404 }
      );
    }

    const correctAnswer = rules[0].correct_answer;
    const isCorrect = answerSelected === correctAnswer;

    // Record the user's progress
    await sql`
      INSERT INTO user_progress (user_id, rule_id, answer_selected, is_correct, time_spent_seconds)
      VALUES (${userId}, ${ruleId}, ${answerSelected}, ${isCorrect}, ${timeSpentSeconds})
    `;

    // Update user statistics
    await sql.transaction([
      sql`
        UPDATE user_settings 
        SET total_rules_studied = total_rules_studied + 1,
            correct_answers = correct_answers + ${isCorrect ? 1 : 0},
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = ${userId}
      `,
      sql`
        UPDATE daily_rules 
        SET completed = true
        WHERE user_id = ${userId} AND rule_id = ${ruleId} AND assigned_date = CURRENT_DATE
      `
    ]);

    // Check for achievements
    await checkAchievements(userId, isCorrect);

    return Response.json({
      success: true,
      data: {
        isCorrect,
        correctAnswer,
        userAnswer: answerSelected
      }
    });

  } catch (error) {
    console.error('Error submitting answer:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to submit answer' },
      { status: 500 }
    );
  }
}

// Get user progress statistics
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

    // Ensure user settings exist, create if they don't
    await ensureUserSettings(userId, {
      email: session.user.email,
      name: session.user.name
    });

    // Get user settings and statistics
    const userStats = await sql`
      SELECT 
        current_streak,
        longest_streak,
        total_rules_studied,
        correct_answers,
        exam_date,
        is_premium
      FROM user_settings 
      WHERE user_id = ${userId}
    `;

    if (userStats.length === 0) {
      return Response.json(
        { success: false, error: 'Failed to create user settings' },
        { status: 500 }
      );
    }

    const stats = userStats[0];

    // Calculate accuracy
    const accuracy = stats.total_rules_studied > 0 
      ? Math.round((stats.correct_answers / stats.total_rules_studied) * 100)
      : 0;

    // Calculate days until exam
    let daysLeft = null;
    if (stats.exam_date) {
      const examDate = new Date(stats.exam_date);
      const today = new Date();
      const diffTime = examDate - today;
      daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      daysLeft = daysLeft > 0 ? daysLeft : 0;
    }

    // Get progress by track
    const trackProgress = await sql`
      SELECT 
        r.track,
        COUNT(*) as total,
        COUNT(CASE WHEN up.is_correct = true THEN 1 END) as correct
      FROM rules r
      LEFT JOIN user_progress up ON r.id = up.rule_id AND up.user_id = ${userId}
      WHERE r.is_premium = false OR ${stats.is_premium} = true
      GROUP BY r.track
      ORDER BY r.track
    `;

    // Get recent achievements
    const achievements = await sql`
      SELECT achievement_type, achievement_data, earned_at
      FROM user_achievements
      WHERE user_id = ${userId}
      ORDER BY earned_at DESC
      LIMIT 10
    `;

    // Calculate weekly progress (simplified - last 7 days)
    const weeklyProgress = await sql`
      SELECT COUNT(DISTINCT DATE(completed_at)) as days_studied
      FROM user_progress
      WHERE user_id = ${userId} 
        AND completed_at >= CURRENT_DATE - INTERVAL '7 days'
    `;

    return Response.json({
      success: true,
      data: {
        currentStreak: stats.current_streak,
        longestStreak: stats.longest_streak,
        totalRulesStudied: stats.total_rules_studied,
        correctAnswers: stats.correct_answers,
        accuracy,
        daysLeft,
        weeklyProgress: weeklyProgress[0]?.days_studied || 0,
        weeklyGoal: 7, // Default weekly goal
        trackProgress: trackProgress.map(track => ({
          name: track.track,
          completed: track.correct,
          total: track.total,
          percentage: track.total > 0 ? Math.round((track.correct / track.total) * 100) : 0
        })),
        achievements: achievements
      }
    });

  } catch (error) {
    console.error('Error getting user progress:', error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: 'Database error occurred' },
        { status: 500 }
      );
    }
    
    return Response.json(
      { success: false, error: 'Failed to get user progress' },
      { status: 500 }
    );
  }
}

// Helper function to check and award achievements
async function checkAchievements(userId, isCorrect) {
  try {
    const userStats = await sql`
      SELECT current_streak, total_rules_studied, correct_answers
      FROM user_settings 
      WHERE user_id = ${userId}
    `;

    if (userStats.length === 0) return;

    const { current_streak, total_rules_studied, correct_answers } = userStats[0];
    const accuracy = total_rules_studied > 0 ? (correct_answers / total_rules_studied) * 100 : 0;

    const achievements = [];

    // Streak achievements
    if (current_streak === 7) {
      achievements.push({
        type: 'streak_7',
        data: { streak: 7 }
      });
    } else if (current_streak === 10) {
      achievements.push({
        type: 'streak_10',
        data: { streak: 10 }
      });
    } else if (current_streak === 30) {
      achievements.push({
        type: 'streak_30',
        data: { streak: 30 }
      });
    }

    // Accuracy achievements
    if (total_rules_studied >= 10 && accuracy >= 80) {
      achievements.push({
        type: 'accuracy_80',
        data: { accuracy: Math.round(accuracy) }
      });
    }

    // Rules studied achievements
    if (total_rules_studied === 50) {
      achievements.push({
        type: 'rules_50',
        data: { total: 50 }
      });
    } else if (total_rules_studied === 100) {
      achievements.push({
        type: 'rules_100',
        data: { total: 100 }
      });
    }

    // Insert new achievements
    for (const achievement of achievements) {
      try {
        await sql`
          INSERT INTO user_achievements (user_id, achievement_type, achievement_data)
          VALUES (${userId}, ${achievement.type}, ${JSON.stringify(achievement.data)})
          ON CONFLICT (user_id, achievement_type) DO NOTHING
        `;
      } catch (error) {
        // Ignore duplicate key errors
        if (!error.message.includes('duplicate key')) {
          console.error('Error inserting achievement:', error);
        }
      }
    }

  } catch (error) {
    console.error('Error checking achievements:', error);
  }
}