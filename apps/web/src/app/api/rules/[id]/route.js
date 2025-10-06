import sql from '@/app/api/utils/sql';

// Get a specific rule by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!id || isNaN(parseInt(id))) {
      return Response.json(
        { success: false, error: 'Invalid rule ID' },
        { status: 400 }
      );
    }

    const rules = await sql`
      SELECT * FROM rules WHERE id = ${parseInt(id)}
    `;

    if (rules.length === 0) {
      return Response.json(
        { success: false, error: 'Rule not found' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: rules[0]
    });
  } catch (error) {
    console.error('Error fetching rule:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch rule' },
      { status: 500 }
    );
  }
}

// Update a rule by ID
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updateData = await request.json();

    if (!id || isNaN(parseInt(id))) {
      return Response.json(
        { success: false, error: 'Invalid rule ID' },
        { status: 400 }
      );
    }

    // Build dynamic update query
    const allowedFields = [
      'track', 'title', 'rule_text', 'applies_example', 'does_not_apply_example',
      'question', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer',
      'rationale', 'difficulty_level', 'is_premium'
    ];

    const updateFields = [];
    const updateValues = [];
    let paramIndex = 1;

    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key) && value !== undefined) {
        updateFields.push(`${key} = $${paramIndex}`);
        updateValues.push(value);
        paramIndex++;
      }
    }

    if (updateFields.length === 0) {
      return Response.json(
        { success: false, error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    // Add updated_at timestamp
    updateFields.push(`updated_at = $${paramIndex}`);
    updateValues.push(new Date());
    paramIndex++;

    // Add ID for WHERE clause
    updateValues.push(parseInt(id));

    const query = `
      UPDATE rules 
      SET ${updateFields.join(', ')} 
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await sql(query, updateValues);

    if (result.length === 0) {
      return Response.json(
        { success: false, error: 'Rule not found' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: result[0]
    });
  } catch (error) {
    console.error('Error updating rule:', error);
    return Response.json(
      { success: false, error: 'Failed to update rule' },
      { status: 500 }
    );
  }
}

// Delete a rule by ID
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    if (!id || isNaN(parseInt(id))) {
      return Response.json(
        { success: false, error: 'Invalid rule ID' },
        { status: 400 }
      );
    }

    const result = await sql`
      DELETE FROM rules WHERE id = ${parseInt(id)} RETURNING id
    `;

    if (result.length === 0) {
      return Response.json(
        { success: false, error: 'Rule not found' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: 'Rule deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting rule:', error);
    return Response.json(
      { success: false, error: 'Failed to delete rule' },
      { status: 500 }
    );
  }
}