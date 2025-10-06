export const criminalRules = [
  {
    track: "Criminal Law",
    title: "Mens Rea - Intent Levels",
    rule_text:
      "Criminal intent (mens rea) includes: purposely (conscious desire), knowingly (awareness), recklessly (conscious disregard of risk), negligently (should have been aware).",
    applies_example:
      "Defendant purposely shoots victim intending to kill - purposeful mens rea for murder.",
    does_not_apply_example:
      "Defendant accidentally drops brick that hits pedestrian - no criminal mens rea.",
    question: "What is the highest level of mens rea?",
    option_a: "Negligently",
    option_b: "Recklessly",
    option_c: "Knowingly",
    option_d: "Purposely",
    correct_answer: 3,
    rationale:
      "Purposely is the highest mens rea level, requiring conscious desire to cause the result, higher than knowingly, recklessly, or negligently.",
    difficulty_level: "easy",
  },
  {
    track: "Criminal Law",
    title: "Murder vs Manslaughter",
    rule_text:
      "Murder requires malice aforethought (intent to kill, intent to cause serious harm, extreme recklessness, or felony murder). Manslaughter lacks malice.",
    applies_example:
      "Premeditated killing with intent to kill constitutes murder with malice aforethought.",
    does_not_apply_example:
      "Killing in heat of passion after adequate provocation constitutes voluntary manslaughter.",
    question: "What distinguishes murder from manslaughter?",
    option_a: "Presence of malice aforethought",
    option_b: "Use of weapon",
    option_c: "Premeditation time period",
    option_d: "Victim's identity",
    correct_answer: 0,
    rationale:
      "Murder requires malice aforethought while manslaughter lacks malice - key distinguishing factor between the crimes.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Self-Defense",
    rule_text:
      "Self-defense justifies use of reasonable force when person reasonably believes it necessary to protect against imminent unlawful force.",
    applies_example:
      "Person threatens with knife, victim reasonably uses proportional force to defend against imminent attack.",
    does_not_apply_example:
      "Using deadly force against non-deadly threat, or attacking after threat has passed.",
    question: "What are the requirements for self-defense?",
    option_a: "Any perceived threat",
    option_b:
      "Reasonable belief of imminent unlawful force, proportional response",
    option_c: "Prior agreement to fight",
    option_d: "Duty to retreat in all jurisdictions",
    correct_answer: 1,
    rationale:
      "Self-defense requires reasonable belief of imminent threat and proportional response - force must be necessary and reasonable.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Conspiracy",
    rule_text:
      "Conspiracy requires agreement between two or more people to commit a crime plus an overt act in furtherance (in most jurisdictions).",
    applies_example:
      "Two people agree to rob bank and one purchases ski masks - agreement plus overt act.",
    does_not_apply_example:
      "Person independently plans crime without agreement with others.",
    question: "What elements are required for conspiracy?",
    option_a: "Agreement only",
    option_b: "Agreement plus overt act",
    option_c: "Completed underlying crime",
    option_d: "Written agreement",
    correct_answer: 1,
    rationale:
      "Conspiracy typically requires both agreement to commit crime and overt act in furtherance, though some jurisdictions omit overt act requirement.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Burglary",
    rule_text:
      "Common law burglary is breaking and entering the dwelling of another at nighttime with intent to commit a felony inside.",
    applies_example:
      "Defendant breaks window of occupied house at night intending to steal valuables inside.",
    does_not_apply_example:
      "Entering unlocked store during daytime - not dwelling, not nighttime, possibly no breaking.",
    question: "What are the elements of common law burglary?",
    option_a: "Breaking, entering, any building, intent to steal",
    option_b:
      "Breaking, entering, dwelling of another, nighttime, intent to commit felony",
    option_c: "Entering any building with criminal intent",
    option_d: "Theft from any building",
    correct_answer: 1,
    rationale:
      "Common law burglary has specific elements: breaking, entering, dwelling of another, nighttime, and intent to commit felony - all required.",
    difficulty_level: "hard",
  },

  // Additional Criminal Law Rules (6-30)
  {
    track: "Criminal Law",
    title: "Actus Reus Requirement",
    rule_text:
      "Criminal liability requires a voluntary act or omission where there is a legal duty to act.",
    applies_example:
      "Defendant voluntarily punches victim - voluntary act satisfying actus reus.",
    does_not_apply_example:
      "Seizure causes defendant to strike someone involuntarily - no voluntary act.",
    question: "What constitutes actus reus?",
    option_a: "Any harmful result",
    option_b: "Voluntary act or omission with legal duty",
    option_c: "Criminal intent only",
    option_d: "Being present at crime scene",
    correct_answer: 1,
    rationale:
      "Actus reus requires voluntary act or failure to act when legally obligated to do so.",
    difficulty_level: "easy",
  },
  {
    track: "Criminal Law",
    title: "Attempt",
    rule_text:
      "Criminal attempt requires specific intent to commit target crime plus substantial step toward commission that strongly corroborates intent.",
    applies_example:
      "Buying poison and putting it in victim's food - substantial step toward attempted murder.",
    does_not_apply_example:
      "Merely thinking about committing crime - no overt act toward attempt.",
    question: "What is required for criminal attempt?",
    option_a: "General intent and any act",
    option_b:
      "Specific intent plus substantial step strongly corroborating intent",
    option_c: "Completion of target crime",
    option_d: "Only criminal thoughts",
    correct_answer: 1,
    rationale:
      "Attempt requires specific intent to commit target offense plus substantial step strongly corroborating that intent.",
    difficulty_level: "hard",
  },
  {
    track: "Criminal Law",
    title: "Solicitation",
    rule_text:
      "Solicitation occurs when person asks, encourages, or commands another to commit crime with intent that crime be committed.",
    applies_example:
      "Asking hitman to kill spouse - solicitation for murder even if hitman refuses.",
    does_not_apply_example:
      "Joking suggestion without serious intent - no solicitation.",
    question: "What constitutes criminal solicitation?",
    option_a: "Merely discussing crime possibilities",
    option_b:
      "Asking, encouraging, or commanding another to commit crime with intent",
    option_c: "Being present when crime occurs",
    option_d: "Agreeing to commit crime together",
    correct_answer: 1,
    rationale:
      "Solicitation requires asking, encouraging, or commanding another to commit crime with intent it be committed.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "First Degree Murder",
    rule_text:
      "First degree murder typically requires premeditation and deliberation, or occurs during specified felonies (felony murder).",
    applies_example:
      "Planning for weeks to kill victim, then executing plan - premeditated murder.",
    does_not_apply_example:
      "Killing in sudden heat of passion - likely second degree murder.",
    question: "What elevates murder to first degree?",
    option_a: "Any intentional killing",
    option_b: "Premeditation and deliberation, or felony murder",
    option_c: "Use of weapon",
    option_d: "Killing stranger",
    correct_answer: 1,
    rationale:
      "First degree murder requires premeditation and deliberation or occurs during specified felonies.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Voluntary Manslaughter",
    rule_text:
      "Voluntary manslaughter is intentional killing in heat of passion with adequate provocation.",
    applies_example:
      "Husband finds wife with lover and kills in immediate heat of passion.",
    does_not_apply_example:
      "Killing after cooling-off period - murder, not manslaughter.",
    question: "What reduces murder to voluntary manslaughter?",
    option_a: "Accidental killing",
    option_b: "Heat of passion with adequate provocation",
    option_c: "Self-defense claim",
    option_d: "Mental illness",
    correct_answer: 1,
    rationale:
      "Voluntary manslaughter requires adequate provocation causing heat of passion affecting reasonable person.",
    difficulty_level: "hard",
  },
  {
    track: "Criminal Law",
    title: "Involuntary Manslaughter",
    rule_text:
      "Involuntary manslaughter is unintentional killing from criminal negligence or during unlawful act.",
    applies_example:
      "Reckless driving causing death - unintentional killing from criminally negligent conduct.",
    does_not_apply_example:
      "Intentional killing - would be murder, not involuntary manslaughter.",
    question: "What constitutes involuntary manslaughter?",
    option_a: "Intentional killing without premeditation",
    option_b: "Unintentional killing from criminal negligence or unlawful act",
    option_c: "Killing in self-defense",
    option_d: "Any accidental death",
    correct_answer: 1,
    rationale:
      "Involuntary manslaughter covers unintentional killings from criminally negligent conduct.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Battery",
    rule_text:
      "Criminal battery is unlawful application of force to another person, typically requiring general intent.",
    applies_example:
      "Punching someone in bar fight - unlawful application of force.",
    does_not_apply_example:
      "Accidentally bumping into someone - no intent to apply force unlawfully.",
    question: "What intent is required for battery?",
    option_a: "Specific intent to injure",
    option_b: "General intent to unlawfully apply force",
    option_c: "No intent required",
    option_d: "Intent to kill",
    correct_answer: 1,
    rationale:
      "Criminal battery typically requires general intent to unlawfully apply force.",
    difficulty_level: "easy",
  },
  {
    track: "Criminal Law",
    title: "Assault",
    rule_text:
      "Criminal assault is attempt to commit battery or intentionally causing apprehension of imminent harmful contact.",
    applies_example:
      "Swinging fist at face but missing - attempted battery constituting assault.",
    does_not_apply_example:
      "Verbal threats of future harm - not imminent threat.",
    question: "What constitutes criminal assault?",
    option_a: "Any threatening words",
    option_b:
      "Attempted battery or causing apprehension of imminent harmful contact",
    option_c: "Actual physical contact",
    option_d: "Threatening future harm",
    correct_answer: 1,
    rationale:
      "Criminal assault can be attempted battery or causing reasonable apprehension of imminent harmful contact.",
    difficulty_level: "easy",
  },
  {
    track: "Criminal Law",
    title: "Larceny",
    rule_text:
      "Larceny is taking and carrying away personal property of another with intent to permanently deprive owner.",
    applies_example:
      "Taking someone's wallet from their pocket with intent to keep money permanently.",
    does_not_apply_example:
      "Borrowing item temporarily with intent to return - no intent to permanently deprive.",
    question: "What intent is required for larceny?",
    option_a: "Intent to temporarily use",
    option_b: "Intent to permanently deprive owner",
    option_c: "Intent to return eventually",
    option_d: "Any intent to take",
    correct_answer: 1,
    rationale:
      "Larceny requires specific intent to permanently deprive owner of their property.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Robbery",
    rule_text:
      "Robbery is larceny from person or presence by force or threat of immediate harm.",
    applies_example:
      "Threatening victim with gun while taking their wallet - force element elevates larceny to robbery.",
    does_not_apply_example:
      "Pickpocketing without force or threat - larceny but not robbery.",
    question: "What elevates larceny to robbery?",
    option_a: "Value of property taken",
    option_b: "Use of force or threat of immediate harm",
    option_c: "Taking from dwelling",
    option_d: "Multiple victims",
    correct_answer: 1,
    rationale:
      "Robbery requires force or threat of immediate harm in connection with larceny from person or presence.",
    difficulty_level: "easy",
  },
  {
    track: "Criminal Law",
    title: "Embezzlement",
    rule_text:
      "Embezzlement is fraudulent conversion of property by person in lawful possession with intent to permanently deprive owner.",
    applies_example:
      "Employee takes company money from register for personal use - lawful access, fraudulent conversion.",
    does_not_apply_example:
      "Breaking into building to steal - no lawful possession, would be larceny or burglary.",
    question: "How does embezzlement differ from larceny?",
    option_a: "Amount of property involved",
    option_b: "Defendant has lawful possession initially",
    option_c: "Type of property taken",
    option_d: "Location where crime occurs",
    correct_answer: 1,
    rationale:
      "Embezzlement requires defendant to have lawful possession initially, unlike larceny which involves wrongful taking.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Rape",
    rule_text:
      "Rape is sexual intercourse without consent, with consent invalidated by force, threat, incapacity, or deception.",
    applies_example:
      "Sexual intercourse with person too intoxicated to consent - lack of valid consent.",
    does_not_apply_example:
      "Sexual intercourse between consenting adults - valid consent present.",
    question: "What invalidates consent in rape cases?",
    option_a: "Marital relationship",
    option_b: "Force, threat, incapacity, or deception",
    option_c: "Age difference only",
    option_d: "Previous relationship",
    correct_answer: 1,
    rationale:
      "Consent is invalidated by force, threat of force, incapacity to consent, or deception about nature of act.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Kidnapping",
    rule_text:
      "Kidnapping is unlawful confinement involving movement or concealment with intent to harm, ransom, or facilitate other crimes.",
    applies_example:
      "Forcing victim into car and driving to remote location for ransom demand.",
    does_not_apply_example:
      "Brief detention during robbery without significant movement - not kidnapping.",
    question: "What distinguishes kidnapping from false imprisonment?",
    option_a: "Duration of confinement",
    option_b: "Movement or concealment with criminal purpose",
    option_c: "Number of victims",
    option_d: "Use of weapons",
    correct_answer: 1,
    rationale:
      "Kidnapping typically requires movement (asportation) or concealment with specific criminal intent beyond mere confinement.",
    difficulty_level: "hard",
  },
  {
    track: "Criminal Law",
    title: "Arson",
    rule_text:
      "Common law arson is malicious burning of dwelling of another, requiring actual burning and intent to burn structure.",
    applies_example:
      "Intentionally setting fire to neighbor's house with gasoline - malicious burning of dwelling.",
    does_not_apply_example:
      "Accidentally causing fire through negligence - no malicious intent to burn.",
    question: "What intent is required for common law arson?",
    option_a: "General intent to commit crime",
    option_b: "Specific intent (malice) to burn dwelling",
    option_c: "Intent to destroy property generally",
    option_d: "No specific intent required",
    correct_answer: 1,
    rationale:
      "Common law arson requires specific intent (malice) to burn dwelling house of another person.",
    difficulty_level: "medium",
  },
  {
    track: "Criminal Law",
    title: "Insanity Defense",
    rule_text:
      "Insanity defense excuses criminal conduct when mental disease prevents understanding wrongfulness or conforming to law.",
    applies_example:
      "Defendant with severe mental illness cannot distinguish right from wrong during criminal act.",
    does_not_apply_example:
      "Defendant with mental illness who understood conduct was wrong.",
    question: "What is required for insanity defense?",
    option_a: "Any mental illness",
    option_b:
      "Mental disease preventing understanding wrongfulness or conforming to law",
    option_c: "Emotional disturbance only",
    option_d: "Voluntary intoxication",
    correct_answer: 1,
    rationale:
      "Insanity defense requires mental disease preventing understanding wrongfulness or ability to conform conduct.",
    difficulty_level: "hard",
  },
  {
    track: "Criminal Law",
    title: "Intoxication Defense",
    rule_text:
      "Voluntary intoxication can negate specific intent but not general intent crimes; involuntary intoxication can be complete defense.",
    applies_example:
      "Defendant too intoxicated to form specific intent for premeditated murder - may reduce to general intent crime.",
    does_not_apply_example:
      "Voluntary intoxication for general intent battery - not a defense.",
    question: "When can voluntary intoxication be a defense?",
    option_a: "For all crimes",
    option_b: "Can negate specific intent but not general intent",
    option_c: "Never a valid defense",
    option_d: "Only for violent crimes",
    correct_answer: 1,
    rationale:
      "Voluntary intoxication can negate formation of specific intent but cannot excuse general intent crimes.",
    difficulty_level: "hard",
  },
];
