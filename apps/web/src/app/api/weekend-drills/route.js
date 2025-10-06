import sql from '@/app/api/utils/sql';

// Generate weekend drill for premium users
export async function POST(request) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return Response.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Check if user is premium
    const userSettings = await sql`
      SELECT is_premium, selected_tracks, weekend_drills_enabled 
      FROM user_settings 
      WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) {
      return Response.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    const { is_premium, selected_tracks, weekend_drills_enabled } = userSettings[0];

    if (!is_premium || !weekend_drills_enabled) {
      return Response.json(
        { success: false, error: 'Weekend drills require premium subscription' },
        { status: 403 }
      );
    }

    const today = new Date().toISOString().split('T')[0];

    // Check if user already has a drill for today
    const existingDrill = await sql`
      SELECT * FROM weekend_drills 
      WHERE user_id = ${userId} AND session_date = ${today}
    `;

    if (existingDrill.length > 0) {
      return Response.json({
        success: true,
        data: existingDrill[0]
      });
    }

    // Get 10 random rules from user's selected tracks
    const rules = await sql`
      SELECT id, track, title, question, option_a, option_b, option_c, option_d, correct_answer, rationale
      FROM rules 
      WHERE track = ANY(${selected_tracks}) 
      ORDER BY RANDOM() 
      LIMIT 10
    `;

    if (rules.length < 10) {
      return Response.json(
        { success: false, error: 'Not enough rules available for drill' },
        { status: 400 }
      );
    }

    // Create weekend drill session
    const drill = await sql`
      INSERT INTO weekend_drills (user_id, session_date, rules_json, total_questions)
      VALUES (${userId}, ${today}, ${JSON.stringify(rules)}, ${rules.length})
      RETURNING *
    `;

    return Response.json({
      success: true,
      data: drill[0]
    });

  } catch (error) {
    console.error('Error creating weekend drill:', error);
    return Response.json(
      { success: false, error: 'Failed to create weekend drill' },
      { status: 500 }
    );
  }
}

// Get weekend drill for a user
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

    if (!userId) {
      return Response.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const drill = await sql`
      SELECT * FROM weekend_drills 
      WHERE user_id = ${userId} AND session_date = ${date}
    `;

    if (drill.length === 0) {
      return Response.json(
        { success: false, error: 'No drill found for this date' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: drill[0]
    });

  } catch (error) {
    console.error('Error getting weekend drill:', error);
    return Response.json(
      { success: false, error: 'Failed to get weekend drill' },
      { status: 500 }
    );
  }
}

// Submit weekend drill results
export async function PUT(request) {
  try {
    const { userId, drillId, answers, timeSpentSeconds } = await request.json();

    if (!userId || !drillId || !answers) {
      return Response.json(
        { success: false, error: 'User ID, drill ID, and answers are required' },
        { status: 400 }
      );
    }

    // Get the drill
    const drills = await sql`
      SELECT * FROM weekend_drills WHERE id = ${drillId} AND user_id = ${userId}
    `;

    if (drills.length === 0) {
      return Response.json(
        { success: false, error: 'Drill not found' },
        { status: 404 }
      );
    }

    const drill = drills[0];
    const rules = drill.rules_json;

    // Calculate score
    let correctCount = 0;
    const results = answers.map((answer, index) => {
      const rule = rules[index];
      const isCorrect = answer === rule.correct_answer;
      if (isCorrect) correctCount++;
      
      return {
        ruleId: rule.id,
        userAnswer: answer,
        correctAnswer: rule.correct_answer,
        isCorrect
      };
    });

    // Update drill with results
    const updatedDrill = await sql`
      UPDATE weekend_drills 
      SET completed = true, 
          score = ${correctCount}, 
          time_spent_seconds = ${timeSpentSeconds}
      WHERE id = ${drillId}
      RETURNING *
    `;

    // Record individual progress for each rule
    for (let i = 0; i < results.length; i++) {
      const result = results[i];
      await sql`
        INSERT INTO user_progress (user_id, rule_id, answer_selected, is_correct, time_spent_seconds)
        VALUES (${userId}, ${result.ruleId}, ${result.userAnswer}, ${result.isCorrect}, ${Math.floor(timeSpentSeconds / results.length)})
      `;
    }

    // Update user statistics
    await sql`
      UPDATE user_settings 
      SET total_rules_studied = total_rules_studied + ${results.length},
          correct_answers = correct_answers + ${correctCount},
          updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ${userId}
    `;

    // Check for achievements
    await checkWeekendDrillAchievements(userId, correctCount, results.length);

    return Response.json({
      success: true,
      data: {
        drill: updatedDrill[0],
        results,
        score: correctCount,
        totalQuestions: results.length,
        accuracy: Math.round((correctCount / results.length) * 100)
      }
    });

  } catch (error) {
    console.error('Error submitting weekend drill:', error);
    return Response.json(
      { success: false, error: 'Failed to submit weekend drill' },
      { status: 500 }
    );
  }
}

// Helper function to check weekend drill achievements
async function checkWeekendDrillAchievements(userId, correctCount, totalQuestions) {
  try {
    const accuracy = (correctCount / totalQuestions) * 100;
    const achievements = [];

    // Perfect score achievement
    if (correctCount === totalQuestions) {
      achievements.push({
        type: 'weekend_perfect',
        data: { score: correctCount, total: totalQuestions }
      });
    }

    // High accuracy achievement
    if (accuracy >= 90) {
      achievements.push({
        type: 'weekend_90_accuracy',
        data: { accuracy: Math.round(accuracy) }
      });
    }

    // First weekend drill completion
    const completedDrills = await sql`
      SELECT COUNT(*) as count FROM weekend_drills 
      WHERE user_id = ${userId} AND completed = true
    `;

    if (completedDrills[0].count === 1) {
      achievements.push({
        type: 'first_weekend_drill',
        data: { completedDrills: 1 }
      });
    }

    // Insert achievements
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
          console.error('Error inserting weekend drill achievement:', error);
        }
      }
    }

  } catch (error) {
    console.error('Error checking weekend drill achievements:', error);
  }
}