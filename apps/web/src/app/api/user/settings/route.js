import sql, { DatabaseError } from "@/app/api/utils/sql";
import { validateEmailForRegistration } from "@/app/api/utils/email-validation";
import { auth } from "@/auth";
import { ensureUserSettings } from "@/app/api/utils/ensureUserSettings";

// Get user settings
export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const userId = session.user.id;

    // Ensure user settings exist, create if they don't
    await ensureUserSettings(userId, {
      email: session.user.email,
      name: session.user.name
    });

    const userSettings = await sql`
      SELECT * FROM user_settings WHERE user_id = ${userId}
    `;

    if (userSettings.length === 0) {
      return Response.json(
        { success: false, error: "Failed to create user settings" },
        { status: 500 },
      );
    }

    return Response.json({
      success: true,
      data: userSettings[0],
    });
  } catch (error) {
    console.error("Error getting user settings:", error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: "Database error occurred" },
        { status: 500 },
      );
    }
    
    return Response.json(
      { success: false, error: "Failed to get user settings" },
      { status: 500 },
    );
  }
}

// Create or update user settings
export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const userId = session.user.id;
    const {
      selectedTracks,
      examDate,
      notificationTime,
      notificationsEnabled,
      weekendDrillsEnabled,
      isPremium,
      email,
      lawSchool,
      graduationYear,
      careerPath,
      jurisdiction,
      studyGoal,
      name,
      dateOfBirth,
      gender,
    } = await request.json();

    // Validate email if provided
    if (email) {
      const emailValidation = await validateEmailForRegistration(email);
      if (!emailValidation.valid) {
        return Response.json(
          {
            success: false,
            error: "Invalid email: " + emailValidation.reason,
            emailValidation,
          },
          { status: 400 },
        );
      }
    }

    // Check if user settings already exist
    const existingSettings = await sql`
      SELECT id FROM user_settings WHERE user_id = ${userId}
    `;

    if (existingSettings.length > 0) {
      // Update existing settings
      const updateFields = [];
      const updateValues = [];
      let paramIndex = 1;

      if (selectedTracks !== undefined) {
        updateFields.push(`selected_tracks = $${paramIndex}`);
        updateValues.push(JSON.stringify(selectedTracks));
        paramIndex++;
      }

      if (examDate !== undefined) {
        updateFields.push(`exam_date = $${paramIndex}`);
        updateValues.push(examDate);
        paramIndex++;
      }

      if (notificationTime !== undefined) {
        updateFields.push(`notification_time = $${paramIndex}`);
        updateValues.push(notificationTime);
        paramIndex++;
      }

      if (notificationsEnabled !== undefined) {
        updateFields.push(`notifications_enabled = $${paramIndex}`);
        updateValues.push(notificationsEnabled);
        paramIndex++;
      }

      if (weekendDrillsEnabled !== undefined) {
        updateFields.push(`weekend_drills_enabled = $${paramIndex}`);
        updateValues.push(weekendDrillsEnabled);
        paramIndex++;
      }

      if (isPremium !== undefined) {
        updateFields.push(`is_premium = $${paramIndex}`);
        updateValues.push(isPremium);
        paramIndex++;
      }

      if (email !== undefined) {
        updateFields.push(`email = $${paramIndex}`);
        updateValues.push(email);
        paramIndex++;
      }

      if (lawSchool !== undefined) {
        updateFields.push(`law_school = $${paramIndex}`);
        updateValues.push(lawSchool);
        paramIndex++;
      }

      if (graduationYear !== undefined) {
        updateFields.push(`graduation_year = $${paramIndex}`);
        updateValues.push(graduationYear);
        paramIndex++;
      }

      if (careerPath !== undefined) {
        updateFields.push(`career_path = $${paramIndex}`);
        updateValues.push(careerPath);
        paramIndex++;
      }

      if (jurisdiction !== undefined) {
        updateFields.push(`jurisdiction = $${paramIndex}`);
        updateValues.push(jurisdiction);
        paramIndex++;
      }

      if (studyGoal !== undefined) {
        updateFields.push(`study_goal = $${paramIndex}`);
        updateValues.push(studyGoal);
        paramIndex++;
      }

      if (name !== undefined) {
        updateFields.push(`name = $${paramIndex}`);
        updateValues.push(name);
        paramIndex++;
      }
      if (dateOfBirth !== undefined) {
        updateFields.push(`date_of_birth = $${paramIndex}`);
        updateValues.push(dateOfBirth);
        paramIndex++;
      }
      if (gender !== undefined) {
        updateFields.push(`gender = $${paramIndex}`);
        updateValues.push(gender);
        paramIndex++;
      }

      if (updateFields.length === 0) {
        return Response.json(
          { success: false, error: "No fields to update" },
          { status: 400 },
        );
      }

      updateFields.push(`updated_at = $${paramIndex}`);
      updateValues.push(new Date());
      paramIndex++;

      updateValues.push(userId);

      const query = `
        UPDATE user_settings 
        SET ${updateFields.join(", ")} 
        WHERE user_id = $${paramIndex}
        RETURNING *
      `;

      const result = await sql(query, updateValues);

      return Response.json({
        success: true,
        data: result[0],
      });
    } else {
      // Create new settings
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
          gender
        ) VALUES (
          ${userId},
          ${JSON.stringify(
            selectedTracks || [
              "Evidence",
              "Contracts",
              "Torts",
              "Criminal Law",
              "Property",
              "Constitutional Law",
            ],
          )},
          ${examDate || null},
          ${notificationTime || "09:00:00"},
          ${notificationsEnabled !== undefined ? notificationsEnabled : true},
          ${weekendDrillsEnabled !== undefined ? weekendDrillsEnabled : false},
          ${isPremium !== undefined ? isPremium : false},
          ${email || null},
          ${lawSchool || null},
          ${graduationYear || null},
          ${careerPath || null},
          ${jurisdiction || null},
          ${studyGoal || null},
          ${name || null},
          ${dateOfBirth || null},
          ${gender || null}
        ) RETURNING *
      `;

      return Response.json({
        success: true,
        data: result[0],
      });
    }
  } catch (error) {
    console.error("Error saving user settings:", error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: "Database error occurred" },
        { status: 500 },
      );
    }
    
    return Response.json(
      { success: false, error: "Failed to save user settings" },
      { status: 500 },
    );
  }
}

// Update specific setting
export async function PUT(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const userId = session.user.id;
    const { setting, value } = await request.json();

    if (!setting) {
      return Response.json(
        { success: false, error: "Setting is required" },
        { status: 400 },
      );
    }

    const allowedSettings = [
      "selected_tracks",
      "exam_date",
      "notification_time",
      "notifications_enabled",
      "weekend_drills_enabled",
      "is_premium",
      "email",
      "law_school",
      "graduation_year",
      "career_path",
      "jurisdiction",
      "study_goal",
      "name",
      "date_of_birth",
      "gender",
    ];

    if (!allowedSettings.includes(setting)) {
      return Response.json(
        { success: false, error: "Invalid setting" },
        { status: 400 },
      );
    }

    // Validate email if updating email field
    if (setting === "email" && value) {
      const emailValidation = await validateEmailForRegistration(value);
      if (!emailValidation.valid) {
        return Response.json(
          {
            success: false,
            error: "Invalid email: " + emailValidation.reason,
            emailValidation,
          },
          { status: 400 },
        );
      }
    }

    let updateValue = value;
    if (setting === "selected_tracks") {
      updateValue = JSON.stringify(value);
    }

    const query = `
      UPDATE user_settings 
      SET ${setting} = $1, updated_at = $2
      WHERE user_id = $3
      RETURNING *
    `;

    const result = await sql(query, [updateValue, new Date(), userId]);

    if (result.length === 0) {
      return Response.json(
        { success: false, error: "User settings not found" },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      data: result[0],
    });
  } catch (error) {
    console.error("Error updating user setting:", error);
    
    if (error instanceof DatabaseError) {
      return Response.json(
        { success: false, error: "Database error occurred" },
        { status: 500 },
      );
    }
    
    return Response.json(
      { success: false, error: "Failed to update user setting" },
      { status: 500 },
    );
  }
}
