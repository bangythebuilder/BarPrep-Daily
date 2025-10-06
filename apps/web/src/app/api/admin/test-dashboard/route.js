import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    // Simple test query
    const result = await sql`
      SELECT 
        COUNT(*) as total_questions,
        COUNT(CASE WHEN question_type = 'MBE' THEN 1 END) as mbe_count,
        COUNT(CASE WHEN question_type = 'Essay' THEN 1 END) as essay_count
      FROM bar_exam_questions
    `;

    return Response.json({
      success: true,
      data: result[0],
      message: "Test successful"
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: error.message
    });
  }
}