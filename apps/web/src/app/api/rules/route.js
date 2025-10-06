import sql from "@/app/api/utils/sql";

// Get rules with optional filtering
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const track = searchParams.get("track");
    const isPremium = searchParams.get("premium");
    const difficulty = searchParams.get("difficulty");
    const random = searchParams.get("random") === "true";
    const limit = parseInt(searchParams.get("limit")) || 50;
    const offset = parseInt(searchParams.get("offset")) || 0;

    let query = "SELECT * FROM rules WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    if (track) {
      query += ` AND track = $${paramIndex}`;
      params.push(track);
      paramIndex++;
    }

    if (isPremium !== null) {
      query += ` AND is_premium = $${paramIndex}`;
      params.push(isPremium === "true");
      paramIndex++;
    }

    if (difficulty) {
      query += ` AND difficulty_level = $${paramIndex}`;
      params.push(difficulty);
      paramIndex++;
    }

    // Add ordering - random if requested, otherwise by creation date
    if (random) {
      query += ` ORDER BY RANDOM()`;
    } else {
      query += ` ORDER BY created_at DESC`;
    }

    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const rules = await sql(query, params);

    return Response.json({
      success: true,
      data: rules,
      total: rules.length,
    });
  } catch (error) {
    console.error("Error fetching rules:", error);
    return Response.json(
      { success: false, error: "Failed to fetch rules" },
      { status: 500 },
    );
  }
}

// Create a new rule (admin function)
export async function POST(request) {
  try {
    const {
      track,
      title,
      rule_text,
      applies_example,
      does_not_apply_example,
      question,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_answer,
      rationale,
      difficulty_level = "medium",
      is_premium = false,
    } = await request.json();

    // Validate required fields
    if (
      !track ||
      !title ||
      !rule_text ||
      !question ||
      !option_a ||
      !option_b ||
      !option_c ||
      !option_d ||
      correct_answer === undefined ||
      !rationale
    ) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (correct_answer < 0 || correct_answer > 3) {
      return Response.json(
        { success: false, error: "Correct answer must be between 0 and 3" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO rules (
        track, title, rule_text, applies_example, does_not_apply_example,
        question, option_a, option_b, option_c, option_d, correct_answer,
        rationale, difficulty_level, is_premium
      ) VALUES (
        ${track}, ${title}, ${rule_text}, ${applies_example}, ${does_not_apply_example},
        ${question}, ${option_a}, ${option_b}, ${option_c}, ${option_d}, ${correct_answer},
        ${rationale}, ${difficulty_level}, ${is_premium}
      ) RETURNING *
    `;

    return Response.json({
      success: true,
      data: result[0],
    });
  } catch (error) {
    console.error("Error creating rule:", error);
    return Response.json(
      { success: false, error: "Failed to create rule" },
      { status: 500 },
    );
  }
}
