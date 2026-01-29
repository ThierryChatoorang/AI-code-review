const openai = require('../config/openai');

// Analyseer code met AI
exports.analyzeCode = async (code, language) => {
  try {
    const prompt = `Analyseer deze ${language} code en geef gedetailleerde feedback in het NEDERLANDS over:

1. **Code kwaliteit** (0-10)
2. **Bugs en potentiële problemen**
3. **Best practices die ontbreken**
4. **Security issues**
5. **Performance verbeteringen**
6. **Code leesbaarheid**

Code:
\`\`\`${language.toLowerCase()}
${code}
\`\`\`

Geef een gestructureerd antwoord in JSON format met de volgende structuur:
{
  "score": <getal 0-10>,
  "feedback": {
    "bugs": ["lijst met bugs"],
    "bestPractices": ["lijst met best practices"],
    "security": ["lijst met security issues"],
    "performance": ["lijst met performance tips"],
    "readability": ["lijst met leesbaarheid tips"]
  },
  "summary": "korte samenvatting"
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "Je bent een expert code reviewer die helpt met het verbeteren van code kwaliteit. Geef altijd constructieve en bruikbare feedback in het Nederlands."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    const content = response.choices[0].message.content;
    
    // Parse JSON uit response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    // Fallback als geen JSON gevonden
    return {
      score: 5,
      feedback: {
        bugs: [],
        bestPractices: [],
        security: [],
        performance: [],
        readability: []
      },
      summary: content
    };

  } catch (error) {
    console.error('Error bij AI analyse:', error);
    throw new Error('AI analyse mislukt: ' + error.message);
  }
};

// Genereer verbeterde code
exports.improveCode = async (code, feedback, language) => {
  try {
    const feedbackText = JSON.stringify(feedback, null, 2);
    
    const prompt = `Gegeven deze ${language} code en de volgende feedback:

Originele Code:
\`\`\`${language.toLowerCase()}
${code}
\`\`\`

Feedback:
${feedbackText}

Verbeter de code op basis van de feedback. Geef ALLEEN de verbeterde code terug, geen uitleg.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "Je bent een expert programmeur die code verbetert op basis van feedback. Geef alleen de verbeterde code terug, zonder extra uitleg of markdown formatting."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 3000
    });

    let improvedCode = response.choices[0].message.content;
    
    // Verwijder markdown code blocks als die er zijn
    improvedCode = improvedCode.replace(/```[\w]*\n?/g, '').trim();
    
    return improvedCode;

  } catch (error) {
    console.error('Error bij code verbetering:', error);
    return code; // Return originele code bij fout
  }
};