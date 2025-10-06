import sql from '@/app/api/utils/sql';

// Admin endpoint to generate more legal rules
export async function POST(request) {
  try {
    const { track, count = 10 } = await request.json();

    if (!track) {
      return Response.json(
        { success: false, error: 'Track is required' },
        { status: 400 }
      );
    }

    // Pre-built rule templates for different legal areas
    const ruleTemplates = {
      'Evidence': [
        {
          title: 'Excited Utterance Exception',
          rule_text: 'Statements made under the stress of excitement caused by a startling event are admissible as an exception to the hearsay rule.',
          applies_example: 'A car accident victim immediately screams "He ran the red light!" while still in shock.',
          does_not_apply_example: 'A witness makes a statement about an accident three hours later after calming down.',
          question: 'For an excited utterance exception, what is required?',
          option_a: 'The statement must be made under oath',
          option_b: 'The statement must relate to a startling event made while under stress',
          option_c: 'The statement must be corroborated',
          option_d: 'The declarant must be unavailable',
          correct_answer: 1,
          rationale: 'Excited utterances require a startling event and statement made while under the stress of excitement, providing reliability through spontaneity.'
        },
        {
          title: 'Attorney-Client Privilege',
          rule_text: 'Communications between attorney and client made for the purpose of obtaining legal advice are privileged and protected from disclosure.',
          applies_example: 'A client tells her lawyer about past criminal activity during a confidential consultation.',
          does_not_apply_example: 'A client discusses business matters with a lawyer in front of third parties.',
          question: 'Attorney-client privilege protects:',
          option_a: 'All communications with any lawyer',
          option_b: 'Confidential communications for legal advice',
          option_c: 'Only communications about pending litigation',
          option_d: 'Communications only if the client pays a retainer',
          correct_answer: 1,
          rationale: 'The privilege protects confidential communications made for legal advice, encouraging open communication necessary for effective representation.'
        }
      ],
      'Contracts': [
        {
          title: 'Mailbox Rule',
          rule_text: 'An acceptance is effective when sent if properly addressed and using an authorized means of communication.',
          applies_example: 'A properly addressed acceptance letter becomes effective when mailed, even if the offeror never receives it.',
          does_not_apply_example: 'A rejection sent by email when the offer specified mail-only responses.',
          question: 'Under the mailbox rule, when is acceptance effective?',
          option_a: 'When received by the offeror',
          option_b: 'When sent by the offeree if properly sent',
          option_c: 'Only when acknowledged by the offeror',
          option_d: 'When the contract is signed',
          correct_answer: 1,
          rationale: 'The mailbox rule makes acceptance effective upon dispatch to provide certainty and protect offerees who reasonably rely on their acceptance.'
        },
        {
          title: 'Consideration Requirement',
          rule_text: 'Valid consideration requires a bargained-for exchange of something of legal value between the parties.',
          applies_example: 'A promise to pay $100 in exchange for a promise to deliver goods constitutes valid consideration.',
          does_not_apply_example: 'A promise to make a gift with no exchange required lacks consideration.',
          question: 'What constitutes valid consideration?',
          option_a: 'Any promise made in good faith',
          option_b: 'A bargained-for exchange of legal value',
          option_c: 'Adequate monetary value only',
          option_d: 'Written documentation of the agreement',
          correct_answer: 1,
          rationale: 'Consideration requires both a bargained-for exchange and legal value, distinguishing enforceable contracts from mere gifts.'
        }
      ],
      'Torts': [
        {
          title: 'Intentional Infliction of Emotional Distress',
          rule_text: 'A defendant is liable for intentional infliction of emotional distress if they intentionally or recklessly engage in extreme and outrageous conduct that causes severe emotional distress.',
          applies_example: 'A debt collector repeatedly calls a debtor at work threatening to have them arrested, knowing the debtor could lose their job.',
          does_not_apply_example: 'A store clerk is rude to a customer, causing the customer to feel upset and embarrassed.',
          question: 'What standard applies to intentional infliction of emotional distress?',
          option_a: 'Any conduct causing emotional harm',
          option_b: 'Extreme and outrageous conduct causing severe distress',
          option_c: 'Negligent conduct resulting in emotional injury',
          option_d: 'Conduct that violates social norms',
          correct_answer: 1,
          rationale: 'The tort requires extreme and outrageous conduct and severe emotional distress to avoid trivial claims and protect legitimate expression.'
        }
      ],
      'Criminal Law': [
        {
          title: 'Double Jeopardy Protection',
          rule_text: 'The Double Jeopardy Clause prohibits multiple prosecutions for the same offense after jeopardy has attached.',
          applies_example: 'A defendant acquitted of murder cannot be retried for the same murder by the same jurisdiction.',
          does_not_apply_example: 'A defendant can be prosecuted by both state and federal governments for the same conduct.',
          question: 'Double jeopardy protection prevents:',
          option_a: 'Any retrial after acquittal',
          option_b: 'Multiple prosecutions for the same offense by the same sovereign',
          option_c: 'Appeals by the prosecution',
          option_d: 'Prosecution in different jurisdictions',
          correct_answer: 1,
          rationale: 'Double jeopardy protects against multiple prosecutions by the same sovereign but allows dual sovereignty prosecutions.'
        }
      ],
      'Constitutional Law': [
        {
          title: 'Equal Protection - Rational Basis Review',
          rule_text: 'Under rational basis review, government classifications must be rationally related to a legitimate government purpose.',
          applies_example: 'A law requiring drivers licenses for operating vehicles is rationally related to traffic safety.',
          does_not_apply_example: 'A law prohibiting left-handed people from certain jobs lacks any rational relationship to legitimate purposes.',
          question: 'Rational basis review requires:',
          option_a: 'Compelling government interest',
          option_b: 'Important government interest',
          option_c: 'Legitimate government purpose',
          option_d: 'No government justification needed',
          correct_answer: 2,
          rationale: 'Rational basis is the most deferential standard, requiring only a legitimate purpose and rational relationship.'
        }
      ],
      'Property': [
        {
          title: 'Adverse Possession Elements',
          rule_text: 'Adverse possession requires actual, open and notorious, exclusive, hostile, and continuous possession for the statutory period.',
          applies_example: 'A neighbor openly uses part of adjacent land as a garden for 20 years without permission meets adverse possession requirements.',
          does_not_apply_example: 'Occasional hunting on someone else\'s land does not establish continuous possession.',
          question: 'Adverse possession requires possession that is:',
          option_a: 'Secret and hidden from the true owner',
          option_b: 'Actual, open, exclusive, hostile, and continuous',
          option_c: 'Documented with formal written notice',
          option_d: 'Approved by local government',
          correct_answer: 1,
          rationale: 'These elements ensure the possession is sufficiently notorious to put the true owner on notice and demonstrates intent to claim ownership.'
        }
      ]
    };

    const templates = ruleTemplates[track] || [];
    if (templates.length === 0) {
      return Response.json(
        { success: false, error: 'No templates available for this track' },
        { status: 400 }
      );
    }

    // Insert the rules
    const insertedRules = [];
    const maxRulesToInsert = Math.min(count, templates.length);

    for (let i = 0; i < maxRulesToInsert; i++) {
      const rule = templates[i];
      const result = await sql`
        INSERT INTO rules (
          track, title, rule_text, applies_example, does_not_apply_example,
          question, option_a, option_b, option_c, option_d, correct_answer,
          rationale, difficulty_level, is_premium
        ) VALUES (
          ${track}, ${rule.title}, ${rule.rule_text}, ${rule.applies_example}, 
          ${rule.does_not_apply_example}, ${rule.question}, ${rule.option_a}, 
          ${rule.option_b}, ${rule.option_c}, ${rule.option_d}, ${rule.correct_answer},
          ${rule.rationale}, 'medium', false
        ) RETURNING id, title
      `;
      
      insertedRules.push(result[0]);
    }

    return Response.json({
      success: true,
      message: `Added ${insertedRules.length} rules to ${track}`,
      data: insertedRules
    });

  } catch (error) {
    console.error('Error generating rules:', error);
    return Response.json(
      { success: false, error: 'Failed to generate rules' },
      { status: 500 }
    );
  }
}

// Get available tracks for rule generation
export async function GET() {
  try {
    const availableTracks = [
      'Evidence',
      'Contracts', 
      'Torts',
      'Criminal Law',
      'Constitutional Law',
      'Property',
      'Civil Procedure',
      'Professional Responsibility',
      'Family Law',
      'Corporations',
      'Wills and Trusts',
      'Tax Law'
    ];

    return Response.json({
      success: true,
      data: availableTracks
    });
  } catch (error) {
    console.error('Error fetching tracks:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch tracks' },
      { status: 500 }
    );
  }
}