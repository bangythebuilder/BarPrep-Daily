import sql from "@/app/api/utils/sql";

// Import rules from various formats (JSON, CSV data, and flashcard formats)
export async function POST(request) {
  try {
    const { format, data, source, validate = true } = await request.json();

    if (!format || !data) {
      return Response.json(
        { success: false, error: "Format and data are required" },
        { status: 400 },
      );
    }

    let rules = [];

    // Parse different input formats
    switch (format.toLowerCase()) {
      case "json":
        rules = Array.isArray(data) ? data : [data];
        break;

      case "csv":
        rules = parseCSVRules(data);
        break;

      case "barbri":
        rules = parseBarbriFormat(data);
        break;

      case "kaplan":
        rules = parseKaplanFormat(data);
        break;

      case "themis":
        rules = parseThemisFormat(data);
        break;

      // New flashcard format support
      case "quizlet":
        rules = parseQuizletFormat(data);
        break;

      case "anki":
        rules = parseAnkiFormat(data);
        break;

      case "studyblue":
        rules = parseStudyBlueFormat(data);
        break;

      case "cram":
        rules = parseCramFormat(data);
        break;

      case "brainscape":
        rules = parseBrainscapeFormat(data);
        break;

      case "flashcards":
        rules = parseGenericFlashcardFormat(data);
        break;

      default:
        return Response.json(
          {
            success: false,
            error:
              "Unsupported format. Supported: json, csv, barbri, kaplan, themis, quizlet, anki, studyblue, cram, brainscape, flashcards",
          },
          { status: 400 },
        );
    }

    // Validate rule structure
    const validationErrors = [];
    const validatedRules = [];

    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      const errors = validateRule(rule, i);

      if (errors.length > 0) {
        validationErrors.push(...errors);
        if (validate) continue; // Skip invalid rules if validation is strict
      }

      // Sanitize and normalize the rule
      const normalizedRule = normalizeRule(rule);
      validatedRules.push(normalizedRule);
    }

    if (validate && validationErrors.length > 0) {
      return Response.json(
        {
          success: false,
          error: "Validation failed",
          validation_errors: validationErrors,
          valid_rules_count: validatedRules.length,
          total_rules_count: rules.length,
        },
        { status: 400 },
      );
    }

    // Insert rules into database
    const insertedRules = [];
    let skippedRules = 0;

    for (const rule of validatedRules) {
      try {
        const result = await sql`
          INSERT INTO rules (
            track, title, rule_text, applies_example, does_not_apply_example,
            question, option_a, option_b, option_c, option_d, correct_answer,
            rationale, difficulty_level, is_premium
          ) VALUES (
            ${rule.track}, ${rule.title}, ${rule.rule_text}, ${rule.applies_example}, 
            ${rule.does_not_apply_example}, ${rule.question}, ${rule.option_a}, 
            ${rule.option_b}, ${rule.option_c}, ${rule.option_d}, ${rule.correct_answer},
            ${rule.rationale}, ${rule.difficulty_level || "medium"}, ${rule.is_premium || false}
          ) RETURNING id, title, track
        `;

        insertedRules.push(result[0]);
      } catch (dbError) {
        skippedRules++;
        console.error("Database insert error for rule:", rule.title, dbError);
      }
    }

    return Response.json({
      success: true,
      message: `Successfully imported ${insertedRules.length} rules from ${source || format}`,
      data: {
        imported_count: insertedRules.length,
        skipped_count: skippedRules,
        validation_errors_count: validationErrors.length,
        imported_rules: insertedRules.slice(0, 5), // Show first 5 for preview
        source: source || format,
      },
    });
  } catch (error) {
    console.error("Error importing rules:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to import rules",
        details: error.message,
      },
      { status: 500 },
    );
  }
}

// Helper function to parse CSV format
function parseCSVRules(csvData) {
  const lines = csvData.split("\n").filter((line) => line.trim());
  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
  const rules = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length >= headers.length) {
      const rule = {};
      headers.forEach((header, index) => {
        rule[header.toLowerCase().replace(/ /g, "_")] = values[index] || "";
      });
      rules.push(rule);
    }
  }

  return rules;
}

// Helper function to parse CSV line (handles quoted values)
function parseCSVLine(line) {
  const values = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      values.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current.trim());
  return values.map((v) => v.replace(/^"|"$/g, ""));
}

// Helper function to parse BARBRI format
function parseBarbriFormat(data) {
  // BARBRI-specific parsing logic
  if (data.rules) return data.rules;
  if (data.questions) {
    return data.questions.map((q) => ({
      track: q.subject || "General",
      title: q.rule_title || "Untitled Rule",
      rule_text: q.rule_statement || "",
      applies_example: q.example_applies || "",
      does_not_apply_example: q.example_not_applies || "",
      question: q.question_text || "",
      option_a: q.choices?.[0] || "",
      option_b: q.choices?.[1] || "",
      option_c: q.choices?.[2] || "",
      option_d: q.choices?.[3] || "",
      correct_answer: q.correct_choice_index || 0,
      rationale: q.explanation || "",
      difficulty_level: q.difficulty || "medium",
    }));
  }
  return [];
}

// Helper function to parse Kaplan format
function parseKaplanFormat(data) {
  // Kaplan-specific parsing logic
  if (data.items) {
    return data.items.map((item) => ({
      track: item.area_of_law || "General",
      title: item.rule_name || "Untitled Rule",
      rule_text: item.black_letter_law || "",
      applies_example: item.application_example || "",
      does_not_apply_example: item.counter_example || "",
      question: item.test_question || "",
      option_a: item.answer_choices?.A || "",
      option_b: item.answer_choices?.B || "",
      option_c: item.answer_choices?.C || "",
      option_d: item.answer_choices?.D || "",
      correct_answer: ["A", "B", "C", "D"].indexOf(item.correct_answer) || 0,
      rationale: item.explanation || "",
      difficulty_level: item.level || "medium",
    }));
  }
  return [];
}

// Helper function to parse Themis format
function parseThemisFormat(data) {
  // Themis-specific parsing logic
  if (data.content) {
    return data.content.map((content) => ({
      track: content.subject_area || "General",
      title: content.rule_title || "Untitled Rule",
      rule_text: content.rule_description || "",
      applies_example: content.positive_example || "",
      does_not_apply_example: content.negative_example || "",
      question: content.practice_question || "",
      option_a: content.options?.[0]?.text || "",
      option_b: content.options?.[1]?.text || "",
      option_c: content.options?.[2]?.text || "",
      option_d: content.options?.[3]?.text || "",
      correct_answer: content.options?.findIndex((opt) => opt.is_correct) || 0,
      rationale: content.answer_explanation || "",
      difficulty_level: content.complexity || "medium",
    }));
  }
  return [];
}

// New flashcard format parsers

// Helper function to parse Quizlet format
function parseQuizletFormat(data) {
  const lines = data.split("\n").filter((line) => line.trim());

  return lines.map((line, index) => {
    // Quizlet exports as tab-separated or pipe-separated values
    const separators = ["\t", "|", ";;", " - ", ": "];
    let term = "",
      definition = "";

    for (const sep of separators) {
      if (line.includes(sep)) {
        const parts = line.split(sep);
        term = parts[0]?.trim() || "";
        definition = parts.slice(1).join(sep).trim() || "";
        break;
      }
    }

    // If no separator found, treat whole line as term
    if (!term && !definition) {
      term = line.trim();
      definition = "Definition not provided";
    }

    const smartMapping = smartMapFlashcard(term, definition);

    return {
      track: smartMapping.track,
      title: term || `Imported Rule ${index + 1}`,
      rule_text: definition || "Rule definition not provided",
      applies_example: smartMapping.appliesExample,
      does_not_apply_example: smartMapping.doesNotApplyExample,
      question: `What is the rule regarding: ${term}?`,
      option_a: definition || "Correct answer",
      option_b: "This rule does not apply in this situation",
      option_c: "Insufficient information to determine",
      option_d: "Must be decided on a case-by-case basis",
      correct_answer: 0,
      rationale: `Based on imported flashcard: ${term} - ${definition}`,
      difficulty_level: smartMapping.difficulty,
      is_premium: false,
    };
  });
}

// Helper function to parse Anki format
function parseAnkiFormat(data) {
  let flashcards = [];

  try {
    // Try to parse as JSON first (Anki can export as JSON)
    const parsed = JSON.parse(data);
    if (parsed.notes) {
      flashcards = parsed.notes;
    } else if (Array.isArray(parsed)) {
      flashcards = parsed;
    }
  } catch {
    // Fall back to text parsing
    const lines = data.split("\n").filter((line) => line.trim());
    flashcards = lines.map((line) => {
      const parts = line.split("\t");
      return {
        front: parts[0] || "",
        back: parts[1] || "",
        tags: parts[2] || "",
      };
    });
  }

  return flashcards.map((card, index) => {
    const term = card.front || card.question || card.term || "";
    const definition = card.back || card.answer || card.definition || "";
    const tags = card.tags || card.deck || "";

    const smartMapping = smartMapFlashcard(term, definition, tags);

    return {
      track: smartMapping.track,
      title: term || `Imported Rule ${index + 1}`,
      rule_text: definition || "Rule definition not provided",
      applies_example: smartMapping.appliesExample,
      does_not_apply_example: smartMapping.doesNotApplyExample,
      question: `Which of the following best describes: ${term}?`,
      option_a: definition || "Correct answer",
      option_b: "This concept does not apply here",
      option_c: "More information needed",
      option_d: "Case-specific determination required",
      correct_answer: 0,
      rationale: `From Anki deck: ${term} - ${definition}`,
      difficulty_level: smartMapping.difficulty,
      is_premium: false,
    };
  });
}

// Helper function to parse StudyBlue format
function parseStudyBlueFormat(data) {
  // StudyBlue typically exports as CSV or JSON
  let flashcards = [];

  try {
    const parsed = JSON.parse(data);
    if (parsed.flashcards) {
      flashcards = parsed.flashcards;
    } else if (Array.isArray(parsed)) {
      flashcards = parsed;
    }
  } catch {
    // Parse as CSV
    flashcards = parseCSVRules(data);
  }

  return flashcards.map((card, index) => {
    const term = card.term || card.front || card.question || "";
    const definition = card.definition || card.back || card.answer || "";
    const category = card.category || card.subject || "";

    const smartMapping = smartMapFlashcard(term, definition, category);

    return {
      track: smartMapping.track,
      title: term || `Imported Rule ${index + 1}`,
      rule_text: definition || "Rule definition not provided",
      applies_example: smartMapping.appliesExample,
      does_not_apply_example: smartMapping.doesNotApplyExample,
      question: `What does this term mean: ${term}?`,
      option_a: definition || "Correct definition",
      option_b: "This term is not legally relevant",
      option_c: "Definition varies by jurisdiction",
      option_d: "Term is obsolete",
      correct_answer: 0,
      rationale: `From StudyBlue: ${term} - ${definition}`,
      difficulty_level: smartMapping.difficulty,
      is_premium: false,
    };
  });
}

// Helper function to parse Cram format
function parseCramFormat(data) {
  const lines = data.split("\n").filter((line) => line.trim());

  return lines.map((line, index) => {
    // Cram uses various separators
    const separators = [" - ", ": ", "\t", ";;"];
    let term = "",
      definition = "";

    for (const sep of separators) {
      if (line.includes(sep)) {
        const parts = line.split(sep);
        term = parts[0]?.trim() || "";
        definition = parts.slice(1).join(sep).trim() || "";
        break;
      }
    }

    if (!term && !definition) {
      term = line.trim();
      definition = "Definition not provided";
    }

    const smartMapping = smartMapFlashcard(term, definition);

    return {
      track: smartMapping.track,
      title: term || `Imported Rule ${index + 1}`,
      rule_text: definition || "Rule definition not provided",
      applies_example: smartMapping.appliesExample,
      does_not_apply_example: smartMapping.doesNotApplyExample,
      question: `In legal context, what is: ${term}?`,
      option_a: definition || "Correct answer",
      option_b: "Not a legal concept",
      option_c: "Requires additional context",
      option_d: "Jurisdiction-dependent",
      correct_answer: 0,
      rationale: `From Cram flashcards: ${term} - ${definition}`,
      difficulty_level: smartMapping.difficulty,
      is_premium: false,
    };
  });
}

// Helper function to parse Brainscape format
function parseBrainscapeFormat(data) {
  try {
    const parsed = JSON.parse(data);
    const flashcards = parsed.cards || parsed.flashcards || parsed;

    return flashcards.map((card, index) => {
      const term = card.question || card.front || card.term || "";
      const definition = card.answer || card.back || card.definition || "";
      const deck = card.deck_name || card.category || "";

      const smartMapping = smartMapFlashcard(term, definition, deck);

      return {
        track: smartMapping.track,
        title: term || `Imported Rule ${index + 1}`,
        rule_text: definition || "Rule definition not provided",
        applies_example: smartMapping.appliesExample,
        does_not_apply_example: smartMapping.doesNotApplyExample,
        question: `What is the correct understanding of: ${term}?`,
        option_a: definition || "Correct understanding",
        option_b: "This is not a valid legal concept",
        option_c: "Meaning depends on specific circumstances",
        option_d: "Concept is no longer applicable",
        correct_answer: 0,
        rationale: `From Brainscape deck: ${term} - ${definition}`,
        difficulty_level: smartMapping.difficulty,
        is_premium: false,
      };
    });
  } catch {
    // Fall back to text parsing
    return parseGenericFlashcardFormat(data);
  }
}

// Helper function to parse generic flashcard format
function parseGenericFlashcardFormat(data) {
  const lines = data.split("\n").filter((line) => line.trim());

  return lines.map((line, index) => {
    // Try multiple separators
    const separators = ["\t", " | ", " - ", ": ", ";;", " :: "];
    let term = "",
      definition = "";

    for (const sep of separators) {
      if (line.includes(sep)) {
        const parts = line.split(sep);
        term = parts[0]?.trim() || "";
        definition = parts.slice(1).join(sep).trim() || "";
        break;
      }
    }

    if (!term && !definition) {
      term = line.trim();
      definition = "Definition not provided";
    }

    const smartMapping = smartMapFlashcard(term, definition);

    return {
      track: smartMapping.track,
      title: term || `Imported Rule ${index + 1}`,
      rule_text: definition || "Rule definition not provided",
      applies_example: smartMapping.appliesExample,
      does_not_apply_example: smartMapping.doesNotApplyExample,
      question: `What is: ${term}?`,
      option_a: definition || "Correct answer",
      option_b: "Not applicable",
      option_c: "Context dependent",
      option_d: "Undefined",
      correct_answer: 0,
      rationale: `Imported flashcard: ${term} - ${definition}`,
      difficulty_level: smartMapping.difficulty,
      is_premium: false,
    };
  });
}

// Smart mapping function to detect tracks and generate examples
function smartMapFlashcard(term, definition, additionalContext = "") {
  const content = `${term} ${definition} ${additionalContext}`.toLowerCase();

  // Track detection keywords
  const trackMapping = {
    Evidence: [
      "hearsay",
      "witness",
      "testimony",
      "objection",
      "admissible",
      "relevance",
      "authentication",
      "privilege",
      "impeachment",
      "foundation",
      "expert witness",
      "character evidence",
      "habit",
      "subsequent remedial measures",
      "settlement",
      "plea bargain",
      "liability insurance",
      "rule 403",
      "rule 404",
      "rule 801",
    ],
    Contracts: [
      "offer",
      "acceptance",
      "consideration",
      "breach",
      "damages",
      "specific performance",
      "contract",
      "agreement",
      "promise",
      "bargain",
      "promisor",
      "promisee",
      "material breach",
      "anticipatory breach",
      "impossibility",
      "frustration",
      "unconscionable",
      "statute of frauds",
      "parol evidence",
      "third party beneficiary",
    ],
    Torts: [
      "negligence",
      "liability",
      "damages",
      "duty",
      "breach of duty",
      "causation",
      "tort",
      "intentional tort",
      "battery",
      "assault",
      "false imprisonment",
      "defamation",
      "invasion of privacy",
      "strict liability",
      "products liability",
      "premises liability",
      "nuisance",
      "trespass",
      "conversion",
    ],
    "Criminal Law": [
      "mens rea",
      "actus reus",
      "felony",
      "misdemeanor",
      "intent",
      "malice",
      "criminal",
      "crime",
      "murder",
      "manslaughter",
      "robbery",
      "burglary",
      "larceny",
      "assault",
      "conspiracy",
      "attempt",
      "accomplice",
      "solicitation",
      "self-defense",
      "duress",
      "necessity",
      "insanity",
      "entrapment",
    ],
    Property: [
      "property",
      "estate",
      "fee simple",
      "life estate",
      "easement",
      "covenant",
      "real property",
      "personal property",
      "bailment",
      "landlord",
      "tenant",
      "lease",
      "mortgage",
      "deed",
      "title",
      "adverse possession",
      "eminent domain",
      "zoning",
      "fixture",
      "joint tenancy",
      "tenancy in common",
    ],
    "Constitutional Law": [
      "constitution",
      "amendment",
      "due process",
      "equal protection",
      "commerce clause",
      "first amendment",
      "fourth amendment",
      "fifth amendment",
      "fourteenth amendment",
      "supreme court",
      "judicial review",
      "separation of powers",
      "federalism",
      "interstate commerce",
      "substantive due process",
      "procedural due process",
      "strict scrutiny",
      "intermediate scrutiny",
      "rational basis",
    ],
  };

  // Detect track
  let detectedTrack = "General";
  let maxMatches = 0;

  for (const [track, keywords] of Object.entries(trackMapping)) {
    const matches = keywords.filter((keyword) =>
      content.includes(keyword),
    ).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      detectedTrack = track;
    }
  }

  // Generate contextual examples based on detected track
  const examples = generateTrackExamples(detectedTrack, term, definition);

  // Determine difficulty based on content complexity
  const difficulty = determineDifficulty(content);

  return {
    track: detectedTrack,
    appliesExample: examples.applies,
    doesNotApplyExample: examples.doesNotApply,
    difficulty: difficulty,
  };
}

// Generate track-specific examples
function generateTrackExamples(track, term, definition) {
  const examples = {
    Evidence: {
      applies: `In a trial where ${term} is relevant, ${definition}`,
      doesNotApply: `When ${term} is not offered for its truth or lacks foundation`,
    },
    Contracts: {
      applies: `When parties form an agreement involving ${term}, ${definition}`,
      doesNotApply: `If there is no consideration or the contract is unconscionable`,
    },
    Torts: {
      applies: `A defendant may be liable for ${term} when ${definition}`,
      doesNotApply: `No liability exists if duty, breach, causation, or damages are absent`,
    },
    "Criminal Law": {
      applies: `A defendant is guilty of ${term} when ${definition}`,
      doesNotApply: `If mens rea or actus reus elements are not satisfied`,
    },
    Property: {
      applies: `Property rights in ${term} exist when ${definition}`,
      doesNotApply: `If ownership requirements or legal title are not established`,
    },
    "Constitutional Law": {
      applies: `${term} applies when government action ${definition}`,
      doesNotApply: `If no state action exists or constitutional protection doesn't apply`,
    },
  };

  return (
    examples[track] || {
      applies: `The concept of ${term} applies when ${definition}`,
      doesNotApply: `${term} does not apply when the factual circumstances differ`,
    }
  );
}

// Determine difficulty level based on content complexity
function determineDifficulty(content) {
  const basicTerms = [
    "basic",
    "simple",
    "fundamental",
    "elementary",
    "introduction",
  ];
  const advancedTerms = [
    "complex",
    "advanced",
    "sophisticated",
    "nuanced",
    "exception",
    "doctrine",
  ];

  const hasBasic = basicTerms.some((term) => content.includes(term));
  const hasAdvanced = advancedTerms.some((term) => content.includes(term));

  if (hasAdvanced) return "hard";
  if (hasBasic) return "easy";
  return "medium";
}

// Helper function to validate rule structure
function validateRule(rule, index) {
  const errors = [];
  const requiredFields = [
    "track",
    "title",
    "rule_text",
    "question",
    "option_a",
    "option_b",
    "option_c",
    "option_d",
    "correct_answer",
  ];

  requiredFields.forEach((field) => {
    if (!rule[field] && rule[field] !== 0) {
      errors.push(`Rule ${index + 1}: Missing required field '${field}'`);
    }
  });

  // Validate correct_answer range
  if (rule.correct_answer !== undefined) {
    const correctAnswer = parseInt(rule.correct_answer);
    if (isNaN(correctAnswer) || correctAnswer < 0 || correctAnswer > 3) {
      errors.push(`Rule ${index + 1}: correct_answer must be 0, 1, 2, or 3`);
    }
  }

  return errors;
}

// Helper function to normalize rule data
function normalizeRule(rule) {
  return {
    track: String(rule.track || "General").trim(),
    title: String(rule.title || "Untitled Rule").trim(),
    rule_text: String(rule.rule_text || "").trim(),
    applies_example: String(rule.applies_example || "").trim(),
    does_not_apply_example: String(rule.does_not_apply_example || "").trim(),
    question: String(rule.question || "").trim(),
    option_a: String(rule.option_a || "").trim(),
    option_b: String(rule.option_b || "").trim(),
    option_c: String(rule.option_c || "").trim(),
    option_d: String(rule.option_d || "").trim(),
    correct_answer: parseInt(rule.correct_answer) || 0,
    rationale: String(rule.rationale || "").trim(),
    difficulty_level: String(rule.difficulty_level || "medium").toLowerCase(),
    is_premium: Boolean(rule.is_premium || false),
  };
}

// Get import format examples
export async function GET() {
  try {
    const examples = {
      json_format: {
        description: "Array of rule objects",
        example: [
          {
            track: "Evidence",
            title: "Hearsay Rule",
            rule_text:
              "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted.",
            applies_example:
              "A witness testifies that someone told them 'The car was speeding.'",
            does_not_apply_example:
              "A witness testifies about what they personally observed.",
            question: "What is hearsay?",
            option_a: "Any out-of-court statement",
            option_b: "An out-of-court statement offered for its truth",
            option_c: "Only written statements",
            option_d: "Statements by parties only",
            correct_answer: 1,
            rationale:
              "Hearsay requires both out-of-court statement and offer for truth of matter asserted.",
          },
        ],
      },
      csv_format: {
        description:
          "CSV with headers: track,title,rule_text,applies_example,does_not_apply_example,question,option_a,option_b,option_c,option_d,correct_answer,rationale",
        example:
          "track,title,rule_text,question,option_a,option_b,option_c,option_d,correct_answer\nEvidence,Hearsay Rule,Hearsay is an out-of-court statement...,What is hearsay?,Any statement,Out-of-court for truth,Written only,Party statements,1",
      },
      supported_sources: [
        "BARBRI",
        "Kaplan",
        "Themis",
        "UWorld",
        "AdaptiBar",
        "BarMax",
        "Pieper",
        "Custom JSON",
        "CSV Export",
      ],
    };

    return Response.json({
      success: true,
      data: examples,
    });
  } catch (error) {
    console.error("Error fetching import examples:", error);
    return Response.json(
      { success: false, error: "Failed to fetch examples" },
      { status: 500 },
    );
  }
}
