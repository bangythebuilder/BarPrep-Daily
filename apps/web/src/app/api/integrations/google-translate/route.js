// Mock Google Translate API endpoint
export async function POST(request) {
  try {
    const body = await request.text();
    const params = new URLSearchParams(body);
    const textToTranslate = params.get('q');
    const targetLanguage = params.get('target');

    if (!textToTranslate || !targetLanguage) {
      return Response.json(
        { error: 'Text and target language are required' },
        { status: 400 }
      );
    }

    // Mock translation - for demo purposes
    let translatedText = textToTranslate;
    
    if (targetLanguage === 'es') {
      // Simple mock Spanish translations for legal terms
      translatedText = textToTranslate
        .replace(/contract/gi, 'contrato')
        .replace(/law/gi, 'ley')
        .replace(/court/gi, 'tribunal')
        .replace(/evidence/gi, 'evidencia')
        .replace(/property/gi, 'propiedad')
        .replace(/criminal/gi, 'criminal')
        .replace(/tort/gi, 'agravio')
        .replace(/constitutional/gi, 'constitucional')
        .replace(/rule/gi, 'regla')
        .replace(/case/gi, 'caso')
        .replace(/legal/gi, 'legal')
        .replace(/attorney/gi, 'abogado')
        .replace(/judge/gi, 'juez')
        .replace(/jury/gi, 'jurado')
        .replace(/trial/gi, 'juicio')
        .replace(/defendant/gi, 'demandado')
        .replace(/plaintiff/gi, 'demandante')
        .replace(/liability/gi, 'responsabilidad')
        .replace(/damages/gi, 'daños')
        .replace(/breach/gi, 'incumplimiento')
        .replace(/negligence/gi, 'negligencia');
      
      // Add Spanish legal context if original text doesn't have translations
      if (translatedText === textToTranslate) {
        translatedText = `[Traducción al español] ${textToTranslate}`;
      }
    }

    const mockResponse = {
      data: {
        translations: [
          {
            translatedText: translatedText,
            detectedSourceLanguage: 'en'
          }
        ]
      }
    };

    return Response.json(mockResponse);
  } catch (error) {
    console.error('Error in mock Google Translate:', error);
    return Response.json(
      { error: 'Failed to translate text' },
      { status: 500 }
    );
  }
}