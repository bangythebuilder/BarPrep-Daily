import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Get today's rule for the user
    const todayRule = await sql`
      SELECT r.*, dr.revealed, dr.completed 
      FROM daily_rules dr
      JOIN rules r ON dr.rule_id = r.id
      WHERE dr.user_id = ${session.user.id} 
      AND dr.assigned_date = CURRENT_DATE
      LIMIT 1
    `;

    if (todayRule.length === 0) {
      return Response.json({ 
        title: "No rule today",
        rule_text: "Check back tomorrow for your daily rule!",
        track: "BarPrep",
        isRevealed: false
      });
    }

    const rule = todayRule[0];

    // Get user stats
    const stats = await sql`
      SELECT current_streak, total_rules_studied, is_premium
      FROM user_settings 
      WHERE user_id = ${session.user.id}
    `;

    const userStats = stats[0] || { current_streak: 0, total_rules_studied: 0, is_premium: false };

    // Format widget data
    const widgetData = {
      title: rule.title,
      rule_text: rule.revealed ? rule.rule_text : "Tap to reveal today's rule",
      track: rule.track,
      isRevealed: rule.revealed,
      isCompleted: rule.completed,
      streak: userStats.current_streak,
      totalStudied: userStats.total_rules_studied,
      isPremium: userStats.is_premium,
      ruleId: rule.id,
      lastUpdated: new Date().toISOString()
    };

    return Response.json(widgetData);
  } catch (error) {
    console.error("Error fetching widget data:", error);
    return Response.json({ error: "Failed to fetch widget data" }, { status: 500 });
  }
}

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { action, ruleId } = await request.json();

    if (action === "reveal" && ruleId) {
      // Mark rule as revealed
      await sql`
        UPDATE daily_rules 
        SET revealed = true 
        WHERE user_id = ${session.user.id} AND rule_id = ${ruleId}
      `;

      return Response.json({ success: true, action: "revealed" });
    }

    if (action === "complete" && ruleId) {
      // Mark rule as completed
      await sql`
        UPDATE daily_rules 
        SET completed = true 
        WHERE user_id = ${session.user.id} AND rule_id = ${ruleId}
      `;

      return Response.json({ success: true, action: "completed" });
    }

    return Response.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Error updating widget data:", error);
    return Response.json({ error: "Failed to update widget data" }, { status: 500 });
  }
}