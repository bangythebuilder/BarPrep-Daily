import sql from '@/app/api/utils/sql';

// Bulk generation endpoint to create large numbers of rules quickly
export async function POST(request) {
  try {
    const { method = 'ai', subjects = [], rulesPerSubject = 50 } = await request.json();
    
    const allSubjects = [
      'Evidence', 'Contracts', 'Torts', 'Criminal Law', 'Constitutional Law', 
      'Property', 'Civil Procedure', 'Professional Responsibility', 'Family Law',
      'Corporations', 'Wills and Trusts', 'Tax Law'
    ];
    
    const subjectsToProcess = subjects.length > 0 ? subjects : allSubjects;
    const results = [];
    let totalRulesAdded = 0;

    for (const subject of subjectsToProcess) {
      try {
        let response;
        
        if (method === 'ai') {
          // AI Generation
          response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/admin/generate-ai-rules`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              track: subject,
              count: Math.min(rulesPerSubject, 10), // AI limit per request
              difficulty: 'medium',
              customPrompt: `Generate comprehensive ${subject} rules covering core concepts tested on the bar exam.`
            })
          });
        } else if (method === 'manual') {
          // Manual Template Addition
          response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/admin/generate-rules`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              track: subject,
              count: Math.min(rulesPerSubject, 20) // Manual template limit
            })
          });
        }

        if (response?.ok) {
          const data = await response.json();
          results.push({
            subject,
            success: true,
            added: data.data?.length || 0,
            message: data.message
          });
          totalRulesAdded += data.data?.length || 0;
        } else {
          results.push({
            subject,
            success: false,
            error: 'Request failed'
          });
        }

        // Small delay to avoid overwhelming the AI API
        if (method === 'ai') {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }

      } catch (error) {
        results.push({
          subject,
          success: false,
          error: error.message
        });
      }
    }

    return Response.json({
      success: true,
      message: `Bulk generation completed. Added ${totalRulesAdded} rules across ${subjectsToProcess.length} subjects.`,
      data: {
        totalRulesAdded,
        subjectsProcessed: subjectsToProcess.length,
        method,
        results
      }
    });

  } catch (error) {
    console.error('Error in bulk generation:', error);
    return Response.json(
      { success: false, error: 'Failed to complete bulk generation', details: error.message },
      { status: 500 }
    );
  }
}

// Pre-built comprehensive rule sets for instant import
export async function GET() {
  try {
    // Sample comprehensive rule set that users can import
    const comprehensiveRuleSet = {
      evidence_rules: [
        {
          track: "Evidence",
          title: "Present Sense Impression",
          rule_text: "A present sense impression is a statement describing an event made while the declarant was perceiving the event or immediately thereafter.",
          applies_example: "A witness says 'The car is running the red light!' while watching an accident happen.",
          does_not_apply_example: "A witness describes an accident several hours after it occurred.",
          question: "What is required for a present sense impression exception?",
          option_a: "The statement must be made under oath",
          option_b: "The statement must describe an event while perceiving it or immediately after",
          option_c: "The declarant must be unavailable",
          option_d: "The statement must be corroborated",
          correct_answer: 1,
          rationale: "Present sense impression requires contemporaneous observation and statement, ensuring reliability through immediacy.",
          difficulty_level: "medium"
        },
        {
          track: "Evidence",
          title: "Dying Declaration",
          rule_text: "A statement made by a declarant who believes death is imminent, concerning the cause or circumstances of the impending death.",
          applies_example: "A shooting victim tells a paramedic 'John shot me' while believing they are dying.",
          does_not_apply_example: "A person makes a statement about an accident while in stable condition.",
          question: "What is required for a dying declaration?",
          option_a: "The declarant must actually die",
          option_b: "The declarant must believe death is imminent when speaking about its cause",
          option_c: "The statement must be made to law enforcement",
          option_d: "The statement must be written",
          correct_answer: 1,
          rationale: "Dying declarations require belief in imminent death and statements about the cause of that death, based on the assumption that people facing death speak truthfully.",
          difficulty_level: "medium"
        }
      ],
      contracts_rules: [
        {
          track: "Contracts",
          title: "Statute of Frauds - Sale of Goods",
          rule_text: "Contracts for the sale of goods priced at $500 or more must be in writing to be enforceable under UCC 2-201.",
          applies_example: "A verbal agreement to sell a car for $10,000 is unenforceable without a writing.",
          does_not_apply_example: "A verbal agreement to sell a book for $50 is enforceable without writing.",
          question: "Under UCC 2-201, when must a contract be in writing?",
          option_a: "For any sale of goods",
          option_b: "For goods priced at $500 or more",
          option_c: "Only for real estate sales",
          option_d: "For services only",
          correct_answer: 1,
          rationale: "UCC 2-201 requires written contracts for goods priced at $500 or more to prevent fraudulent claims about large transactions.",
          difficulty_level: "easy"
        }
      ],
      // Add more comprehensive rules here...
    };

    return Response.json({
      success: true,
      data: {
        message: "Use POST /api/admin/bulk-generate to generate large numbers of rules",
        sample_import: comprehensiveRuleSet,
        instructions: {
          ai_generation: "POST with { method: 'ai', subjects: ['Evidence', 'Contracts'], rulesPerSubject: 50 }",
          manual_addition: "POST with { method: 'manual', subjects: ['Torts'], rulesPerSubject: 20 }",
          import_format: "Use POST /api/admin/import-rules with the sample_import data"
        }
      }
    });

  } catch (error) {
    console.error('Error fetching bulk generation info:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch bulk generation info' },
      { status: 500 }
    );
  }
}