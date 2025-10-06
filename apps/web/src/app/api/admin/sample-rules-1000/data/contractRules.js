export const contractRules = [
  {
    track: "Contracts",
    title: "Offer and Acceptance",
    rule_text:
      "A contract is formed when an offer is accepted. The acceptance must mirror the terms of the offer under common law.",
    applies_example:
      "A offers to sell car for $5000, B accepts saying 'I agree to buy your car for $5000.'",
    does_not_apply_example:
      "A offers to sell car for $5000, B responds 'I'll buy it for $4500.'",
    question: "What is required for valid acceptance under common law?",
    option_a: "Acceptance can modify terms",
    option_b: "Acceptance must mirror the offer exactly",
    option_c: "Acceptance must be written",
    option_d: "Acceptance must include consideration",
    correct_answer: 1,
    rationale:
      "Common law mirror image rule requires acceptance to match offer terms exactly; any variance creates a counteroffer.",
    difficulty_level: "easy",
  },
  {
    track: "Contracts",
    title: "UCC Battle of the Forms",
    rule_text:
      "Under UCC 2-207, additional terms in acceptance between merchants become part of contract unless they materially alter it, the offer objects, or offeror gives notice of objection.",
    applies_example:
      "Merchant buyer's purchase order includes arbitration clause; seller's acknowledgment doesn't object, so clause is included.",
    does_not_apply_example:
      "Consumer purchase where UCC merchant rules don't apply.",
    question:
      "Under UCC 2-207, when do additional terms in acceptance become part of the contract?",
    option_a: "Never, acceptance must mirror offer",
    option_b:
      "Between merchants unless material alteration, objection, or notice",
    option_c: "Always, regardless of parties",
    option_d: "Only if both parties are consumers",
    correct_answer: 1,
    rationale:
      "UCC 2-207 relaxes mirror image rule between merchants, allowing additional terms unless they materially alter or are objected to.",
    difficulty_level: "hard",
  },
  {
    track: "Contracts",
    title: "Consideration Requirement",
    rule_text:
      "Consideration requires a bargained-for exchange of promises or performance - something of legal value given in return for a promise.",
    applies_example:
      "A promises to pay $100 for B's services, creating mutual obligations and valid consideration.",
    does_not_apply_example:
      "A promises to give B $100 as a gift with nothing requested in return.",
    question: "What constitutes adequate consideration?",
    option_a: "Must be equal in value to promise",
    option_b: "Any bargained-for exchange of legal value",
    option_c: "Must be monetary payment",
    option_d: "Must benefit both parties equally",
    correct_answer: 1,
    rationale:
      "Consideration requires bargained-for exchange of legal value, but courts generally don't evaluate adequacy of consideration.",
    difficulty_level: "easy",
  },
  {
    track: "Contracts",
    title: "Statute of Frauds",
    rule_text:
      "Certain contracts must be in writing to be enforceable: marriage, land sales, contracts not performable within one year, goods over $500, and surety promises.",
    applies_example:
      "Contract for sale of land must be in writing with essential terms and signed by party to be charged.",
    does_not_apply_example:
      "Oral contract for services to be completed within six months.",
    question: "Which contracts must satisfy Statute of Frauds?",
    option_a: "All contracts over $100",
    option_b: "Marriage, land, year+, goods $500+, surety",
    option_c: "Only employment contracts",
    option_d: "Contracts between merchants only",
    correct_answer: 1,
    rationale:
      "Statute of Frauds applies to specific contract categories that historically required written evidence due to their importance.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Material Breach",
    rule_text:
      "A material breach substantially defeats the purpose of the contract and excuses the non-breaching party from further performance.",
    applies_example:
      "Builder constructs house with wrong materials making it uninhabitable - material breach excusing payment.",
    does_not_apply_example:
      "Builder installs slightly different doorknobs than specified - minor breach not excusing payment.",
    question: "What effect does material breach have?",
    option_a: "Requires damages payment only",
    option_b: "Excuses non-breaching party from further performance",
    option_c: "Automatically terminates all contracts",
    option_d: "Has no legal effect",
    correct_answer: 1,
    rationale:
      "Material breach substantially defeats contract purpose, justifying non-breaching party's refusal to perform remaining obligations.",
    difficulty_level: "medium",
  },

  // Additional Contract Rules (6-40)
  {
    track: "Contracts",
    title: "Mailbox Rule",
    rule_text:
      "Acceptance is effective when sent if using an authorized means of communication, not when received.",
    applies_example:
      "Offeror says 'mail your acceptance.' Acceptance effective when mailed, even if lost.",
    does_not_apply_example:
      "Using unauthorized communication method or when receipt required.",
    question: "When is acceptance effective under mailbox rule?",
    option_a: "When received",
    option_b: "When sent using authorized means",
    option_c: "24 hours after sending",
    option_d: "When acknowledged by offeror",
    correct_answer: 1,
    rationale:
      "Mailbox rule makes acceptance effective upon dispatch using authorized communication, shifting transmission risk.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Revocation of Offers",
    rule_text:
      "Offers may be revoked anytime before acceptance unless made irrevocable through option contracts, merchant firm offers, or detrimental reliance.",
    applies_example:
      "Offeror says 'I withdraw my offer' before acceptance - effective revocation.",
    does_not_apply_example:
      "Attempting to revoke option contract with paid consideration.",
    question: "When can offers be revoked?",
    option_a: "Never once made",
    option_b: "Anytime before acceptance unless irrevocable",
    option_c: "Only in writing",
    option_d: "Only with court approval",
    correct_answer: 1,
    rationale:
      "Offers are generally revocable before acceptance unless made irrevocable by consideration or statute.",
    difficulty_level: "easy",
  },
  {
    track: "Contracts",
    title: "Parol Evidence Rule",
    rule_text:
      "When parties put their agreement in writing, prior or contemporaneous oral agreements that contradict the writing are inadmissible.",
    applies_example:
      "Written contract states price is $1000. Prior oral agreement for $800 is inadmissible.",
    does_not_apply_example:
      "Oral evidence to explain ambiguous terms in written contract is admissible.",
    question: "What does parol evidence rule exclude?",
    option_a: "All oral testimony",
    option_b: "Prior/contemporaneous oral agreements contradicting writing",
    option_c: "Written evidence only",
    option_d: "Evidence of contract formation",
    correct_answer: 1,
    rationale:
      "Parol evidence rule protects integrity of written contracts by excluding contradictory prior oral agreements.",
    difficulty_level: "hard",
  },
  {
    track: "Contracts",
    title: "Substantial Performance",
    rule_text:
      "A party who substantially performs is entitled to payment minus damages for minor deviations from contract terms.",
    applies_example:
      "Contractor builds house per plans but uses different paint brand. Entitled to payment minus cost difference.",
    does_not_apply_example:
      "Contractor builds in wrong location - not substantial performance.",
    question: "What is required for substantial performance?",
    option_a: "Perfect compliance with all terms",
    option_b: "Performance meeting essential contract purposes",
    option_c: "Performance within deadlines only",
    option_d: "Written confirmation of completion",
    correct_answer: 1,
    rationale:
      "Substantial performance allows recovery when essential purposes are met despite minor deviations.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Perfect Tender Rule",
    rule_text:
      "Under UCC, sellers must deliver goods conforming exactly to contract. Any deviation allows buyer to reject all, accept all, or accept conforming parts.",
    applies_example:
      "Contract for 100 red widgets. Seller delivers 100 blue widgets. Buyer may reject all.",
    does_not_apply_example:
      "Service contracts use substantial performance standard, not perfect tender.",
    question: "What does perfect tender rule require?",
    option_a: "Reasonable approximation of contract terms",
    option_b: "Exact conformity to contract specifications",
    option_c: "Good faith effort to perform",
    option_d: "Performance within reasonable time",
    correct_answer: 1,
    rationale:
      "Perfect tender rule requires exact conformity, giving buyers broad right to reject non-conforming goods.",
    difficulty_level: "hard",
  },
  {
    track: "Contracts",
    title: "Anticipatory Repudiation",
    rule_text:
      "Clear indication by a party that they will not perform future obligations allows other party to treat as immediate breach.",
    applies_example:
      "Seller states 'I refuse to deliver goods next month.' Buyer may sue immediately.",
    does_not_apply_example:
      "Seller expresses concerns about performance without clear refusal.",
    question: "What constitutes anticipatory repudiation?",
    option_a: "Any performance concerns",
    option_b: "Clear indication of intent not to perform",
    option_c: "Late performance",
    option_d: "Request for contract modification",
    correct_answer: 1,
    rationale:
      "Anticipatory repudiation requires clear, unequivocal indication of intent not to perform future obligations.",
    difficulty_level: "hard",
  },
  {
    track: "Contracts",
    title: "Impossibility Defense",
    rule_text:
      "Performance is excused when it becomes objectively impossible due to unforeseen supervening events beyond parties' control.",
    applies_example:
      "Contract to perform at venue that burns down before performance date.",
    does_not_apply_example:
      "Performance becomes more expensive - not impossible, no excuse.",
    question: "When does impossibility excuse performance?",
    option_a: "When performance becomes expensive",
    option_b: "When performance becomes objectively impossible",
    option_c: "When party lacks funds",
    option_d: "When performance is inconvenient",
    correct_answer: 1,
    rationale:
      "Impossibility requires objective impossibility from supervening circumstances, not difficulty or expense.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Frustration of Purpose",
    rule_text:
      "Contract may be discharged when supervening event destroys the principal purpose for entering the contract.",
    applies_example:
      "Contract to rent room overlooking coronation parade. Coronation cancelled - purpose frustrated.",
    does_not_apply_example:
      "General commercial purpose affected but not destroyed.",
    question: "What is required for frustration of purpose?",
    option_a: "Any change in circumstances",
    option_b: "Supervening event destroying principal purpose",
    option_c: "Increased costs of performance",
    option_d: "One party's change of mind",
    correct_answer: 1,
    rationale:
      "Frustration of purpose requires supervening event that destroys the principal purpose known to both parties.",
    difficulty_level: "hard",
  },
  {
    track: "Contracts",
    title: "Expectation Damages",
    rule_text:
      "Damages to put non-breaching party in position they would have been in had contract been properly performed.",
    applies_example:
      "Contract price $1000, replacement costs $1200. Expectation damages = $200.",
    does_not_apply_example:
      "Punitive damages to punish breach - not available in contract law.",
    question: "What is the goal of expectation damages?",
    option_a: "Punish the breaching party",
    option_b: "Put plaintiff in position as if contract performed",
    option_c: "Restore pre-contract position",
    option_d: "Split losses between parties",
    correct_answer: 1,
    rationale:
      "Expectation damages give plaintiff benefit of bargain - what they would have received from performance.",
    difficulty_level: "easy",
  },
  {
    track: "Contracts",
    title: "Reliance Damages",
    rule_text:
      "Damages for reasonable expenses incurred in reliance on contract, restoring party to pre-contract position.",
    applies_example:
      "Buyer spends $500 preparing for delivery. Seller breaches. Reliance damages = $500.",
    does_not_apply_example:
      "Expenses incurred before contract formation - not recoverable.",
    question: "What do reliance damages compensate?",
    option_a: "Future expected profits",
    option_b: "Reasonable expenses in reliance on contract",
    option_c: "Emotional distress damages",
    option_d: "Attorney fees",
    correct_answer: 1,
    rationale:
      "Reliance damages restore pre-contract position by compensating reasonable expenditures made in reliance.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Mitigation of Damages",
    rule_text:
      "Non-breaching party must take reasonable steps to minimize damages. Failure to mitigate reduces recovery.",
    applies_example:
      "Wrongfully fired employee must seek comparable work. Failure reduces damages by lost wages.",
    does_not_apply_example:
      "Requiring unreasonable efforts or accepting inferior substitute.",
    question: "What does duty to mitigate require?",
    option_a: "Accepting any available alternative",
    option_b: "Taking reasonable steps to minimize damages",
    option_c: "Eliminating all possible damages",
    option_d: "Immediately filing lawsuit",
    correct_answer: 1,
    rationale:
      "Mitigation requires reasonable efforts to minimize damages but not acceptance of inadequate alternatives.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Specific Performance",
    rule_text:
      "Equitable remedy compelling actual performance when monetary damages are inadequate, typically for unique items or real estate.",
    applies_example:
      "Contract for unique artwork. Money damages inadequate because art irreplaceable.",
    does_not_apply_example:
      "Contract for standard goods available elsewhere - damages adequate.",
    question: "When is specific performance available?",
    option_a: "For all breached contracts",
    option_b: "When monetary damages are inadequate",
    option_c: "Only for real estate",
    option_d: "When damages exceed $10,000",
    correct_answer: 1,
    rationale:
      "Specific performance available when monetary damages cannot adequately compensate for unique performance.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Liquidated Damages",
    rule_text:
      "Pre-agreed damage amounts are enforceable if difficult to estimate actual damages and amount is reasonable approximation.",
    applies_example:
      "Construction delay penalty of $1000/day when actual damages hard to calculate.",
    does_not_apply_example:
      "$1 million penalty for minor breach - unenforceable penalty.",
    question: "When are liquidated damages enforceable?",
    option_a: "Always if parties agreed",
    option_b: "If damages hard to estimate and amount reasonable",
    option_c: "Only if less than actual damages",
    option_d: "Never enforceable",
    correct_answer: 1,
    rationale:
      "Liquidated damages must be reasonable forecast of difficult-to-estimate damages, not punitive penalties.",
    difficulty_level: "hard",
  },
  {
    track: "Contracts",
    title: "UCC Cure Provision",
    rule_text:
      "Under UCC, seller has right to cure non-conforming delivery before contract deadline or within reasonable time if they reasonably believed tender would be acceptable.",
    applies_example:
      "Seller delivers wrong goods with time remaining. May cure by delivering conforming goods.",
    does_not_apply_example:
      "Attempting to cure after contract deadline without reasonable belief acceptance would occur.",
    question: "When may seller cure non-conforming tender?",
    option_a: "Never under UCC",
    option_b:
      "Before deadline or within reasonable time if reasonably believed acceptable",
    option_c: "Only with buyer's permission",
    option_d: "Only for minor defects",
    correct_answer: 1,
    rationale:
      "UCC cure provision allows sellers to remedy non-conforming delivery within deadline or reasonable time.",
    difficulty_level: "medium",
  },
  {
    track: "Contracts",
    title: "Cover Damages (UCC)",
    rule_text:
      "When seller breaches, buyer may purchase substitute goods elsewhere and recover difference in cost as damages.",
    applies_example:
      "Contract price $1000, buyer purchases substitute for $1300. Cover damages = $300.",
    does_not_apply_example:
      "Buyer purchases unreasonably expensive substitute - not reasonable cover.",
    question: "What are cover damages under UCC?",
    option_a: "Punitive damages for seller's breach",
    option_b:
      "Difference between contract price and reasonable substitute cost",
    option_c: "Full purchase price of substitute goods",
    option_d: "Attorney fees for breach lawsuit",
    correct_answer: 1,
    rationale:
      "Cover damages compensate buyer for reasonable additional cost of obtaining substitute goods after breach.",
    difficulty_level: "easy",
  },
  {
    track: "Contracts",
    title: "Output and Requirements Contracts",
    rule_text:
      "Contracts to sell entire output or buy all requirements are valid if parties act in good faith and quantities are not unreasonably disproportionate.",
    applies_example:
      "Farmer contracts to sell entire wheat crop to buyer. Valid if good faith and reasonable quantities.",
    does_not_apply_example:
      "Requirements buyer suddenly increases needs 10x normal amount without good faith reason.",
    question: "What makes output/requirements contracts valid?",
    option_a: "Exact quantity specifications",
    option_b: "Good faith and reasonable proportionality",
    option_c: "Fixed minimum and maximum amounts",
    option_d: "Government approval required",
    correct_answer: 1,
    rationale:
      "Output and requirements contracts require good faith dealing and quantities not unreasonably disproportionate to estimates.",
    difficulty_level: "medium",
  },
];
