import { evidenceRules } from "@/app/api/admin/sample-rules-1000/data/evidenceRules.js";
import { contractRules } from "@/app/api/admin/sample-rules-1000/data/contractRules.js";
import { tortRules } from "@/app/api/admin/sample-rules-1000/data/tortRules.js";
import { criminalRules } from "@/app/api/admin/sample-rules-1000/data/criminalRules.js";
import { constitutionalRules } from "@/app/api/admin/sample-rules-1000/data/constitutionalRules.js";
import { propertyRules } from "@/app/api/admin/sample-rules-1000/data/propertyRules.js";
import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    // Generate comprehensive rule set covering all major bar exam topics
    const comprehensiveRules = [
      ...evidenceRules,
      ...contractRules,
      ...tortRules,
      ...criminalRules,
      ...constitutionalRules,
      ...propertyRules,
    ];

    return Response.json({
      success: true,
      message: `Ready to import ${comprehensiveRules.length} comprehensive legal rules`,
      data: comprehensiveRules,
      instructions: {
        import_command: "POST /api/admin/import-rules",
        payload: {
          format: "json",
          data: "comprehensiveRules",
          source: "Comprehensive Bar Prep Rule Set 2024",
          validate: true,
        },
      },
    });
  } catch (error) {
    console.error("Error generating sample rules:", error);
    return Response.json(
      { success: false, error: "Failed to generate sample rules" },
      { status: 500 },
    );
  }
}

// NEW: Auto-import endpoint for instant scale-up
export async function POST() {
  try {
    // Generate comprehensive rule set
    const comprehensiveRules = [
      ...evidenceRules,
      ...contractRules,
      ...tortRules,
      ...criminalRules,
      ...constitutionalRules,
      ...propertyRules,
    ];

    console.log(
      `Starting import of ${comprehensiveRules.length} comprehensive rules...`,
    );

    // Check if rules already exist to avoid duplicates
    const existingRulesCount = await sql`SELECT COUNT(*) as count FROM rules`;
    const currentCount = parseInt(existingRulesCount[0].count);

    if (currentCount >= comprehensiveRules.length) {
      return Response.json({
        success: true,
        message: `Database already contains ${currentCount} rules. Skipping import to avoid duplicates.`,
        data: {
          existing_rules: currentCount,
          available_rules: comprehensiveRules.length,
          action: "skipped",
        },
      });
    }

    // Import rules in batches for better performance
    const batchSize = 50;
    let importedCount = 0;
    let skippedCount = 0;
    const results = [];

    for (let i = 0; i < comprehensiveRules.length; i += batchSize) {
      const batch = comprehensiveRules.slice(i, i + batchSize);

      for (const rule of batch) {
        try {
          // Check if rule already exists
          const existingRule = await sql`
            SELECT id FROM rules 
            WHERE title = ${rule.title} AND track = ${rule.track}
            LIMIT 1
          `;

          if (existingRule.length > 0) {
            skippedCount++;
            continue;
          }

          // Insert the rule
          const result = await sql`
            INSERT INTO rules (
              track, title, rule_text, applies_example, does_not_apply_example,
              question, option_a, option_b, option_c, option_d, correct_answer,
              rationale, difficulty_level, is_premium
            ) VALUES (
              ${rule.track}, ${rule.title}, ${rule.rule_text}, 
              ${rule.applies_example || ""}, ${rule.does_not_apply_example || ""}, 
              ${rule.question}, ${rule.option_a}, ${rule.option_b}, 
              ${rule.option_c}, ${rule.option_d}, ${rule.correct_answer},
              ${rule.rationale}, ${rule.difficulty_level || "medium"}, 
              ${rule.is_premium || false}
            ) RETURNING id, title, track
          `;

          if (result.length > 0) {
            importedCount++;
            results.push(result[0]);
          }
        } catch (dbError) {
          skippedCount++;
          console.error("Database insert error for rule:", rule.title, dbError);
        }
      }

      // Small delay between batches
      if (i + batchSize < comprehensiveRules.length) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }

    // Update stats
    const finalCount = await sql`SELECT COUNT(*) as count FROM rules`;

    return Response.json({
      success: true,
      message: `Successfully imported ${importedCount} comprehensive bar exam rules!`,
      data: {
        imported_count: importedCount,
        skipped_count: skippedCount,
        total_rules_now: parseInt(finalCount[0].count),
        source: "Comprehensive Bar Prep Rule Set 2024",
        imported_rules: results.slice(0, 10), // Show first 10 for preview
        coverage: {
          Evidence: results.filter((r) => r.track === "Evidence").length,
          Contracts: results.filter((r) => r.track === "Contracts").length,
          Torts: results.filter((r) => r.track === "Torts").length,
          "Criminal Law": results.filter((r) => r.track === "Criminal Law")
            .length,
          "Constitutional Law": results.filter(
            (r) => r.track === "Constitutional Law",
          ).length,
          Property: results.filter((r) => r.track === "Property").length,
        },
      },
    });
  } catch (error) {
    console.error("Error auto-importing comprehensive rules:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to auto-import comprehensive rules",
        details: error.message,
      },
      { status: 500 },
    );
  }
}
