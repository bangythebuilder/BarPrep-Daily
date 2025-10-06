export const evidenceRules = [
      {
        track: "Evidence",
        title: "Rule Against Hearsay",
        rule_text:
          "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted and is generally inadmissible unless an exception applies.",
        applies_example:
          "A witness testifies that someone told them 'The defendant ran the red light' to prove the defendant ran the red light.",
        does_not_apply_example:
          "A witness testifies about what they personally saw at the accident scene.",
        question: "What constitutes hearsay under Federal Rules of Evidence?",
        option_a: "Any out-of-court statement",
        option_b:
          "An out-of-court statement offered for the truth of the matter asserted",
        option_c: "Only written statements made outside court",
        option_d: "Statements made by parties to litigation",
        correct_answer: 1,
        rationale:
          "Hearsay requires both an out-of-court statement and an offer for the truth of what is asserted, distinguishing it from other out-of-court statements.",
        difficulty_level: "medium",
      },
      {
        track: "Evidence",
        title: "Business Records Exception",
        rule_text:
          "Records of regularly conducted business activity are admissible if made at or near the time by someone with knowledge, kept in regular course of business, and custodian testifies.",
        applies_example:
          "Hospital records of patient treatment maintained in regular course of business and testified to by records custodian.",
        does_not_apply_example:
          "A one-time memo written specifically for litigation purposes.",
        question: "What is required for business records exception?",
        option_a: "Records must be made by the business owner",
        option_b:
          "Records must be made at/near time by knowledgeable person in regular course",
        option_c: "Records must be notarized",
        option_d: "Records must be stored electronically",
        correct_answer: 1,
        rationale:
          "Business records exception requires reliability markers: contemporaneous creation, knowledgeable source, and regular business practice.",
        difficulty_level: "medium",
      },
      {
        track: "Evidence",
        title: "Best Evidence Rule",
        rule_text:
          "To prove the content of a writing, recording, or photograph, the original is required unless it is unavailable for reasons other than bad faith.",
        applies_example:
          "To prove terms of a contract, the original contract must be produced unless lost or destroyed without bad faith.",
        does_not_apply_example:
          "Testifying about events that happened to be recorded, where the recording content itself is not at issue.",
        question: "When does the best evidence rule apply?",
        option_a: "Whenever any document exists",
        option_b:
          "When proving the content of a writing, recording, or photograph",
        option_c: "Only for contracts over $500",
        option_d: "When the original is available",
        correct_answer: 1,
        rationale:
          "Best evidence rule applies when the content of a document is sought to be proved, not when documents merely relate to relevant events.",
        difficulty_level: "hard",
      },
      {
        track: "Evidence",
        title: "Present Sense Impression",
        rule_text:
          "A statement describing or explaining an event or condition made while declarant was perceiving the event or immediately thereafter is admissible.",
        applies_example:
          "A 911 caller saying 'I'm watching a car accident happen right now' while witnessing the crash.",
        does_not_apply_example:
          "A statement made hours after an event describing what happened.",
        question: "What is required for present sense impression exception?",
        option_a: "Statement made within 24 hours",
        option_b: "Statement made while perceiving event or immediately after",
        option_c: "Statement must be written",
        option_d: "Statement must be under oath",
        correct_answer: 1,
        rationale:
          "Present sense impression requires contemporaneous observation and immediate statement to ensure reliability.",
        difficulty_level: "medium",
      },
      {
        track: "Evidence",
        title: "Excited Utterance",
        rule_text:
          "A statement relating to startling event or condition made while declarant was under stress of excitement caused by event or condition is admissible.",
        applies_example:
          "A car accident victim immediately screaming 'That truck ran the red light!' while still in shock.",
        does_not_apply_example:
          "A calm, reflective statement made after emotions have subsided.",
        question: "What distinguishes excited utterance from hearsay?",
        option_a: "Statement must be truthful",
        option_b: "Statement made under stress of exciting event",
        option_c: "Statement must be witnessed",
        option_d: "Statement must concern criminal activity",
        correct_answer: 1,
        rationale:
          "Excited utterance exception relies on spontaneous nature under stress, reducing likelihood of fabrication.",
        difficulty_level: "medium",
      },
    ];
