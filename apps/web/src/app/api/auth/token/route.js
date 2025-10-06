export async function GET(request) {
  try {
    // For now, return a mock JWT token for the test user
    // In production, this would validate the session and return real user data
    const mockUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
    };

    // Create a simple JWT-like token (in production, use proper JWT library)
    const token = Buffer.from(JSON.stringify({
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    })).toString('base64');

    return Response.json({
      jwt: token,
      user: mockUser,
    });
  } catch (error) {
    console.error('Error in /api/auth/token:', error);
    return Response.json(
      { error: 'Failed to get auth token' },
      { status: 500 }
    );
  }
}