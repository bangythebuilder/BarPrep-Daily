import { neon } from '@neondatabase/serverless';

// Enhanced error handling for database operations
class DatabaseError extends Error {
  constructor(message, originalError = null) {
    super(message);
    this.name = 'DatabaseError';
    this.originalError = originalError;
  }
}

// Create a wrapper around the neon client with better error handling
const createDatabaseClient = () => {
  if (!process.env.DATABASE_URL) {
    const error = new DatabaseError(
      'No database connection string was provided. Please set DATABASE_URL environment variable.'
    );
    console.error('Database configuration error:', error.message);
    throw error;
  }

  const client = neon(process.env.DATABASE_URL);
  
  // Wrap the client with error handling
  const wrappedClient = async (query, params = []) => {
    try {
      console.log('Executing query:', query.substring(0, 100) + '...');
      const result = await client(query, params);
      return result;
    } catch (error) {
      console.error('Database query error:', {
        query: query.substring(0, 200),
        params: params.length > 0 ? params : 'none',
        error: error.message
      });
      
      // Re-throw with more context
      throw new DatabaseError(
        `Database query failed: ${error.message}`,
        error
      );
    }
  };

  // Add transaction support with error handling
  wrappedClient.transaction = async (queries) => {
    try {
      console.log('Starting database transaction with', queries.length, 'queries');
      const result = await client.transaction(queries);
      console.log('Transaction completed successfully');
      return result;
    } catch (error) {
      console.error('Database transaction error:', {
        queryCount: queries.length,
        error: error.message
      });
      
      throw new DatabaseError(
        `Database transaction failed: ${error.message}`,
        error
      );
    }
  };

  return wrappedClient;
};

// Create the database client
let sql;
try {
  sql = createDatabaseClient();
} catch (error) {
  console.error('Failed to initialize database client:', error.message);
  // Create a fallback that throws errors
  sql = () => {
    throw new DatabaseError('Database not available');
  };
  sql.transaction = () => {
    throw new DatabaseError('Database not available');
  };
}

export default sql;
export { DatabaseError };