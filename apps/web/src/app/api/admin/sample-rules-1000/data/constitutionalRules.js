export const constitutionalRules = [
  {
    track: "Constitutional Law",
    title: "Rational Basis Review",
    rule_text:
      "Government action need only be rationally related to a legitimate government interest. Most deferential standard of review.",
    applies_example:
      "Economic regulation requiring business licenses rationally relates to legitimate interest in public safety.",
    does_not_apply_example:
      "Law discriminating based on race requires strict scrutiny, not rational basis.",
    question: "What does rational basis review require?",
    option_a: "Compelling government interest",
    option_b: "Important government interest",
    option_c: "Legitimate government interest",
    option_d: "No government justification needed",
    correct_answer: 2,
    rationale:
      "Rational basis is the most deferential standard, requiring only legitimate government interest and rational relationship.",
    difficulty_level: "easy",
  },
  {
    track: "Constitutional Law",
    title: "Strict Scrutiny",
    rule_text:
      "Strict scrutiny requires compelling government interest achieved by narrowly tailored means. Applied to suspect classifications and fundamental rights.",
    applies_example:
      "Race-based affirmative action program must serve compelling interest and be narrowly tailored.",
    does_not_apply_example:
      "Economic regulation of businesses typically receives rational basis review, not strict scrutiny.",
    question: "When does strict scrutiny apply?",
    option_a: "All government regulations",
    option_b: "Suspect classifications and fundamental rights",
    option_c: "Economic regulations only",
    option_d: "State laws only",
    correct_answer: 1,
    rationale:
      "Strict scrutiny applies to suspect classifications (race, religion, national origin) and fundamental rights infringement.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Commerce Clause Power",
    rule_text:
      "Congress may regulate interstate commerce, including local activities that substantially affect interstate commerce when viewed cumulatively.",
    applies_example:
      "Federal law regulating local wheat production valid because cumulative effect substantially affects interstate commerce.",
    does_not_apply_example:
      "Purely local activity with no substantial effect on interstate commerce exceeds Commerce Clause power.",
    question: "What can Congress regulate under Commerce Clause?",
    option_a: "Only interstate transactions",
    option_b:
      "Interstate commerce and local activities substantially affecting it",
    option_c: "All economic activity",
    option_d: "Only import/export trade",
    correct_answer: 1,
    rationale:
      "Commerce Clause allows regulation of interstate commerce and local activities that substantially affect interstate commerce in aggregate.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Due Process - Substantive vs Procedural",
    rule_text:
      "Procedural due process requires fair procedures before depriving liberty/property. Substantive due process protects fundamental rights from arbitrary government action.",
    applies_example:
      "Procedural: right to hearing before license revocation. Substantive: right to privacy in reproductive decisions.",
    does_not_apply_example:
      "Economic regulation typically doesn't implicate substantive due process unless arbitrary/irrational.",
    question:
      "What's the difference between substantive and procedural due process?",
    option_a: "Substantive applies to states, procedural to federal government",
    option_b:
      "Procedural requires fair procedures, substantive protects fundamental rights",
    option_c: "No meaningful difference",
    option_d: "Substantive applies to property, procedural to liberty",
    correct_answer: 1,
    rationale:
      "Procedural due process ensures fair procedures before deprivation, while substantive due process protects fundamental rights from arbitrary government action.",
    difficulty_level: "hard",
  },
  {
    track: "Constitutional Law",
    title: "First Amendment - Content-Based Restrictions",
    rule_text:
      "Content-based speech restrictions receive strict scrutiny and are presumptively invalid unless compelling interest and narrowly tailored.",
    applies_example:
      "Law prohibiting criticism of government is content-based restriction requiring strict scrutiny.",
    does_not_apply_example:
      "Time, place, manner restriction on all speech in park regardless of content receives intermediate scrutiny.",
    question: "What standard applies to content-based speech restrictions?",
    option_a: "Rational basis review",
    option_b: "Intermediate scrutiny",
    option_c: "Strict scrutiny",
    option_d: "No constitutional protection",
    correct_answer: 2,
    rationale:
      "Content-based speech restrictions are presumptively invalid and subject to strict scrutiny as most dangerous form of speech regulation.",
    difficulty_level: "medium",
  },

  // Additional Constitutional Law Rules (6-25)
  {
    track: "Constitutional Law",
    title: "Intermediate Scrutiny",
    rule_text:
      "Intermediate scrutiny requires important government interest substantially related to achieving that interest. Applied to quasi-suspect classifications and some fundamental rights.",
    applies_example:
      "Gender-based classification must serve important government interest and be substantially related to that interest.",
    does_not_apply_example:
      "Age discrimination receives rational basis review, not intermediate scrutiny.",
    question: "When does intermediate scrutiny apply?",
    option_a: "All constitutional challenges",
    option_b: "Quasi-suspect classifications and certain fundamental rights",
    option_c: "Only race-based classifications",
    option_d: "Economic regulations",
    correct_answer: 1,
    rationale:
      "Intermediate scrutiny applies to quasi-suspect classifications like gender and certain fundamental rights.",
    difficulty_level: "hard",
  },
  {
    track: "Constitutional Law",
    title: "Equal Protection Clause",
    rule_text:
      "Equal Protection Clause requires that no state deny any person equal protection of laws, with scrutiny level varying by classification type.",
    applies_example:
      "State law treating people differently based on race receives strict scrutiny review.",
    does_not_apply_example:
      "Federal equal protection violations analyzed under Due Process, not Equal Protection.",
    question: "What does Equal Protection Clause require?",
    option_a: "Identical treatment for all persons",
    option_b:
      "Equal protection of laws with varying scrutiny by classification",
    option_c: "No government regulation of individuals",
    option_d: "Same outcome regardless of circumstances",
    correct_answer: 1,
    rationale:
      "Equal Protection requires equal protection of laws with scrutiny level depending on classification used.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Public Forum Doctrine",
    rule_text:
      "Traditional public forums require strict scrutiny for content-based restrictions; designated and nonpublic forums have different protection levels.",
    applies_example:
      "Streets and parks are traditional public forums requiring strict scrutiny for speech restrictions.",
    does_not_apply_example:
      "Government office building is nonpublic forum allowing reasonable speech restrictions.",
    question: "What protection do traditional public forums receive?",
    option_a: "No speech protection",
    option_b: "Strict scrutiny for content-based restrictions",
    option_c: "Only rational basis review",
    option_d: "Absolute speech protection",
    correct_answer: 1,
    rationale:
      "Traditional public forums like streets and parks require strict scrutiny for content-based speech restrictions.",
    difficulty_level: "hard",
  },
  {
    track: "Constitutional Law",
    title: "Establishment Clause",
    rule_text:
      "Establishment Clause prohibits government establishment of religion, requiring secular purpose, neutral effect, and no excessive entanglement.",
    applies_example:
      "Government funding of religious school violates Establishment Clause if primarily advancing religion.",
    does_not_apply_example:
      "Government accommodation of religion may be permissible if neutral toward religion.",
    question: "What does Establishment Clause prohibit?",
    option_a: "All mention of religion by government",
    option_b: "Government establishment of religion",
    option_c: "Private religious practice",
    option_d: "Religious symbols anywhere public",
    correct_answer: 1,
    rationale:
      "Establishment Clause prohibits government establishment of religion but permits neutral accommodation.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Free Exercise Clause",
    rule_text:
      "Free Exercise Clause protects religious practice, with neutral laws of general applicability receiving rational basis review.",
    applies_example:
      "Neutral criminal law applying to everyone doesn't violate Free Exercise just because affects religious practice.",
    does_not_apply_example:
      "Law specifically targeting religious practice receives strict scrutiny.",
    question: "How are neutral laws of general applicability reviewed?",
    option_a: "Strict scrutiny",
    option_b: "Rational basis review",
    option_c: "Intermediate scrutiny",
    option_d: "No constitutional protection",
    correct_answer: 1,
    rationale:
      "Neutral laws of general applicability receive rational basis review even if they incidentally burden religious practice.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "State Action Doctrine",
    rule_text:
      "Constitutional rights generally protect against government action, not private conduct, though private conduct may constitute state action in limited circumstances.",
    applies_example:
      "Private business discrimination doesn't violate Equal Protection - no state action.",
    does_not_apply_example:
      "Private business performing traditional government function may constitute state action.",
    question: "When do constitutional rights apply?",
    option_a: "Against all private and government action",
    option_b:
      "Generally against government action with limited private exceptions",
    option_c: "Only against federal government",
    option_d: "Never against government action",
    correct_answer: 1,
    rationale:
      "Constitutional rights primarily protect against government action, with limited exceptions for private conduct constituting state action.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Preemption Doctrine",
    rule_text:
      "Federal law preempts conflicting state law under Supremacy Clause through express preemption, field preemption, or conflict preemption.",
    applies_example:
      "Federal immigration law preempts conflicting state immigration regulations.",
    does_not_apply_example:
      "State law in traditional area with no federal involvement - no preemption.",
    question: "When does federal law preempt state law?",
    option_a: "Never, states retain sovereignty",
    option_b:
      "Through express preemption, field preemption, or conflict preemption",
    option_c: "Only when explicitly stated in Constitution",
    option_d: "Always, federal law is supreme",
    correct_answer: 1,
    rationale:
      "Federal law preempts state law through express preemption, field preemption, or when state law conflicts with federal law.",
    difficulty_level: "hard",
  },
  {
    track: "Constitutional Law",
    title: "Dormant Commerce Clause",
    rule_text:
      "Dormant Commerce Clause prohibits state laws that discriminate against or unduly burden interstate commerce.",
    applies_example:
      "State law favoring in-state businesses over out-of-state competitors violates Dormant Commerce Clause.",
    does_not_apply_example:
      "State law affecting commerce but not discriminating may be valid if benefits outweigh burdens.",
    question: "What does Dormant Commerce Clause prohibit?",
    option_a: "All state economic regulation",
    option_b:
      "State discrimination against interstate commerce and undue burdens",
    option_c: "Federal commerce regulation",
    option_d: "Interstate business activity",
    correct_answer: 1,
    rationale:
      "Dormant Commerce Clause prohibits state laws that discriminate against or place undue burdens on interstate commerce.",
    difficulty_level: "hard",
  },
  {
    track: "Constitutional Law",
    title: "Privileges and Immunities Clause",
    rule_text:
      "Privileges and Immunities Clause prohibits states from discriminating against out-of-state citizens regarding fundamental rights and economic opportunities.",
    applies_example:
      "State cannot charge higher legal fees to out-of-state attorneys without substantial justification.",
    does_not_apply_example:
      "State may restrict recreational hunting licenses to residents - not fundamental right.",
    question: "What does Privileges and Immunities Clause protect?",
    option_a: "All distinctions between residents and non-residents",
    option_b:
      "Out-of-state citizens' fundamental rights and economic opportunities",
    option_c: "Only federal constitutional rights",
    option_d: "Corporate rights in interstate commerce",
    correct_answer: 1,
    rationale:
      "Privileges and Immunities Clause protects out-of-state citizens from discrimination in fundamental rights and important economic opportunities.",
    difficulty_level: "hard",
  },
  {
    track: "Constitutional Law",
    title: "Takings Clause",
    rule_text:
      "Takings Clause requires just compensation when government takes private property for public use, including physical and regulatory takings.",
    applies_example:
      "Government condemning land for highway construction requires just compensation.",
    does_not_apply_example:
      "General zoning regulation limiting property use typically doesn't require compensation.",
    question: "When does Takings Clause require compensation?",
    option_a: "For all government regulations",
    option_b: "When government takes private property for public use",
    option_c: "Only for physical occupation",
    option_d: "Never, government has unlimited power",
    correct_answer: 1,
    rationale:
      "Takings Clause requires just compensation when government takes private property for public use, including regulatory takings in some cases.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Separation of Powers",
    rule_text:
      "Separation of powers divides federal government into legislative, executive, and judicial branches with checks and balances.",
    applies_example:
      "Congress cannot remove executive officials except through impeachment process.",
    does_not_apply_example:
      "Some overlap between branches permitted if not undermining essential functions.",
    question: "What does separation of powers prevent?",
    option_a: "Any cooperation between branches",
    option_b: "Concentration of power in one branch",
    option_c: "Federal government action",
    option_d: "Individual rights violations",
    correct_answer: 1,
    rationale:
      "Separation of powers prevents dangerous concentration of power by dividing government functions among three branches.",
    difficulty_level: "medium",
  },
  {
    track: "Constitutional Law",
    title: "Tenth Amendment",
    rule_text:
      "Tenth Amendment reserves powers not delegated to federal government to states, limiting federal commandeering of state governments.",
    applies_example:
      "Federal law cannot require state officials to enforce federal regulatory program.",
    does_not_apply_example:
      "Federal law may provide incentives for state compliance without commandeering.",
    question: "What does Tenth Amendment limit?",
    option_a: "All federal government power",
    option_b: "Federal commandeering of state governments",
    option_c: "State regulation of individuals",
    option_d: "Individual constitutional rights",
    correct_answer: 1,
    rationale:
      "Tenth Amendment limits federal commandeering of state governments but doesn't limit federal power over individuals.",
    difficulty_level: "medium",
  },
];
