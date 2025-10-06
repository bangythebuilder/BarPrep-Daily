export const propertyRules = [
      {
        track: "Property",
        title: "Fee Simple Absolute",
        rule_text:
          "Fee simple absolute is the largest estate in land, giving owner complete ownership rights with no conditions or limitations.",
        applies_example:
          "'To A' or 'To A and his heirs' creates fee simple absolute with unlimited duration.",
        does_not_apply_example:
          "'To A for life' creates life estate, not fee simple absolute.",
        question: "What characterizes fee simple absolute?",
        option_a: "Ownership limited to life of grantee",
        option_b: "Complete ownership with no conditions or time limits",
        option_c: "Ownership subject to condition subsequent",
        option_d: "Ownership that automatically expires",
        correct_answer: 1,
        rationale:
          "Fee simple absolute provides complete ownership without conditions, limitations, or expiration - the largest possible estate.",
        difficulty_level: "easy",
      },
      {
        track: "Property",
        title: "Life Estate",
        rule_text:
          "Life estate gives ownership for the life of the grantee (or another person), with remainder or reversion when life tenant dies.",
        applies_example:
          "'To A for life' creates life estate in A, with reversion to grantor when A dies.",
        does_not_apply_example:
          "'To A and his heirs' creates fee simple absolute, not life estate.",
        question: "What happens when life tenant dies?",
        option_a: "Estate continues to heirs",
        option_b: "Property reverts to grantor or goes to remainderman",
        option_c: "Property goes to state",
        option_d: "Estate becomes fee simple",
        correct_answer: 1,
        rationale:
          "Life estate terminates upon life tenant's death, with property reverting to grantor or passing to remainder holder.",
        difficulty_level: "easy",
      },
      {
        track: "Property",
        title: "Easement by Prescription",
        rule_text:
          "Easement acquired by open, notorious, continuous, and hostile use for statutory period, without permission.",
        applies_example:
          "Neighbor uses path across property openly for 20 years without permission - prescriptive easement.",
        does_not_apply_example:
          "Occasional use with landowner's permission - not hostile or continuous.",
        question: "What elements are required for prescriptive easement?",
        option_a:
          "Open, notorious, continuous, hostile use for statutory period",
        option_b: "Written agreement only",
        option_c: "Payment of consideration",
        option_d: "Government approval",
        correct_answer: 0,
        rationale:
          "Prescriptive easement requires adverse use that is open, notorious, continuous, and hostile for the statutory period.",
        difficulty_level: "medium",
      },
      {
        track: "Property",
        title: "Adverse Possession",
        rule_text:
          "Adverse possession requires actual, open, notorious, exclusive, and continuous possession that is hostile to true owner for statutory period.",
        applies_example:
          "Person occupies vacant lot, fences it, pays taxes, treats as own for 20+ years - adverse possession.",
        does_not_apply_example:
          "Occasional trespassing or use with owner's permission - not continuous or hostile.",
        question: "What are the elements of adverse possession?",
        option_a:
          "Actual, open, notorious, exclusive, continuous, hostile possession",
        option_b: "Payment of taxes only",
        option_c: "Good faith belief of ownership",
        option_d: "Written claim to property",
        correct_answer: 0,
        rationale:
          "Adverse possession requires all elements: actual, open, notorious, exclusive, continuous, and hostile possession for statutory period.",
        difficulty_level: "medium",
      },
      {
        track: "Property",
        title: "Landlord-Tenant: Warranty of Habitability",
        rule_text:
          "Residential leases include implied warranty that premises will be habitable and fit for basic residential use.",
        applies_example:
          "Apartment with no heat, broken plumbing, or serious safety hazards violates warranty of habitability.",
        does_not_apply_example:
          "Minor cosmetic issues or wear-and-tear typically don't violate habitability warranty.",
        question: "What does warranty of habitability require?",
        option_a: "Perfect condition at all times",
        option_b: "Basic habitability and fitness for residential use",
        option_c: "Luxury amenities",
        option_d: "Applies to commercial leases only",
        correct_answer: 1,
        rationale:
          "Warranty of habitability ensures residential premises meet basic standards for human habitation and safety.",
        difficulty_level: "easy",
      },
    ];
