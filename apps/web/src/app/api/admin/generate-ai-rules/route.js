import sql from '@/app/api/utils/sql';

// AI-powered rule generation endpoint
export async function POST(request) {
  try {
    const { track, count = 5, difficulty = 'medium', topics = [], customPrompt } = await request.json();

    if (!track) {
      return Response.json(
        { success: false, error: 'Track is required' },
        { status: 400 }
      );
    }

    // Legal subject expertise for prompt engineering
    const subjectContext = {
      'Evidence': 'Federal Rules of Evidence, hearsay exceptions, privileges, authentication, relevance, and trial procedures',
      'Contracts': 'Contract formation, consideration, performance, breach, remedies, and UCC Article 2',
      'Torts': 'Intentional torts, negligence, strict liability, defenses, and damages',
      'Criminal Law': 'Elements of crimes, mens rea, actus reus, defenses, and constitutional protections',
      'Constitutional Law': 'Due process, equal protection, First Amendment, Commerce Clause, and separation of powers',
      'Property': 'Real property, personal property, estates, landlord-tenant, and future interests',
      'Civil Procedure': 'Jurisdiction, pleadings, discovery, motions, and trial procedures',
      'Professional Responsibility': 'Model Rules of Professional Conduct, attorney-client relationships, and ethics',
      'Family Law': 'Marriage, divorce, custody, support, and domestic relations',
      'Corporations': 'Corporate formation, governance, fiduciary duties, and securities',
      'Wills and Trusts': 'Estate planning, probate, trust administration, and succession',
      'Tax Law': 'Federal income tax, deductions, credits, and tax planning'
    };

    const contextInfo = subjectContext[track] || 'General legal principles';
    const topicsText = topics.length > 0 ? `Focus specifically on: ${topics.join(', ')}.` : '';

    // Construct AI prompt for legal rule generation
    const systemPrompt = `You are a legal education expert creating high-quality bar exam study materials. Generate ${count} distinct legal rules for ${track} that are:

1. Accurate and current under U.S. law
2. Tested on bar examinations  
3. Clear and educational for law students
4. ${difficulty} difficulty level
5. Include realistic examples

Context: ${contextInfo}
${topicsText}
${customPrompt ? `Additional requirements: ${customPrompt}` : ''}

For each rule, provide:
- title: Concise rule name
- rule_text: Clear statement of the legal principle  
- applies_example: Realistic scenario where rule applies
- does_not_apply_example: Scenario where rule doesn't apply
- question: Multiple choice question testing understanding
- option_a, option_b, option_c, option_d: Four answer choices
- correct_answer: Index (0-3) of correct answer
- rationale: Explanation of why the answer is correct

Format as JSON array of rule objects.`;

    // Make AI request
    const aiResponse = await fetch('/integrations/chat-gpt/conversationgpt4', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: systemPrompt },
          { 
            role: 'user', 
            content: `Generate ${count} ${difficulty} level ${track} rules as specified.` 
          }
        ],
        json_schema: {
          name: 'legal_rules',
          schema: {
            type: 'object',
            properties: {
              rules: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    rule_text: { type: 'string' },
                    applies_example: { type: 'string' },
                    does_not_apply_example: { type: 'string' },
                    question: { type: 'string' },
                    option_a: { type: 'string' },
                    option_b: { type: 'string' },
                    option_c: { type: 'string' },
                    option_d: { type: 'string' },
                    correct_answer: { type: 'integer' },
                    rationale: { type: 'string' }
                  },
                  required: [
                    'title', 'rule_text', 'applies_example', 'does_not_apply_example',
                    'question', 'option_a', 'option_b', 'option_c', 'option_d', 
                    'correct_answer', 'rationale'
                  ],
                  additionalProperties: false
                }
              }
            },
            required: ['rules'],
            additionalProperties: false
          }
        }
      })
    });

    if (!aiResponse.ok) {
      throw new Error(`AI request failed: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const generatedRules = JSON.parse(aiData.choices[0].message.content);

    // Insert generated rules into database
    const insertedRules = [];
    
    for (const rule of generatedRules.rules) {
      // Validate correct_answer is in valid range
      if (rule.correct_answer < 0 || rule.correct_answer > 3) {
        rule.correct_answer = 0; // Default to first option if invalid
      }

      const result = await sql`
        INSERT INTO rules (
          track, title, rule_text, applies_example, does_not_apply_example,
          question, option_a, option_b, option_c, option_d, correct_answer,
          rationale, difficulty_level, is_premium
        ) VALUES (
          ${track}, ${rule.title}, ${rule.rule_text}, ${rule.applies_example}, 
          ${rule.does_not_apply_example}, ${rule.question}, ${rule.option_a}, 
          ${rule.option_b}, ${rule.option_c}, ${rule.option_d}, ${rule.correct_answer},
          ${rule.rationale}, ${difficulty}, false
        ) RETURNING id, title
      `;
      
      insertedRules.push(result[0]);
    }

    return Response.json({
      success: true,
      message: `AI generated and added ${insertedRules.length} ${difficulty} level ${track} rules`,
      data: insertedRules,
      generated_content: generatedRules.rules
    });

  } catch (error) {
    console.error('Error generating AI rules:', error);
    return Response.json(
      { success: false, error: 'Failed to generate AI rules', details: error.message },
      { status: 500 }
    );
  }
}

// Get AI generation options
export async function GET() {
  try {
    const options = {
      tracks: [
        'Evidence', 'Contracts', 'Torts', 'Criminal Law', 'Constitutional Law', 
        'Property', 'Civil Procedure', 'Professional Responsibility', 'Family Law',
        'Corporations', 'Wills and Trusts', 'Tax Law'
      ],
      difficulty_levels: ['easy', 'medium', 'hard'],
      suggested_topics: {
        'Evidence': ['Hearsay Exceptions', 'Privileges', 'Authentication', 'Relevance', 'Character Evidence'],
        'Contracts': ['Formation', 'Performance', 'Breach', 'Remedies', 'UCC Sales'],
        'Torts': ['Negligence', 'Intentional Torts', 'Strict Liability', 'Defenses', 'Products Liability'],
        'Criminal Law': ['Mens Rea', 'Actus Reus', 'Defenses', 'Conspiracy', 'Attempt'],
        'Constitutional Law': ['Due Process', 'Equal Protection', 'First Amendment', 'Commerce Clause', 'Federalism'],
        'Property': ['Estates', 'Landlord-Tenant', 'Mortgages', 'Easements', 'Zoning']
      }
    };

    return Response.json({
      success: true,
      data: options
    });
  } catch (error) {
    console.error('Error fetching AI generation options:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch options' },
      { status: 500 }
    );
  }
}