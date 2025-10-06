import sql from "@/app/api/utils/sql.js";
import { auth } from "@/auth.js";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const questionType = url.searchParams.get("question_type") || "MBE";
    const difficulty = url.searchParams.get("difficulty") || "medium";
    const limit = parseInt(url.searchParams.get("limit")) || 10;
    const subjects = url.searchParams.getAll("subjects[]");
    const randomize = url.searchParams.get("randomize") !== "false";

    // Build the query conditions
    let whereConditions = ["1=1"];
    let queryParams = [];
    let paramIndex = 1;

    // Filter by question type
    whereConditions.push(`question_type = $${paramIndex}`);
    queryParams.push(questionType);
    paramIndex++;

    // Filter by difficulty (support for mixed difficulty)
    if (difficulty !== "mixed") {
      whereConditions.push(`difficulty_level = $${paramIndex}`);
      queryParams.push(difficulty);
      paramIndex++;
    }

    // Filter by subjects if specified
    if (subjects.length > 0) {
      const subjectPlaceholders = subjects
        .map(() => `$${paramIndex++}`)
        .join(",");
      whereConditions.push(`subject IN (${subjectPlaceholders})`);
      queryParams.push(...subjects);
    }

    // Add quality filter - only return decent quality questions
    whereConditions.push(`quality_score >= 60`);

    // Build the final query
    const whereClause = whereConditions.join(" AND ");
    const orderClause = randomize
      ? "ORDER BY RANDOM()"
      : "ORDER BY created_at DESC";

    const query = `
      SELECT 
        id,
        question_type,
        subject,
        subtopic,
        title,
        question,
        fact_pattern,
        task,
        format,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer,
        explanation,
        rule_tested,
        suggested_outline,
        key_issues,
        grading_criteria,
        model_answer_length,
        materials_provided,
        skills_tested,
        subject_areas,
        difficulty_level,
        estimated_time,
        sample_library,
        answer_explanations,
        is_premium,
        created_at
      FROM bar_exam_questions 
      WHERE ${whereClause}
      ${orderClause}
      LIMIT $${paramIndex}
    `;

    queryParams.push(limit);

    const questions = await sql(query, queryParams);

    // Format questions for frontend consumption
    const formattedQuestions = questions.map((q) => ({
      id: q.id,
      question_type: q.question_type,
      subject: q.subject,
      subtopic: q.subtopic,
      title: q.title,
      question: q.question || q.fact_pattern,
      task: q.task,
      format: q.format,
      option_a: q.option_a,
      option_b: q.option_b,
      option_c: q.option_c,
      option_d: q.option_d,
      correct_answer: q.correct_answer,
      explanation: q.explanation,
      rule_tested: q.rule_tested,
      suggested_outline: Array.isArray(q.suggested_outline)
        ? q.suggested_outline
        : [],
      key_issues: Array.isArray(q.key_issues) ? q.key_issues : [],
      grading_criteria: Array.isArray(q.grading_criteria)
        ? q.grading_criteria
        : [],
      model_answer_length: q.model_answer_length,
      materials_provided: Array.isArray(q.materials_provided)
        ? q.materials_provided
        : [],
      skills_tested: Array.isArray(q.skills_tested) ? q.skills_tested : [],
      subject_areas: Array.isArray(q.subject_areas) ? q.subject_areas : [],
      difficulty_level: q.difficulty_level,
      estimated_time: q.estimated_time,
      sample_library: q.sample_library
        ? typeof q.sample_library === "string"
          ? JSON.parse(q.sample_library)
          : q.sample_library
        : [],
      answer_explanations: q.answer_explanations
        ? typeof q.answer_explanations === "string"
          ? JSON.parse(q.answer_explanations)
          : q.answer_explanations
        : {},
      is_premium: q.is_premium,
      created_at: q.created_at,
    }));

    return Response.json({
      success: true,
      questions: formattedQuestions,
      count: formattedQuestions.length,
      filters: {
        question_type: questionType,
        difficulty,
        subjects,
        limit,
      },
    });
  } catch (error) {
    console.error("Error fetching bar exam questions:", error);
    return Response.json(
      {
        error: "Failed to fetch questions",
        details: error.message,
      },
      { status: 500 },
    );
  }
}

// POST endpoint for recording user practice sessions
export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const {
      question_id,
      selected_answer,
      is_correct,
      time_spent_seconds,
      session_type = "practice",
    } = await request.json();

    if (!question_id) {
      return Response.json(
        { error: "question_id is required" },
        { status: 400 },
      );
    }

    // Record the practice attempt
    const [result] = await sql`
      INSERT INTO user_progress (
        user_id,
        rule_id,
        completed_at,
        answer_selected,
        is_correct,
        time_spent_seconds
      ) VALUES (
        ${session.user.id},
        ${question_id},
        NOW(),
        ${selected_answer},
        ${is_correct},
        ${time_spent_seconds || 0}
      ) RETURNING id
    `;

    // Update user statistics
    await sql`
      UPDATE user_settings 
      SET 
        total_rules_studied = total_rules_studied + 1,
        correct_answers = correct_answers + ${is_correct ? 1 : 0}
      WHERE user_id = ${session.user.id}
    `;

    return Response.json({
      success: true,
      progress_id: result.id,
      message: "Practice session recorded",
    });
  } catch (error) {
    console.error("Error recording practice session:", error);
    return Response.json(
      {
        error: "Failed to record session",
        details: error.message,
      },
      { status: 500 },
    );
  }
}
