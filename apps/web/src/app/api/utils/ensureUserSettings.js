import sql, { DatabaseError } from './sql';

/**
 * Ensures that a user has user_settings record created.
 * This should be called whenever a user accesses the API for the first time.
 */
export async function ensureUserSettings(userId, userData = {}) {
  try {
    // Check if user settings already exist
    const existingSettings = await sql`
      SELECT id FROM user_settings WHERE user_id = ${userId}
    `;

    if (existingSettings.length > 0) {
      return existingSettings[0];
    }

    // Create default user settings
    const defaultSettings = {
      user_id: userId,
      selected_tracks: JSON.stringify([
        "Evidence",
        "Contracts", 
        "Torts",
        "Criminal Law",
        "Property",
        "Constitutional Law"
      ]),
      exam_date: null,
      notification_time: "09:00:00",
      notifications_enabled: true,
      weekend_drills_enabled: false,
      is_premium: false,
      email: userData.email || null,
      law_school: userData.lawSchool || null,
      graduation_year: userData.graduationYear || null,
      career_path: userData.careerPath || null,
      jurisdiction: userData.jurisdiction || null,
      study_goal: userData.studyGoal || null,
      name: userData.name || null,
      date_of_birth: userData.dateOfBirth || null,
      gender: userData.gender || null,
      current_streak: 0,
      longest_streak: 0,
      total_rules_studied: 0,
      correct_answers: 0
    };

    const result = await sql`
      INSERT INTO user_settings (
        user_id,
        selected_tracks,
        exam_date,
        notification_time,
        notifications_enabled,
        weekend_drills_enabled,
        is_premium,
        email,
        law_school,
        graduation_year,
        career_path,
        jurisdiction,
        study_goal,
        name,
        date_of_birth,
        gender,
        current_streak,
        longest_streak,
        total_rules_studied,
        correct_answers
      ) VALUES (
        ${defaultSettings.user_id},
        ${defaultSettings.selected_tracks},
        ${defaultSettings.exam_date},
        ${defaultSettings.notification_time},
        ${defaultSettings.notifications_enabled},
        ${defaultSettings.weekend_drills_enabled},
        ${defaultSettings.is_premium},
        ${defaultSettings.email},
        ${defaultSettings.law_school},
        ${defaultSettings.graduation_year},
        ${defaultSettings.career_path},
        ${defaultSettings.jurisdiction},
        ${defaultSettings.study_goal},
        ${defaultSettings.name},
        ${defaultSettings.date_of_birth},
        ${defaultSettings.gender},
        ${defaultSettings.current_streak},
        ${defaultSettings.longest_streak},
        ${defaultSettings.total_rules_studied},
        ${defaultSettings.correct_answers}
      ) RETURNING *
    `;

    console.log(`Created user settings for user ${userId}`);
    return result[0];

  } catch (error) {
    console.error('Error ensuring user settings:', error);
    
    if (error instanceof DatabaseError) {
      throw new DatabaseError(
        `Failed to create user settings: ${error.message}`,
        error
      );
    }
    
    throw error;
  }
}
