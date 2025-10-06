export async function POST(request) {
  try {
    const { sources } = await request.json();
    
    if (!sources || !Array.isArray(sources)) {
      return Response.json(
        { error: "Sources array is required" },
        { status: 400 }
      );
    }

    const updates = [];

    // Scrape legal news from various sources
    for (const sourceUrl of sources) {
      try {
        const response = await fetch('/integrations/web-scraping/post', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: sourceUrl,
            getText: true,
          }),
        });

        if (response.ok) {
          const text = await response.text();
          
          // Extract news articles from the scraped content
          const articles = extractArticles(text, sourceUrl);
          updates.push(...articles);
        }
      } catch (error) {
        console.error(`Error scraping ${sourceUrl}:`, error);
        // Continue with other sources even if one fails
      }
    }

    // If no updates found from scraping, return empty array instead of sample data
    if (updates.length === 0) {
      console.log('No legal updates found from scraping sources');
    }

    return Response.json({
      success: true,
      updates: updates.slice(0, 10), // Limit to 10 most recent
    });

  } catch (error) {
    console.error('Error in legal-updates API:', error);
    return Response.json(
      { error: "Failed to fetch legal updates" },
      { status: 500 }
    );
  }
}

function extractArticles(text, sourceUrl) {
  const articles = [];
  
  // Simple text parsing to extract potential news items
  // This is a basic implementation - in production you'd want more sophisticated parsing
  const lines = text.split('\n').filter(line => line.trim().length > 50);
  
  // Look for potential headlines and content
  for (let i = 0; i < Math.min(lines.length, 20); i++) {
    const line = lines[i].trim();
    
    // Skip common navigation/header text
    if (line.includes('Skip to') || 
        line.includes('Menu') || 
        line.includes('Search') ||
        line.includes('Subscribe') ||
        line.includes('Login') ||
        line.length < 20) {
      continue;
    }

    // Look for text that might be headlines (shorter, followed by longer text)
    if (line.length < 200 && i + 1 < lines.length) {
      const nextLine = lines[i + 1].trim();
      
      if (nextLine.length > 100 && nextLine.length < 500) {
        articles.push({
          title: line,
          summary: nextLine.substring(0, 200) + '...',
          source: getSourceName(sourceUrl),
          url: sourceUrl,
          timestamp: new Date().toISOString(),
        });
      }
    }
  }

  return articles.slice(0, 3); // Limit per source
}

function getSourceName(url) {
  try {
    const domain = new URL(url).hostname;
    if (domain.includes('law.com')) return 'Law.com';
    if (domain.includes('americanbar.org')) return 'American Bar Association';
    if (domain.includes('lawandeconomics.org')) return 'Law & Economics';
    return domain.replace('www.', '');
  } catch {
    return 'Legal News Source';
  }
}

// Sample data function removed - all legal updates now come from real sources