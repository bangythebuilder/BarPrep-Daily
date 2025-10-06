import sql from "@/app/api/utils/sql.js";
import { auth } from "@/auth.js";

export async function GET(request) {
  try {
    const session = await auth();

    // Better auth debugging
    console.log("Dashboard API: Session check", {
      hasSession: !!session,
      hasUser: !!session?.user,
      userId: session?.user?.id,
      userEmail: session?.user?.email,
    });

    // More permissive auth check - just need to be signed in
    if (!session?.user?.id) {
      console.log("Dashboard API: No user session found");
      return Response.json(
        { error: "Unauthorized - Please sign in" },
        { status: 401 },
      );
    }

    console.log("Dashboard API: Starting data fetch...");

    // Get basic statistics
    const statsQuery = await sql`
      SELECT 
        COUNT(*) as total_questions,
        COUNT(CASE WHEN question_type = 'MBE' THEN 1 END) as mbe_count,
        COUNT(CASE WHEN question_type = 'Essay' THEN 1 END) as essay_count,
        COUNT(CASE WHEN question_type = 'Performance Test' THEN 1 END) as performance_test_count,
        COUNT(CASE WHEN created_at >= NOW() - INTERVAL '7 days' THEN 1 END) as recent_additions,
        COALESCE(AVG(NULLIF(quality_score, 0)), 75) as avg_quality_score,
        COUNT(CASE WHEN quality_score >= 80 THEN 1 END) as high_quality_count
      FROM bar_exam_questions
    `;

    const stats = statsQuery[0] || {};
    console.log("Dashboard API: Stats fetched", stats);

    // Get subject distribution
    const subjectQuery = await sql`
      SELECT 
        subject,
        COUNT(*) as question_count,
        COUNT(CASE WHEN question_type = 'MBE' THEN 1 END) as mbe_count,
        COUNT(CASE WHEN question_type = 'Essay' THEN 1 END) as essay_count,
        COUNT(CASE WHEN question_type = 'Performance Test' THEN 1 END) as performance_test_count,
        COALESCE(AVG(NULLIF(quality_score, 0)), 75) as avg_quality
      FROM bar_exam_questions 
      GROUP BY subject 
      ORDER BY question_count DESC
    `;

    console.log(
      "Dashboard API: Subject distribution fetched",
      subjectQuery.length,
    );

    // Get recent generation batches
    const batchQuery = await sql`
      SELECT 
        batch_name,
        subject,
        question_type,
        target_count,
        generated_count,
        status,
        created_at,
        created_by
      FROM question_generation_batches 
      ORDER BY created_at DESC 
      LIMIT 10
    `;

    console.log("Dashboard API: Batches fetched", batchQuery.length);

    // Get generation trends
    const trendsQuery = await sql`
      SELECT 
        DATE(created_at) as generation_date,
        COUNT(*) as questions_generated,
        COALESCE(AVG(NULLIF(quality_score, 0)), 75) as avg_quality
      FROM bar_exam_questions 
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY DATE(created_at)
      ORDER BY generation_date DESC
    `;

    console.log("Dashboard API: Trends fetched", trendsQuery.length);

    // Process the data
    const totalQuestions = parseInt(stats.total_questions) || 0;
    const mbeCount = parseInt(stats.mbe_count) || 0;
    const essayCount = parseInt(stats.essay_count) || 0;
    const performanceTestCount = parseInt(stats.performance_test_count) || 0;
    const recentAdditions = parseInt(stats.recent_additions) || 0;
    const avgQuality = parseFloat(stats.avg_quality_score) || 75;
    const highQualityCount = parseInt(stats.high_quality_count) || 0;

    // Calculate progress
    const progress = {
      mbe: {
        current: mbeCount,
        target: 400,
        percentage: Math.round((mbeCount / 400) * 100),
      },
      essay: {
        current: essayCount,
        target: 84,
        percentage: Math.round((essayCount / 84) * 100),
      },
      performance_test: {
        current: performanceTestCount,
        target: 24,
        percentage: Math.round((performanceTestCount / 24) * 100),
      },
    };

    // Format subject distribution
    const subjectDistribution = subjectQuery.map((s) => ({
      subject: s.subject,
      question_count: parseInt(s.question_count) || 0,
      mbe_count: parseInt(s.mbe_count) || 0,
      essay_count: parseInt(s.essay_count) || 0,
      performance_test_count: parseInt(s.performance_test_count) || 0,
      avg_quality: parseFloat(s.avg_quality || 75).toFixed(1),
    }));

    // Format recent batches
    const recentBatches = batchQuery.map((batch) => ({
      batch_name: batch.batch_name || "Unknown Batch",
      subject: batch.subject || "General",
      question_type: batch.question_type || "MBE",
      target_count: parseInt(batch.target_count) || 0,
      generated_count: parseInt(batch.generated_count) || 0,
      status: batch.status || "pending",
      created_by: batch.created_by || "System",
      created_at: batch.created_at,
      success_rate:
        batch.target_count > 0
          ? Math.round(
              (parseInt(batch.generated_count) / parseInt(batch.target_count)) *
                100,
            )
          : 0,
    }));

    // Format generation trends
    const generationTrends = trendsQuery.map((trend) => ({
      generation_date: trend.generation_date,
      questions_generated: parseInt(trend.questions_generated) || 0,
      avg_quality: parseFloat(trend.avg_quality || 75).toFixed(1),
    }));

    // Generate simple recommendations
    const recommendations = [];
    if (progress.mbe.percentage < 25) {
      recommendations.push({
        type: "generation",
        priority: "high",
        message: `MBE questions are only at ${progress.mbe.percentage}% of target`,
        details: `Need ${progress.mbe.target - progress.mbe.current} more MBE questions`,
      });
    }
    if (progress.essay.percentage < 25) {
      recommendations.push({
        type: "generation",
        priority: "high",
        message: `Essay questions are only at ${progress.essay.percentage}% of target`,
        details: `Need ${progress.essay.target - progress.essay.current} more essay questions`,
      });
    }

    const response = {
      overview: {
        total_questions: totalQuestions,
        recent_additions: recentAdditions,
        average_quality: avgQuality.toFixed(1),
        high_quality_percentage:
          totalQuestions > 0
            ? Math.round((highQualityCount / totalQuestions) * 100)
            : 0,
      },
      progress,
      distribution: {
        by_subject: subjectDistribution,
        by_difficulty: [],
        by_question_bank: [],
      },
      recent_activity: {
        generation_batches: recentBatches,
        generation_trends: generationTrends,
      },
      quality_control: {
        review_stats: null,
        top_subtopics: [],
        problematic_batches: [],
      },
      recommendations,
    };

    console.log("Dashboard API: Response prepared successfully");
    return Response.json(response);
  } catch (error) {
    console.error("Dashboard API Error:", error);

    // Return minimal fallback data
    return Response.json({
      overview: {
        total_questions: 0,
        recent_additions: 0,
        average_quality: "0",
        high_quality_percentage: 0,
      },
      progress: {
        mbe: { current: 0, target: 400, percentage: 0 },
        essay: { current: 0, target: 84, percentage: 0 },
        performance_test: { current: 0, target: 24, percentage: 0 },
      },
      distribution: {
        by_subject: [],
        by_difficulty: [],
        by_question_bank: [],
      },
      recent_activity: {
        generation_batches: [],
        generation_trends: [],
      },
      quality_control: {
        review_stats: null,
        top_subtopics: [],
        problematic_batches: [],
      },
      recommendations: [
        {
          type: "error",
          priority: "high",
          message: "Dashboard loading error",
          details: error.message,
        },
      ],
    });
  }
}
