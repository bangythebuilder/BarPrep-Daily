import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { deviceToken, platform } = await request.json();

    if (!deviceToken || !platform) {
      return Response.json({ error: "Device token and platform are required" }, { status: 400 });
    }

    // Deactivate old tokens for this user and platform
    await sql`
      UPDATE notification_tokens 
      SET active = false 
      WHERE user_id = ${session.user.id} AND platform = ${platform}
    `;

    // Insert new token
    const result = await sql`
      INSERT INTO notification_tokens (user_id, device_token, platform)
      VALUES (${session.user.id}, ${deviceToken}, ${platform})
      ON CONFLICT (user_id, device_token) DO UPDATE SET 
        active = true,
        created_at = CURRENT_TIMESTAMP
      RETURNING *
    `;

    return Response.json({ success: true, token: result[0] });
  } catch (error) {
    console.error("Error saving notification token:", error);
    return Response.json({ error: "Failed to save notification token" }, { status: 500 });
  }
}

export async function GET(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const tokens = await sql`
      SELECT * FROM notification_tokens 
      WHERE user_id = ${session.user.id} AND active = true
      ORDER BY created_at DESC
    `;

    return Response.json({ tokens });
  } catch (error) {
    console.error("Error fetching notification tokens:", error);
    return Response.json({ error: "Failed to fetch notification tokens" }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const deviceToken = searchParams.get('deviceToken');

    if (!deviceToken) {
      return Response.json({ error: "Device token is required" }, { status: 400 });
    }

    await sql`
      UPDATE notification_tokens 
      SET active = false 
      WHERE user_id = ${session.user.id} AND device_token = ${deviceToken}
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error deactivating notification token:", error);
    return Response.json({ error: "Failed to deactivate notification token" }, { status: 500 });
  }
}