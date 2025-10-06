import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { ruleId, audioUrl, transcript } = await request.json();

    if (!transcript) {
      return Response.json({ error: "Transcript is required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO voice_notes (user_id, rule_id, audio_url, transcript)
      VALUES (${session.user.id}, ${ruleId}, ${audioUrl}, ${transcript})
      RETURNING *
    `;

    return Response.json({ success: true, note: result[0] });
  } catch (error) {
    console.error("Error saving voice note:", error);
    return Response.json({ error: "Failed to save voice note" }, { status: 500 });
  }
}

export async function GET(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const ruleId = searchParams.get('ruleId');
    const limit = parseInt(searchParams.get('limit') || '10');

    let query, params;
    
    if (ruleId) {
      query = `
        SELECT * FROM voice_notes 
        WHERE user_id = $1 AND rule_id = $2 
        ORDER BY created_at DESC 
        LIMIT $3
      `;
      params = [session.user.id, ruleId, limit];
    } else {
      query = `
        SELECT vn.*, r.title as rule_title, r.track 
        FROM voice_notes vn
        LEFT JOIN rules r ON vn.rule_id = r.id
        WHERE vn.user_id = $1 
        ORDER BY vn.created_at DESC 
        LIMIT $2
      `;
      params = [session.user.id, limit];
    }

    const notes = await sql(query, params);
    return Response.json({ notes });
  } catch (error) {
    console.error("Error fetching voice notes:", error);
    return Response.json({ error: "Failed to fetch voice notes" }, { status: 500 });
  }
}