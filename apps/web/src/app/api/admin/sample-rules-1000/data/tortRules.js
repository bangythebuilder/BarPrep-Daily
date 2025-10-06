export const tortRules = [
  {
    track: "Torts",
    title: "Negligence Elements",
    rule_text:
      "Negligence requires: (1) duty of care, (2) breach of that duty, (3) causation (factual and proximate), and (4) damages.",
    applies_example:
      "Driver runs red light, hits pedestrian in crosswalk, causing injuries - all elements present.",
    does_not_apply_example:
      "Near miss accident where pedestrian is scared but uninjured - no damages element.",
    question: "What are the elements of negligence?",
    option_a: "Duty, breach, intent, damages",
    option_b: "Duty, breach, causation, damages",
    option_c: "Intent, causation, damages",
    option_d: "Duty, intent, proximate cause",
    correct_answer: 1,
    rationale:
      "Negligence requires all four elements: duty of care owed, breach of that duty, causation linking breach to harm, and actual damages.",
    difficulty_level: "easy",
  },
  {
    track: "Torts",
    title: "Res Ipsa Loquitur",
    rule_text:
      "The thing speaks for itself - allows inference of negligence when: (1) accident normally doesn't occur without negligence, (2) instrumentality under defendant's control, (3) plaintiff didn't contribute.",
    applies_example:
      "Surgical instrument left inside patient during surgery - accident type indicating negligence, under hospital control.",
    does_not_apply_example:
      "Car accident at intersection where multiple causes possible and control unclear.",
    question: "What elements are required for res ipsa loquitur?",
    option_a:
      "Accident wouldn't normally occur without negligence, defendant control, no plaintiff contribution",
    option_b: "Defendant intended harm",
    option_c: "Strict liability applies",
    option_d: "Expert testimony required",
    correct_answer: 0,
    rationale:
      "Res ipsa requires accident type suggesting negligence, defendant's exclusive control of instrumentality, and no contributing conduct by plaintiff.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Intentional Infliction of Emotional Distress",
    rule_text:
      "Liability for extreme and outrageous conduct intentionally or recklessly causing severe emotional distress to another.",
    applies_example:
      "Employer fires worker by having fake funeral with casket and flowers delivered to his home.",
    does_not_apply_example:
      "Boss criticizes employee's work performance in normal business meeting.",
    question:
      "What conduct constitutes intentional infliction of emotional distress?",
    option_a: "Any conduct causing emotional upset",
    option_b: "Extreme and outrageous conduct causing severe distress",
    option_c: "Only physical threats",
    option_d: "Conduct violating criminal law",
    correct_answer: 1,
    rationale:
      "IIED requires extreme and outrageous conduct that exceeds bounds of decency and causes severe emotional distress.",
    difficulty_level: "hard",
  },
  {
    track: "Torts",
    title: "Battery",
    rule_text:
      "Battery is intentional harmful or offensive touching of another person without consent.",
    applies_example:
      "Punching someone in anger constitutes battery - intentional harmful touching without consent.",
    does_not_apply_example:
      "Accidental bump in crowded elevator - no intent to touch.",
    question: "What intent is required for battery?",
    option_a: "Intent to cause injury",
    option_b: "Intent to cause harmful or offensive touching",
    option_c: "Intent to frighten victim",
    option_d: "No intent required",
    correct_answer: 1,
    rationale:
      "Battery requires intent to cause harmful or offensive touching, not necessarily intent to injure - offensive touching suffices.",
    difficulty_level: "easy",
  },
  {
    track: "Torts",
    title: "Defamation - Public Figure",
    rule_text:
      "Public figures must prove actual malice - knowledge of falsity or reckless disregard for truth - to recover for defamation.",
    applies_example:
      "Celebrity must show newspaper knew story was false or acted with reckless disregard for truth.",
    does_not_apply_example:
      "Private citizen defamed by false newspaper story - actual malice not required.",
    question: "What must public figures prove for defamation?",
    option_a: "Simple negligence in reporting",
    option_b: "Actual malice - knowledge of falsity or reckless disregard",
    option_c: "Intent to harm reputation",
    option_d: "Economic damages only",
    correct_answer: 1,
    rationale:
      "Public figures face higher burden requiring actual malice to balance free speech rights with reputation protection.",
    difficulty_level: "hard",
  },

  // Additional Tort Rules (6-35)
  {
    track: "Torts",
    title: "Assault",
    rule_text:
      "Assault is intentional act creating reasonable apprehension of imminent harmful or offensive contact.",
    applies_example:
      "Swinging fist toward someone's face but missing creates reasonable apprehension of battery.",
    does_not_apply_example:
      "Threatening future harm or contact that is not imminent.",
    question: "What distinguishes assault from battery?",
    option_a: "Assault requires actual contact",
    option_b:
      "Assault requires apprehension of imminent contact, battery requires actual contact",
    option_c: "No difference exists",
    option_d: "Assault requires physical injury",
    correct_answer: 1,
    rationale:
      "Assault requires reasonable apprehension of imminent harmful contact; battery requires actual contact.",
    difficulty_level: "easy",
  },
  {
    track: "Torts",
    title: "False Imprisonment",
    rule_text:
      "False imprisonment is intentional confinement within boundaries fixed by defendant, with awareness of confinement or harm.",
    applies_example:
      "Store security locks customer in room without reasonable suspicion of theft.",
    does_not_apply_example:
      "Reasonable merchant's detention of suspected shoplifter within statutory limits.",
    question: "What constitutes false imprisonment?",
    option_a: "Any restriction of movement",
    option_b: "Intentional confinement within fixed boundaries",
    option_c: "Physical restraint only",
    option_d: "Confinement in jail or prison",
    correct_answer: 1,
    rationale:
      "False imprisonment requires intentional confinement, not merely any restriction on freedom of movement.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Trespass to Land",
    rule_text:
      "Trespass to land is intentional physical invasion of another's real property without permission.",
    applies_example:
      "Walking across someone's yard without permission constitutes trespass even without damage.",
    does_not_apply_example:
      "Entering land with owner's consent or under legal privilege.",
    question: "What constitutes trespass to land?",
    option_a: "Causing damage to property",
    option_b: "Intentional physical invasion without permission",
    option_c: "Loud noises affecting property",
    option_d: "Any interference with property rights",
    correct_answer: 1,
    rationale:
      "Trespass to land requires intentional physical invasion regardless of damage or harm caused.",
    difficulty_level: "easy",
  },
  {
    track: "Torts",
    title: "Conversion",
    rule_text:
      "Conversion is intentional exercise of dominion over personal property inconsistent with owner's rights.",
    applies_example:
      "Taking someone's car and selling it to third party - exercise of dominion inconsistent with ownership.",
    does_not_apply_example:
      "Minor interference with property that doesn't substantially deprive owner of use.",
    question: "What constitutes conversion?",
    option_a: "Any touching of personal property",
    option_b: "Exercise of dominion inconsistent with owner's rights",
    option_c: "Temporary borrowing without permission",
    option_d: "Accidental damage to property",
    correct_answer: 1,
    rationale:
      "Conversion requires serious interference with property rights, not minor or temporary interference.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Reasonable Person Standard",
    rule_text:
      "Negligence standard of care is that of reasonably prudent person under similar circumstances.",
    applies_example:
      "Driver must exercise care reasonable person would use in rain and fog conditions.",
    does_not_apply_example:
      "Professional malpractice judged by professional standards, not general reasonable person.",
    question: "What standard determines breach of duty in negligence?",
    option_a: "Perfect care under all circumstances",
    option_b: "Reasonably prudent person under similar circumstances",
    option_c: "Best possible care available",
    option_d: "Care defendant actually exercised",
    correct_answer: 1,
    rationale:
      "Negligence uses objective reasonable person standard considering what ordinarily careful person would do.",
    difficulty_level: "easy",
  },
  {
    track: "Torts",
    title: "But-For Causation",
    rule_text:
      "Factual causation requires showing that 'but for' defendant's conduct, harm would not have occurred.",
    applies_example:
      "But for speeding, collision wouldn't have happened at that location and time.",
    does_not_apply_example:
      "Harm that would have occurred anyway regardless of defendant's conduct.",
    question: "What does but-for causation test determine?",
    option_a: "Whether harm was foreseeable",
    option_b: "Whether defendant's conduct was necessary cause",
    option_c: "Whether defendant intended harm",
    option_d: "Whether harm was within liability scope",
    correct_answer: 1,
    rationale:
      "But-for test establishes factual causation by showing harm wouldn't have occurred without defendant's conduct.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Proximate Cause",
    rule_text:
      "Proximate cause limits liability to foreseeable consequences within scope of risk created by defendant's conduct.",
    applies_example:
      "Speeding causes collision and resulting fire injures bystander - foreseeable consequence.",
    does_not_apply_example:
      "Minor accident triggers victim's rare heart condition - arguably unforeseeable consequence.",
    question: "What does proximate cause determine?",
    option_a: "Whether defendant actually caused harm",
    option_b: "Whether consequences were within foreseeable scope of risk",
    option_c: "Whether defendant acted intentionally",
    option_d: "Whether victim was contributorily negligent",
    correct_answer: 1,
    rationale:
      "Proximate cause limits liability to consequences reasonably foreseeable from defendant's negligent conduct.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Self-Defense Privilege",
    rule_text:
      "Self-defense allows reasonable force to protect against imminent harmful contact, but force must be proportional to threat.",
    applies_example:
      "May push away attacker trying to punch - reasonable force for protection.",
    does_not_apply_example:
      "Using deadly force against minor threat - disproportionate response loses privilege.",
    question: "When is self-defense privilege available?",
    option_a: "Anytime defendant feels threatened",
    option_b: "When using reasonable force against imminent threat",
    option_c: "Only when actually attacked first",
    option_d: "Only in defendant's home",
    correct_answer: 1,
    rationale:
      "Self-defense requires reasonable belief of imminent threat and proportional response.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Consent Defense",
    rule_text:
      "Consent defends intentional torts when plaintiff voluntarily agreed to defendant's conduct.",
    applies_example:
      "Participant in contact sport consents to reasonable contact during game.",
    does_not_apply_example:
      "Consent obtained through fraud or duress - invalid consent.",
    question: "When does consent defense apply?",
    option_a: "When victim didn't clearly object",
    option_b: "When plaintiff voluntarily agreed to conduct",
    option_c: "Only with written agreement",
    option_d: "When conduct was socially acceptable",
    correct_answer: 1,
    rationale:
      "Consent defense requires voluntary agreement to conduct, invalidated by fraud or duress.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Contributory Negligence",
    rule_text:
      "Traditional contributory negligence completely bars recovery if plaintiff's negligence contributed to harm.",
    applies_example:
      "Jaywalking pedestrian hit by speeding driver - contributory negligence bars all recovery.",
    does_not_apply_example:
      "Comparative negligence jurisdictions allow partial recovery based on fault percentages.",
    question: "What is effect of contributory negligence?",
    option_a: "Reduces damages proportionally",
    option_b: "Completely bars plaintiff's recovery",
    option_c: "Has no legal effect",
    option_d: "Only applies to intentional torts",
    correct_answer: 1,
    rationale:
      "Traditional contributory negligence doctrine completely bars recovery for any contributing plaintiff negligence.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Comparative Negligence",
    rule_text:
      "Comparative negligence reduces plaintiff's recovery by percentage of fault attributable to plaintiff.",
    applies_example:
      "Plaintiff 30% at fault, defendant 70% - plaintiff recovers 70% of damages.",
    does_not_apply_example:
      "Pure contributory negligence states where any plaintiff fault bars recovery.",
    question: "How does comparative negligence affect recovery?",
    option_a: "Completely bars all recovery",
    option_b: "Reduces recovery by plaintiff's percentage of fault",
    option_c: "Increases defendant's liability",
    option_d: "Eliminates need to prove causation",
    correct_answer: 1,
    rationale:
      "Comparative negligence allows partial recovery reduced by plaintiff's proportional contribution to harm.",
    difficulty_level: "easy",
  },
  {
    track: "Torts",
    title: "Assumption of Risk",
    rule_text:
      "Assumption of risk bars recovery when plaintiff voluntarily encounters known risk.",
    applies_example:
      "Baseball spectator assumes normal risk of foul balls in regular course of game.",
    does_not_apply_example:
      "Stadium's negligent maintenance creating risks beyond those normally assumed.",
    question: "When does assumption of risk apply?",
    option_a: "When plaintiff is injured in activity",
    option_b: "When plaintiff voluntarily encounters known risk",
    option_c: "Only with written liability waivers",
    option_d: "In all recreational activities",
    correct_answer: 1,
    rationale:
      "Assumption of risk requires plaintiff's voluntary encounter with known and appreciated risk.",
    difficulty_level: "medium",
  },
  {
    track: "Torts",
    title: "Strict Liability for Abnormally Dangerous Activities",
    rule_text:
      "Activities with high risk of harm and uncommon usage impose strict liability regardless of care taken.",
    applies_example:
      "Blasting with explosives in populated area - strict liability for resulting harm.",
    does_not_apply_example:
      "Common activities like driving - negligence standard applies, not strict liability.",
    question: "When does strict liability for dangerous activities apply?",
    option_a: "For all potentially harmful activities",
    option_b:
      "For abnormally dangerous activities with high risk and uncommon usage",
    option_c: "Only for intentionally harmful conduct",
    option_d: "When defendant was particularly careless",
    correct_answer: 1,
    rationale:
      "Strict liability applies to abnormally dangerous activities with high harm risk and uncommon usage.",
    difficulty_level: "hard",
  },
  {
    track: "Torts",
    title: "Products Liability - Manufacturing Defects",
    rule_text:
      "Manufacturers strictly liable for products departing from intended design due to manufacturing errors.",
    applies_example:
      "Car with defective brake line due to manufacturing error - strict liability regardless of care.",
    does_not_apply_example:
      "Product meeting design specifications but having inherent design risks.",
    question: "When does strict liability apply to manufacturing defects?",
    option_a: "When manufacturer was negligent",
    option_b:
      "When product departs from intended design due to manufacturing error",
    option_c: "Only if plaintiff proves fault",
    option_d: "Only for expensive products",
    correct_answer: 1,
    rationale:
      "Strict liability for manufacturing defects applies when product fails to meet own design specifications.",
    difficulty_level: "medium",
  },
];
