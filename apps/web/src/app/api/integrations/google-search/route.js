// Mock Google Search API endpoint
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
      return Response.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      );
    }

    // Mock search results for legal content
    const mockResults = {
      items: [
        {
          title: `${query} - Legal Analysis`,
          snippet: `Comprehensive legal analysis and case law review for ${query}. This resource covers key precedents and judicial interpretations.`,
          displayLink: "law.cornell.edu",
          link: "https://law.cornell.edu"
        },
        {
          title: `Case Law: ${query}`,
          snippet: `Federal and state court decisions related to ${query}. Includes circuit court rulings and Supreme Court opinions.`,
          displayLink: "casetext.com",
          link: "https://casetext.com"
        },
        {
          title: `${query} - Bar Exam Study Guide`,
          snippet: `Essential study materials and practice questions for bar exam preparation covering ${query} topics.`,
          displayLink: "barbri.com",
          link: "https://barbri.com"
        },
        {
          title: `Legal Doctrine: ${query}`,
          snippet: `Scholarly articles and legal commentary on ${query}. Academic perspectives and critical analysis.`,
          displayLink: "heinonline.org",
          link: "https://heinonline.org"
        },
        {
          title: `Practice Guide: ${query}`,
          snippet: `Practical guidance for attorneys handling ${query} matters. Includes forms, checklists, and best practices.`,
          displayLink: "americanbar.org",
          link: "https://americanbar.org"
        }
      ]
    };

    return Response.json(mockResults);
  } catch (error) {
    console.error('Error in mock Google Search:', error);
    return Response.json(
      { error: 'Failed to perform search' },
      { status: 500 }
    );
  }
}