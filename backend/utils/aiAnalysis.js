const Sentiment = require("sentiment");
const natural = require("natural");

const sentiment = new Sentiment();

/**
 * Analyze sentiment of text content
 * @param {string} text - Text to analyze
 * @returns {object} Sentiment analysis results
 */
const analyzeSentiment = async (text) => {
  try {
    const result = sentiment.analyze(text);

    // Normalize the score to be between -1 and 1
    const normalizedScore = Math.max(-1, Math.min(1, result.score / 10));

    // Calculate positive, negative, and neutral percentages
    const totalWords = text.split(/\s+/).length;
    const positiveRatio = result.positive.length / totalWords;
    const negativeRatio = result.negative.length / totalWords;
    const neutralRatio = 1 - positiveRatio - negativeRatio;

    return {
      compound: normalizedScore,
      positive: Math.round(positiveRatio * 100) / 100,
      negative: Math.round(negativeRatio * 100) / 100,
      neutral: Math.round(neutralRatio * 100) / 100,
      score: result.score,
      comparative: result.comparative,
      tokens: result.tokens,
      words: result.words,
      positiveWords: result.positive,
      negativeWords: result.negative,
    };
  } catch (error) {
    console.error("Sentiment analysis error:", error);
    return {
      compound: 0,
      positive: 0,
      negative: 0,
      neutral: 1,
      score: 0,
      comparative: 0,
      tokens: [],
      words: [],
      positiveWords: [],
      negativeWords: [],
    };
  }
};

/**
 * Extract keywords from text
 * @param {string} text - Text to extract keywords from
 * @returns {array} Array of keywords
 */
const extractKeywords = async (text) => {
  try {
    // Tokenize and clean the text
    const tokens = natural.WordTokenizer().tokenize(text.toLowerCase());

    // Remove stop words
    const stopWords = natural.stopwords;
    const filteredTokens = tokens.filter(
      (token) =>
        !stopWords.includes(token) &&
        token.length > 2 &&
        /^[a-zA-Z]+$/.test(token),
    );

    // Calculate word frequency
    const frequency = {};
    filteredTokens.forEach((token) => {
      frequency[token] = (frequency[token] || 0) + 1;
    });

    // Sort by frequency and return top keywords
    const keywords = Object.entries(frequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([word]) => word);

    return keywords;
  } catch (error) {
    console.error("Keyword extraction error:", error);
    return [];
  }
};

/**
 * Extract named entities from text (basic implementation)
 * @param {string} text - Text to extract entities from
 * @returns {array} Array of entities
 */
const extractEntities = async (text) => {
  try {
    const entities = [];

    // Simple regex patterns for basic entity recognition
    const patterns = {
      PERSON: /\b[A-Z][a-z]+ [A-Z][a-z]+\b/g, // Simple name pattern
      LOCATION:
        /\b(Delhi|Mumbai|Bangalore|Chennai|Kolkata|Hyderabad|Pune|Ahmedabad|Jaipur|Lucknow|India|USA|UK|Canada)\b/gi,
      DATE: /\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b/g,
      TIME: /\b\d{1,2}:\d{2}\s?(AM|PM|am|pm)?\b/g,
    };

    Object.entries(patterns).forEach(([type, pattern]) => {
      const matches = text.match(pattern);
      if (matches) {
        matches.forEach((match) => {
          entities.push({
            text: match,
            type: type,
            confidence: 0.7, // Basic confidence score
          });
        });
      }
    });

    return entities;
  } catch (error) {
    console.error("Entity extraction error:", error);
    return [];
  }
};

/**
 * Detect themes in text based on keywords and context
 * @param {string} text - Text to analyze
 * @returns {array} Array of detected themes
 */
const detectThemes = async (text) => {
  try {
    const themes = [];
    const lowerText = text.toLowerCase();

    // Theme patterns
    const themePatterns = {
      family: [
        "family",
        "mother",
        "father",
        "son",
        "daughter",
        "husband",
        "wife",
        "children",
        "parents",
        "siblings",
        "grandmother",
        "grandfather",
      ],
      friendship: [
        "friend",
        "friendship",
        "companion",
        "buddy",
        "mate",
        "colleague",
      ],
      food: [
        "food",
        "cooking",
        "recipe",
        "meal",
        "dinner",
        "lunch",
        "breakfast",
        "kitchen",
        "restaurant",
      ],
      travel: [
        "travel",
        "trip",
        "journey",
        "vacation",
        "visit",
        "flight",
        "hotel",
        "destination",
      ],
      nature: [
        "nature",
        "garden",
        "flowers",
        "trees",
        "birds",
        "sunset",
        "sunrise",
        "mountains",
        "river",
      ],
      celebration: [
        "birthday",
        "anniversary",
        "wedding",
        "festival",
        "party",
        "celebration",
        "holiday",
      ],
      health: [
        "health",
        "doctor",
        "medicine",
        "exercise",
        "yoga",
        "hospital",
        "treatment",
      ],
      technology: [
        "computer",
        "phone",
        "internet",
        "email",
        "video call",
        "whatsapp",
        "technology",
      ],
      spirituality: [
        "prayer",
        "temple",
        "church",
        "mosque",
        "god",
        "meditation",
        "spiritual",
        "faith",
      ],
      achievement: [
        "achievement",
        "success",
        "accomplishment",
        "proud",
        "award",
        "recognition",
        "goal",
      ],
    };

    Object.entries(themePatterns).forEach(([theme, keywords]) => {
      const matchCount = keywords.filter((keyword) =>
        lowerText.includes(keyword),
      ).length;
      if (matchCount > 0) {
        themes.push({
          theme,
          confidence: Math.min(matchCount / keywords.length, 1),
          keywords: keywords.filter((keyword) => lowerText.includes(keyword)),
        });
      }
    });

    // Sort by confidence and return top themes
    return themes
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3)
      .map((t) => t.theme);
  } catch (error) {
    console.error("Theme detection error:", error);
    return [];
  }
};

/**
 * Generate memory insights based on content analysis
 * @param {string} text - Memory content
 * @returns {object} Analysis insights
 */
const generateInsights = async (text) => {
  try {
    const [sentimentResult, keywords, entities, themes] = await Promise.all([
      analyzeSentiment(text),
      extractKeywords(text),
      extractEntities(text),
      detectThemes(text),
    ]);

    // Generate insights
    const insights = {
      sentiment: sentimentResult,
      keywords,
      entities,
      themes,
      wordCount: text.split(/\s+/).length,
      readingTime: Math.ceil(text.split(/\s+/).length / 200), // Average reading speed
      emotionalTone: getEmotionalTone(sentimentResult.compound),
      suggestions: generateSuggestions(sentimentResult, themes, keywords),
    };

    return insights;
  } catch (error) {
    console.error("Insight generation error:", error);
    return {
      sentiment: { compound: 0, positive: 0, negative: 0, neutral: 1 },
      keywords: [],
      entities: [],
      themes: [],
      wordCount: 0,
      readingTime: 0,
      emotionalTone: "neutral",
      suggestions: [],
    };
  }
};

/**
 * Get emotional tone based on sentiment score
 * @param {number} score - Sentiment score (-1 to 1)
 * @returns {string} Emotional tone
 */
const getEmotionalTone = (score) => {
  if (score >= 0.5) return "very positive";
  if (score >= 0.1) return "positive";
  if (score >= -0.1) return "neutral";
  if (score >= -0.5) return "negative";
  return "very negative";
};

/**
 * Generate suggestions based on analysis
 * @param {object} sentiment - Sentiment analysis result
 * @param {array} themes - Detected themes
 * @param {array} keywords - Extracted keywords
 * @returns {array} Array of suggestions
 */
const generateSuggestions = (sentiment, themes, keywords) => {
  const suggestions = [];

  // Sentiment-based suggestions
  if (sentiment.compound > 0.3) {
    suggestions.push(
      "This memory shows positive emotions. Consider adding it to your favorites!",
    );
  } else if (sentiment.compound < -0.3) {
    suggestions.push(
      "This memory contains difficult emotions. You might want to reflect on how you've grown since then.",
    );
  }

  // Theme-based suggestions
  if (themes.includes("family")) {
    suggestions.push(
      "Family memories are precious. Consider sharing this with your loved ones.",
    );
  }
  if (themes.includes("achievement")) {
    suggestions.push(
      "Celebrate your accomplishments! This memory shows your strength and progress.",
    );
  }
  if (themes.includes("friendship")) {
    suggestions.push(
      "Friendships enrich our lives. This might be a good memory to revisit when you miss this person.",
    );
  }

  // Keyword-based suggestions
  if (keywords.includes("grandmother") || keywords.includes("grandfather")) {
    suggestions.push(
      "Memories of grandparents are treasures. Consider recording more stories about them.",
    );
  }

  return suggestions.slice(0, 3); // Limit to top 3 suggestions
};

module.exports = {
  analyzeSentiment,
  extractKeywords,
  extractEntities,
  detectThemes,
  generateInsights,
  getEmotionalTone,
};
