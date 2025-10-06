import sql from '@/app/api/utils/sql';
import { auth } from '@/auth';

// User-friendly flashcard import endpoint
export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { format, data, source, track_preference } = await request.json();

    if (!format || !data) {
      return Response.json(
        { success: false, error: 'Format and data are required' },
        { status: 400 }
      );
    }

    // Forward to admin import endpoint with additional user context
    const importResponse = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/admin/import-rules`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        format,
        data,
        source,
        validate: false, // More lenient validation for user imports
      }),
    });

    const importResult = await importResponse.json();

    if (!importResult.success) {
      return Response.json(importResult, { status: importResponse.status });
    }

    // If user has track preference, update imported rules
    if (track_preference && importResult.data?.imported_count > 0) {
      try {
        await sql`
          UPDATE rules 
          SET track = ${track_preference}
          WHERE id IN (
            SELECT id FROM rules 
            WHERE created_at >= NOW() - INTERVAL '1 minute'
            ORDER BY created_at DESC 
            LIMIT ${importResult.data.imported_count}
          )
        `;
      } catch (error) {
        console.error('Error updating track preference:', error);
        // Don't fail the import, just log the error
      }
    }

    // Create user achievement for first import
    try {
      await sql`
        INSERT INTO user_achievements (user_id, achievement_type, achievement_data)
        VALUES (${session.user.id}, 'first_import', ${JSON.stringify({
          source: source || format,
          count: importResult.data.imported_count,
          timestamp: new Date().toISOString()
        })})
        ON CONFLICT (user_id, achievement_type) DO NOTHING
      `;
    } catch (error) {
      console.error('Error creating achievement:', error);
      // Don't fail the import
    }

    return Response.json({
      success: true,
      message: `Successfully imported ${importResult.data.imported_count} flashcards from ${source || format}!`,
      data: {
        imported_count: importResult.data.imported_count,
        skipped_count: importResult.data.skipped_count,
        source: source || format,
        preview_rules: importResult.data.imported_rules,
      }
    });

  } catch (error) {
    console.error('Error importing flashcards:', error);
    return Response.json(
      { success: false, error: 'Failed to import flashcards', details: error.message },
      { status: 500 }
    );
  }
}

// Get supported import formats and instructions
export async function GET() {
  try {
    const instructions = {
      quizlet: {
        name: "Quizlet",
        description: "Import your Quizlet study sets",
        icon: "📚",
        steps: [
          "Open your Quizlet study set",
          "Click on 'Export' or 'Share'",
          "Select 'Copy text' or 'Export as text'",
          "Copy all the text and paste it here",
          "Make sure each line has: Term [tab/separator] Definition"
        ],
        supported_separators: ["Tab", "Pipe (|)", "Semicolon (;;)", "Dash ( - )", "Colon (:)"],
        example: "Hearsay\tAn out-of-court statement offered to prove the truth of the matter asserted\nRelevance\tEvidence having any tendency to make a fact more or less probable"
      },
      anki: {
        name: "Anki",
        description: "Import from Anki flashcard decks",
        icon: "🧠",
        steps: [
          "Open Anki and select your deck",
          "Go to File → Export",
          "Choose 'Notes in Plain Text'",
          "Click Export and save the file",
          "Open the file and copy all text",
          "Paste the text here"
        ],
        supported_formats: ["Tab-separated", "JSON export"],
        example: "Mens Rea\tThe mental element of a crime; guilty mind\tCriminal Law\nActus Reus\tThe physical element of a crime; guilty act\tCriminal Law"
      },
      studyblue: {
        name: "StudyBlue",
        description: "Import StudyBlue flashcards",
        icon: "💙",
        steps: [
          "Open your StudyBlue flashcard set",
          "Look for an 'Export' or 'Download' option",
          "Export as CSV or text format",
          "Copy the exported content",
          "Paste it here"
        ],
        supported_formats: ["CSV", "JSON", "Text"],
        example: "Term,Definition,Category\nTort,A civil wrong,Torts\nContract,A legally binding agreement,Contracts"
      },
      cram: {
        name: "Cram",
        description: "Import from Cram.com",
        icon: "⚡",
        steps: [
          "Open your Cram flashcard set",
          "Look for 'Export' or 'Print' options",
          "Copy the flashcard content",
          "Paste it here with each card on a new line"
        ],
        supported_separators: ["Dash ( - )", "Colon (:)", "Tab", "Semicolon (;;)"],
        example: "Negligence - Failure to exercise reasonable care\nBattery - Intentional harmful contact"
      },
      brainscape: {
        name: "Brainscape",
        description: "Import Brainscape cards",
        icon: "🎓",
        steps: [
          "Open your Brainscape deck",
          "Look for export functionality",
          "Export as JSON or CSV",
          "Copy the exported data",
          "Paste it here"
        ],
        supported_formats: ["JSON", "CSV"],
        example: '{"cards": [{"question": "What is a contract?", "answer": "A legally binding agreement"}]}'
      },
      flashcards: {
        name: "Generic Flashcards",
        description: "Import any flashcard format",
        icon: "📖",
        steps: [
          "Copy your flashcards from any app",
          "Format as: Term [separator] Definition",
          "Put each card on a new line",
          "Use consistent separators"
        ],
        supported_separators: ["Tab", "Pipe (|)", "Dash ( - )", "Colon (:)", "Double colon (::)"],
        example: "Due Process | Constitutional protection against arbitrary government action\nEqual Protection | Constitutional guarantee of equal treatment under law"
      }
    };

    return Response.json({
      success: true,
      data: {
        supported_formats: Object.keys(instructions),
        instructions,
        tips: [
          "Make sure each flashcard is on a separate line",
          "Use consistent separators between terms and definitions",
          "The app will automatically detect the best law track for each card",
          "You can manually set a track preference for all imported cards",
          "Imported cards will be converted to multiple choice questions automatically"
        ]
      }
    });

  } catch (error) {
    console.error('Error fetching import instructions:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch instructions' },
      { status: 500 }
    );
  }
}