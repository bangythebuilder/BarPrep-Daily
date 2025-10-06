// Mock Book Search API endpoint for legal study materials
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const subject = searchParams.get('subject');

    if (!query && !subject) {
      return Response.json(
        { error: 'Query or subject parameter is required' },
        { status: 400 }
      );
    }

    // Mock legal book database
    const legalBooks = [
      {
        title: "Evidence: Examples & Explanations",
        author_name: ["Arthur Best"],
        first_publish_year: 2019,
        subject: "Evidence",
        isbn: "9781543807540",
        description: "Clear explanations of the Federal Rules of Evidence with practical examples."
      },
      {
        title: "Contracts: Examples & Explanations",
        author_name: ["Brian A. Blum"],
        first_publish_year: 2021,
        subject: "Contracts", 
        isbn: "9781543855623",
        description: "Comprehensive guide to contract law with real-world examples and explanations."
      },
      {
        title: "Torts: Examples & Explanations",
        author_name: ["Richard A. Epstein"],
        first_publish_year: 2020,
        subject: "Torts",
        isbn: "9781543855630", 
        description: "Thorough coverage of tort law principles with practical applications."
      },
      {
        title: "Criminal Law: Examples & Explanations",
        author_name: ["Richard G. Singer", "John Q. La Fond"],
        first_publish_year: 2020,
        subject: "Criminal Law",
        isbn: "9781543855647",
        description: "Complete guide to criminal law with case studies and explanations."
      },
      {
        title: "Constitutional Law: Principles and Policies",
        author_name: ["Erwin Chemerinsky"],
        first_publish_year: 2019,
        subject: "Constitutional Law",
        isbn: "9781543807557",
        description: "Authoritative text on constitutional law principles and Supreme Court decisions."
      },
      {
        title: "Property Law: Rules, Policies, and Practices",
        author_name: ["Joseph William Singer"],
        first_publish_year: 2021,
        subject: "Property",
        isbn: "9781543855654",
        description: "Modern approach to property law with contemporary issues and cases."
      },
      {
        title: "Barbri Bar Review: Evidence",
        author_name: ["Barbri"],
        first_publish_year: 2023,
        subject: "Evidence",
        isbn: "9781543855661",
        description: "Comprehensive bar exam preparation for Evidence with practice questions."
      },
      {
        title: "Themis Bar Review: Contracts",
        author_name: ["Themis"],
        first_publish_year: 2023,
        subject: "Contracts",
        isbn: "9781543855678",
        description: "Targeted bar exam study guide for Contracts with model answers."
      },
      {
        title: "Kaplan Bar Review: Criminal Law",
        author_name: ["Kaplan"],
        first_publish_year: 2023,
        subject: "Criminal Law", 
        isbn: "9781543855685",
        description: "Effective bar exam preparation for Criminal Law with practice exams."
      },
      {
        title: "Emanuel Law Outlines: Torts",
        author_name: ["Steven L. Emanuel"],
        first_publish_year: 2022,
        subject: "Torts",
        isbn: "9781543855692",
        description: "Detailed outline of tort law with key cases and black letter law."
      }
    ];

    let filteredBooks = legalBooks;

    // Filter by subject if provided
    if (subject) {
      filteredBooks = filteredBooks.filter(book => 
        book.subject.toLowerCase() === subject.toLowerCase()
      );
    }

    // Filter by query if provided
    if (query) {
      const searchTerm = query.toLowerCase();
      filteredBooks = filteredBooks.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.subject.toLowerCase().includes(searchTerm) ||
        book.author_name.some(author => author.toLowerCase().includes(searchTerm))
      );
    }

    return Response.json({
      docs: filteredBooks,
      numFound: filteredBooks.length
    });
  } catch (error) {
    console.error('Error in mock book search:', error);
    return Response.json(
      { error: 'Failed to search books' },
      { status: 500 }
    );
  }
}