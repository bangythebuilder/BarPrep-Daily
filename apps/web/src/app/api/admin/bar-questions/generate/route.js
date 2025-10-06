import sql from "@/app/api/utils/sql.js";
import { auth } from "@/auth.js";

// Subject-specific question generation prompts and configurations
const SUBJECT_CONFIGS = {
  Evidence: {
    ncbe_code: "EVD",
    subtopics: [
      "Hearsay",
      "Character Evidence",
      "Expert Testimony",
      "Authentication",
      "Best Evidence Rule",
      "Privileges",
      "Relevance",
      "Impeachment",
    ],
    common_patterns: [
      "Admissibility questions",
      "Objection scenarios",
      "Foundation requirements",
      "Exception applications",
    ],
  },
  Contracts: {
    ncbe_code: "CON",
    subtopics: [
      "Formation",
      "Consideration",
      "Breach",
      "Remedies",
      "Third Parties",
      "Conditions",
      "Impossibility",
      "UCC vs Common Law",
    ],
    common_patterns: [
      "Formation issues",
      "Performance disputes",
      "Damages calculations",
      "Statute of Frauds",
    ],
  },
  Torts: {
    ncbe_code: "TOR",
    subtopics: [
      "Intentional Torts",
      "Negligence",
      "Strict Liability",
      "Products Liability",
      "Defamation",
      "Privacy",
      "Economic Torts",
      "Defenses",
    ],
    common_patterns: [
      "Duty analysis",
      "Causation questions",
      "Damages assessment",
      "Comparative fault",
    ],
  },
  "Criminal Law": {
    ncbe_code: "CRM",
    subtopics: [
      "Elements of Crimes",
      "Defenses",
      "Inchoate Crimes",
      "Accomplice Liability",
      "Mental State",
      "Constitutional Issues",
      "Sentencing",
      "Procedure",
    ],
    common_patterns: [
      "Element analysis",
      "Defense availability",
      "Conspiracy questions",
      "Constitutional violations",
    ],
  },
  "Constitutional Law": {
    ncbe_code: "COL",
    subtopics: [
      "Due Process",
      "Equal Protection",
      "Commerce Clause",
      "First Amendment",
      "Criminal Procedure",
      "Federal Powers",
      "State Powers",
      "Individual Rights",
    ],
    common_patterns: [
      "Constitutional analysis",
      "Level of scrutiny",
      "Procedural vs substantive",
      "Federal/state authority",
    ],
  },
  Property: {
    ncbe_code: "PRO",
    subtopics: [
      "Real Property",
      "Future Interests",
      "Landlord-Tenant",
      "Easements",
      "Mortgages",
      "Recording Acts",
      "Adverse Possession",
      "Zoning",
    ],
    common_patterns: [
      "Title issues",
      "Interest analysis",
      "Recording priority",
      "Rights and duties",
    ],
  },
};

// Generate comprehensive system prompts for each question type
const generateSystemPrompt = (questionType, subject, subtopic, difficulty) => {
  const basePrompt = `You are an expert bar exam question writer with 20+ years of experience creating NCBE-style questions. You specialize in ${subject} law and understand the current testing patterns, difficulty progression, and common student mistakes.

CRITICAL REQUIREMENTS:
- Follow NCBE question format exactly
- Create realistic, complex fact patterns that mirror actual bar exam questions
- Ensure all four answer choices are plausible to someone who partially understands the law
- Make incorrect answers contain common misconceptions or rule misapplications
- Include current legal standards and recent developments
- Use precise legal terminology
- Ensure questions test application, not just memorization

Subject: ${subject}
Subtopic: ${subtopic}
Difficulty: ${difficulty}
Question Type: ${questionType}`;

  if (questionType === "MBE") {
    return (
      basePrompt +
      `

MBE-SPECIFIC REQUIREMENTS:
- Question stem should be 150-300 words
- Create a realistic scenario with specific facts
- End with a clear, single question
- Provide exactly 4 answer choices (A, B, C, D)
- Make one choice clearly correct for someone who knows the law
- Make other choices wrong but tempting
- Include detailed explanation referencing specific rules, cases, or statutes
- Time allocation: 90 seconds per question
- Test rule application in realistic contexts`
    );
  } else if (questionType === "Essay") {
    return (
      basePrompt +
      `

ESSAY-SPECIFIC REQUIREMENTS:
- Create a comprehensive fact pattern (400-800 words)
- Include multiple legal issues within ${subject}
- Provide clear call of the question
- Include suggested outline with major issues to address
- Estimate 30-45 minutes completion time
- Create realistic client scenario or litigation context
- Include cross-cutting issues that require issue spotting
- Provide model answer structure and key points`
    );
  } else if (questionType === "Performance Test") {
    return (
      basePrompt +
      `

PERFORMANCE TEST REQUIREMENTS:
- Create realistic legal task (memo, brief, contract, etc.)
- Provide comprehensive file with:
  * Task memo from supervisor
  * Relevant cases, statutes, regulations
  * Client documents and correspondence
  * Supporting materials
- Task should require 90 minutes
- Include specific instructions and format requirements
- Create materials that require analysis, synthesis, and application
- Include both favorable and unfavorable authorities
- Realistic practice context (law firm, government, etc.)`
    );
  }
};

// Generate questions using AI
async function generateQuestions(
  subject,
  questionType,
  count,
  difficulty,
  subtopics,
) {
  const questions = [];
  const config = SUBJECT_CONFIGS[subject];

  if (!config) {
    throw new Error(`Unknown subject: ${subject}`);
  }

  // Generate questions in batches of 5 to ensure variety
  const batchSize = Math.min(5, count);
  const batches = Math.ceil(count / batchSize);

  for (let batch = 0; batch < batches; batch++) {
    const remainingQuestions = Math.min(batchSize, count - batch * batchSize);
    const selectedSubtopics = subtopics || config.subtopics;

    for (let i = 0; i < remainingQuestions; i++) {
      const subtopic =
        selectedSubtopics[Math.floor(Math.random() * selectedSubtopics.length)];
      const systemPrompt = generateSystemPrompt(
        questionType,
        subject,
        subtopic,
        difficulty,
      );

      let userPrompt = "";
      let jsonSchema = null;

      if (questionType === "MBE") {
        userPrompt = `Generate 1 high-quality MBE question for ${subject} - ${subtopic}. 
        
        Create a realistic fact pattern that could appear on the actual bar exam. The scenario should involve ${subtopic} and test practical application of legal rules.
        
        Requirements:
        - Realistic parties, dates, locations, amounts
        - Multiple legal concepts within the subtopic
        - Clear timeline of events
        - Specific facts that matter for legal analysis
        - Professional context (business, litigation, etc.)
        
        Make this question challenging but fair, requiring students to:
        1. Identify the correct legal rule
        2. Apply it to complex facts  
        3. Distinguish from similar but inapplicable rules
        4. Avoid common misconceptions`;

        jsonSchema = {
          name: "mbe_question",
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              fact_pattern: { type: "string" },
              question: { type: "string" },
              option_a: { type: "string" },
              option_b: { type: "string" },
              option_c: { type: "string" },
              option_d: { type: "string" },
              correct_answer: { type: "number" },
              explanation: { type: "string" },
              rule_tested: { type: "string" },
              key_concepts: {
                type: "array",
                items: { type: "string" },
              },
              difficulty_justification: { type: "string" },
              estimated_time_seconds: { type: "number" },
              common_mistakes: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: [
              "title",
              "fact_pattern",
              "question",
              "option_a",
              "option_b",
              "option_c",
              "option_d",
              "correct_answer",
              "explanation",
              "rule_tested",
              "key_concepts",
              "difficulty_justification",
              "estimated_time_seconds",
              "common_mistakes",
            ],
            additionalProperties: false,
          },
        };
      } else if (questionType === "Essay") {
        userPrompt = `Generate 1 comprehensive essay question for ${subject} - ${subtopic}.
        
        Create a realistic scenario that involves multiple issues within ${subject}. The fact pattern should be rich enough to generate a full essay response covering several subtopics and require sophisticated legal analysis.
        
        The scenario should:
        - Present a complex legal situation
        - Involve multiple parties with competing interests  
        - Include both clear and ambiguous facts
        - Require students to spot multiple issues
        - Test both rule knowledge and application skills
        - Be realistic to current legal practice`;

        jsonSchema = {
          name: "essay_question",
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              fact_pattern: { type: "string" },
              call_of_question: { type: "string" },
              suggested_outline: {
                type: "array",
                items: { type: "string" },
              },
              key_issues: {
                type: "array",
                items: { type: "string" },
              },
              model_answer_points: {
                type: "array",
                items: { type: "string" },
              },
              grading_criteria: {
                type: "array",
                items: { type: "string" },
              },
              estimated_time_minutes: { type: "number" },
              difficulty_justification: { type: "string" },
              cross_cutting_issues: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: [
              "title",
              "fact_pattern",
              "call_of_question",
              "suggested_outline",
              "key_issues",
              "model_answer_points",
              "grading_criteria",
              "estimated_time_minutes",
              "difficulty_justification",
              "cross_cutting_issues",
            ],
            additionalProperties: false,
          },
        };
      } else if (questionType === "Performance Test") {
        userPrompt = `Generate 1 realistic Performance Test for ${subject} - ${subtopic}.
        
        Create a complete PT with:
        1. Task memorandum from supervising attorney
        2. File containing relevant documents
        3. Library with cases, statutes, and secondary authorities
        4. Realistic legal task (memo, brief, contract analysis, etc.)
        
        The PT should:
        - Require 90 minutes to complete
        - Test practical legal skills
        - Include both favorable and unfavorable authorities
        - Require synthesis of multiple sources
        - Present a realistic practice scenario`;

        jsonSchema = {
          name: "performance_test",
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              task_memo: { type: "string" },
              task_type: { type: "string" },
              client_info: { type: "string" },
              file_materials: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    document_type: { type: "string" },
                    content: { type: "string" },
                  },
                  required: ["document_type", "content"],
                  additionalProperties: false,
                },
              },
              library_materials: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    source_type: { type: "string" },
                    title: { type: "string" },
                    content: { type: "string" },
                  },
                  required: ["source_type", "title", "content"],
                  additionalProperties: false,
                },
              },
              format_requirements: {
                type: "array",
                items: { type: "string" },
              },
              skills_tested: {
                type: "array",
                items: { type: "string" },
              },
              estimated_time_minutes: { type: "number" },
            },
            required: [
              "title",
              "task_memo",
              "task_type",
              "client_info",
              "file_materials",
              "library_materials",
              "format_requirements",
              "skills_tested",
              "estimated_time_minutes",
            ],
            additionalProperties: false,
          },
        };
      }

      try {
        const response = await fetch(
          "/integrations/chat-gpt/conversationgpt4",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
              ],
              json_schema: jsonSchema,
            }),
          },
        );

        const result = await response.json();
        if (result.status && result.choices?.[0]?.message?.content) {
          const questionData = JSON.parse(result.choices[0].message.content);

          // Format the question for database insertion
          const formattedQuestion = await formatQuestionForDB(
            questionData,
            subject,
            subtopic,
            questionType,
            difficulty,
            config.ncbe_code,
          );

          questions.push(formattedQuestion);
        }
      } catch (error) {
        console.error(
          `Error generating question ${i + 1} in batch ${batch + 1}:`,
          error,
        );
        // Continue with other questions even if one fails
      }

      // Add small delay between requests to avoid rate limiting
      if (i < remainingQuestions - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  }

  return questions;
}

// Format generated question data for database insertion
async function formatQuestionForDB(
  questionData,
  subject,
  subtopic,
  questionType,
  difficulty,
  ncbeCode,
) {
  if (questionType === "MBE") {
    return {
      question_type: "MBE",
      subject: subject,
      subtopic: subtopic,
      ncbe_subject_code: ncbeCode,
      title: questionData.title,
      question: questionData.fact_pattern + "\n\n" + questionData.question,
      option_a: questionData.option_a,
      option_b: questionData.option_b,
      option_c: questionData.option_c,
      option_d: questionData.option_d,
      correct_answer: questionData.correct_answer,
      explanation: questionData.explanation,
      rule_tested: questionData.rule_tested,
      difficulty_level: difficulty,
      estimated_time: questionData.estimated_time_seconds || 90,
      key_issues: questionData.key_concepts || [],
      skills_tested: ["Legal Analysis", "Rule Application", "Fact Analysis"],
      answer_explanations: {
        correct_explanation: questionData.explanation,
        common_mistakes: questionData.common_mistakes || [],
        difficulty_notes: questionData.difficulty_justification,
      },
      question_bank: "ai_generated",
      quality_score: 75, // Initial score, to be reviewed
    };
  } else if (questionType === "Essay") {
    return {
      question_type: "Essay",
      subject: subject,
      subtopic: subtopic,
      ncbe_subject_code: ncbeCode,
      title: questionData.title,
      fact_pattern: questionData.fact_pattern,
      question: questionData.call_of_question,
      suggested_outline: questionData.suggested_outline || [],
      key_issues: questionData.key_issues || [],
      grading_criteria: questionData.grading_criteria || [],
      model_answer_length: `${questionData.estimated_time_minutes || 45} minutes`,
      difficulty_level: difficulty,
      estimated_time: (questionData.estimated_time_minutes || 45) * 60, // Convert to seconds
      skills_tested: [
        "Issue Spotting",
        "Legal Analysis",
        "Writing",
        "Rule Application",
      ],
      subject_areas: questionData.cross_cutting_issues || [subject],
      question_bank: "ai_generated",
      quality_score: 75,
    };
  } else if (questionType === "Performance Test") {
    return {
      question_type: "Performance Test",
      subject: subject,
      subtopic: subtopic,
      ncbe_subject_code: ncbeCode,
      title: questionData.title,
      task: questionData.task_memo,
      fact_pattern: questionData.client_info,
      format: questionData.task_type,
      materials_provided: [
        ...(questionData.file_materials?.map(
          (m) => `File: ${m.document_type}`,
        ) || []),
        ...(questionData.library_materials?.map((m) => `Library: ${m.title}`) ||
          []),
      ],
      skills_tested: questionData.skills_tested || [],
      grading_criteria: questionData.format_requirements || [],
      difficulty_level: difficulty,
      estimated_time: (questionData.estimated_time_minutes || 90) * 60,
      question_bank: "ai_generated",
      quality_score: 75,
      sample_library:
        questionData.library_materials?.map((m) => ({
          type: m.source_type,
          title: m.title,
          content: m.content,
        })) || [],
    };
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // More flexible admin check - allow any authenticated user for now
    // TODO: Implement proper admin role checking
    // const isAdmin = session.user.email === "admin@barprep.com";
    // if (!isAdmin) {
    //   return Response.json({ error: "Admin access required" }, { status: 403 });
    // }

    const {
      subject,
      question_type,
      count = 10,
      difficulty = "medium",
      subtopics,
      batch_name,
    } = await request.json();

    if (!subject || !question_type) {
      return Response.json(
        {
          error: "Subject and question_type are required",
        },
        { status: 400 },
      );
    }

    if (!SUBJECT_CONFIGS[subject]) {
      return Response.json(
        {
          error: `Invalid subject. Must be one of: ${Object.keys(SUBJECT_CONFIGS).join(", ")}`,
        },
        { status: 400 },
      );
    }

    if (!["MBE", "Essay", "Performance Test"].includes(question_type)) {
      return Response.json(
        {
          error: "question_type must be MBE, Essay, or Performance Test",
        },
        { status: 400 },
      );
    }

    // Create generation batch record
    const [batch] = await sql`
      INSERT INTO question_generation_batches (
        batch_name, subject, question_type, target_count, 
        generation_params, created_by
      ) VALUES (
        ${batch_name || `${subject} ${question_type} ${new Date().toISOString()}`},
        ${subject}, ${question_type}, ${count},
        ${JSON.stringify({ difficulty, subtopics })},
        ${session.user.email}
      ) RETURNING id
    `;

    // Generate questions
    console.log(
      `Starting generation of ${count} ${question_type} questions for ${subject}`,
    );
    const questions = await generateQuestions(
      subject,
      question_type,
      count,
      difficulty,
      subtopics,
    );
    console.log(`Generated ${questions.length} questions`);

    // Insert questions into database
    const insertedQuestions = [];
    for (const questionData of questions) {
      try {
        const [inserted] = await sql`
          INSERT INTO bar_exam_questions (
            question_type, subject, subtopic, ncbe_subject_code, title,
            question, fact_pattern, task, format,
            option_a, option_b, option_c, option_d, correct_answer, explanation,
            rule_tested, suggested_outline, key_issues, grading_criteria,
            model_answer_length, materials_provided, skills_tested, subject_areas,
            difficulty_level, estimated_time, question_bank, quality_score,
            answer_explanations, sample_library, is_premium
          ) VALUES (
            ${questionData.question_type}, ${questionData.subject}, ${questionData.subtopic},
            ${questionData.ncbe_subject_code}, ${questionData.title},
            ${questionData.question || null}, ${questionData.fact_pattern || null}, 
            ${questionData.task || null}, ${questionData.format || null},
            ${questionData.option_a || null}, ${questionData.option_b || null}, 
            ${questionData.option_c || null}, ${questionData.option_d || null},
            ${questionData.correct_answer || null}, ${questionData.explanation || null},
            ${questionData.rule_tested || null}, ${questionData.suggested_outline || []},
            ${questionData.key_issues || []}, ${questionData.grading_criteria || []},
            ${questionData.model_answer_length || null}, ${questionData.materials_provided || []},
            ${questionData.skills_tested || []}, ${questionData.subject_areas || []},
            ${questionData.difficulty_level}, ${questionData.estimated_time},
            ${questionData.question_bank}, ${questionData.quality_score},
            ${JSON.stringify(questionData.answer_explanations || {})},
            ${JSON.stringify(questionData.sample_library || [])}, ${true}
          ) RETURNING id, title, subject, question_type
        `;
        insertedQuestions.push(inserted);
      } catch (insertError) {
        console.error("Error inserting question:", insertError);
        // Continue with other questions
      }
    }

    // Update batch status
    await sql`
      UPDATE question_generation_batches 
      SET generated_count = ${insertedQuestions.length},
          status = 'completed',
          completed_at = CURRENT_TIMESTAMP
      WHERE id = ${batch.id}
    `;

    return Response.json({
      success: true,
      batch_id: batch.id,
      generated_count: insertedQuestions.length,
      target_count: count,
      questions: insertedQuestions.map((q) => ({
        id: q.id,
        title: q.title,
        subject: q.subject,
        type: q.question_type,
      })),
    });
  } catch (error) {
    console.error("Error in question generation:", error);
    return Response.json(
      {
        error: "Failed to generate questions",
        details: error.message,
      },
      { status: 500 },
    );
  }
}
