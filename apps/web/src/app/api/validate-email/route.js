import { validateEmail, validateEmailForRegistration } from '../utils/email-validation.js';

export async function POST(request) {
  try {
    const { email, type = 'general' } = await request.json();

    if (!email) {
      return Response.json(
        { 
          success: false, 
          error: 'Email is required' 
        },
        { status: 400 }
      );
    }

    // Use different validation based on type
    const result = type === 'registration' 
      ? await validateEmailForRegistration(email)
      : await validateEmail(email);

    return Response.json({
      success: true,
      data: {
        valid: result.valid,
        reason: result.reason,
        warning: result.warning || null,
        details: result.details ? {
          deliverable: result.details.status === 'deliverable',
          disposable: result.details.domain?.disposable === 'yes',
          free: result.details.domain?.free === 'yes',
          role: result.details.role === 'yes'
        } : null
      }
    });

  } catch (error) {
    console.error('Email validation endpoint error:', error);
    return Response.json(
      { 
        success: false, 
        error: 'Failed to validate email' 
      },
      { status: 500 }
    );
  }
}