/**
 * Response Matching Logic for Cybersecurity Chatbot
 * Handles keyword-based search with fallback responses
 */

class ResponseMatcher {
    constructor(knowledgeBase = []) {
        this.knowledgeBase = knowledgeBase;
        this.fallbackResponse = "I'm not sure about that. Try asking about cybersecurity topics like firewalls, malware, encryption, or phishing.";
        this.queryHistory = [];
    }

    /**
     * Main function to find matching responses
     * @param {string} userInput - The user's input message
     * @returns {string} - Matched response or fallback
     */
    findMatch(userInput) {
        if (!userInput || typeof userInput !== 'string') {
            return this.fallbackResponse;
        }

        // Clean and normalize user input
        const cleanInput = this.cleanInput(userInput);
        
        // Store query in history
        this.queryHistory.push({
            query: userInput,
            cleanQuery: cleanInput,
            timestamp: new Date()
        });
        
        // Try to find exact matches first
        let bestMatch = this.findExactMatch(cleanInput);
        
        // If no exact match, try keyword-based search
        if (!bestMatch) {
            bestMatch = this.findKeywordMatch(cleanInput);
        }
        
        // If still no match, try partial matching
        if (!bestMatch) {
            bestMatch = this.findPartialMatch(cleanInput);
        }
        
        return bestMatch ? bestMatch.response : this.fallbackResponse;
    }

    /**
     * Clean and normalize user input
     * @param {string} input - Raw user input
     * @returns {string} - Cleaned input
     */
    cleanInput(input) {
        return input
            .toLowerCase()
            .trim()
            .replace(/[^\w\s]/g, ' ') // Remove punctuation
            .replace(/\s+/g, ' '); // Normalize spaces
    }

    /**
     * Find exact matches in questions
     * @param {string} input - Cleaned user input
     * @returns {Object|null} - Matching knowledge base entry or null
     */
    findExactMatch(input) {
        return this.knowledgeBase.find(entry => {
            if (!entry.question) return false;
            const cleanQuestion = this.cleanInput(entry.question);
            return cleanQuestion === input;
        });
    }

    /**
     * Find matches based on keywords
     * @param {string} input - Cleaned user input
     * @returns {Object|null} - Best matching knowledge base entry or null
     */
    findKeywordMatch(input) {
        const inputWords = input.split(' ').filter(word => word.length > 2);
        let bestMatch = null;
        let highestScore = 0;

        for (const entry of this.knowledgeBase) {
            const score = this.calculateKeywordScore(inputWords, entry);
            if (score > highestScore && score > 0) {
                highestScore = score;
                bestMatch = entry;
            }
        }

        return bestMatch;
    }

    /**
     * Calculate keyword matching score
     * @param {Array} inputWords - Array of input words
     * @param {Object} entry - Knowledge base entry
     * @returns {number} - Matching score
     */
    calculateKeywordScore(inputWords, entry) {
        let score = 0;
        const entryText = (entry.question + ' ' + (entry.keywords || '')).toLowerCase();
        
        for (const word of inputWords) {
            if (entryText.includes(word)) {
                score++;
            }
        }
        
        return score / inputWords.length; // Normalize score
    }

    /**
     * Find partial matches (substring matching)
     * @param {string} input - Cleaned user input
     * @returns {Object|null} - Matching knowledge base entry or null
     */
    findPartialMatch(input) {
        // Try to find if user input is contained in any question
        let match = this.knowledgeBase.find(entry => {
            if (!entry.question) return false;
            const cleanQuestion = this.cleanInput(entry.question);
            return cleanQuestion.includes(input) || input.includes(cleanQuestion);
        });

        // If no match, try individual words
        if (!match) {
            const inputWords = input.split(' ').filter(word => word.length > 3);
            
            for (const word of inputWords) {
                match = this.knowledgeBase.find(entry => {
                    if (!entry.question) return false;
                    const cleanQuestion = this.cleanInput(entry.question);
                    return cleanQuestion.includes(word);
                });
                
                if (match) break;
            }
        }

        return match;
    }

    /**
     * Add new entry to knowledge base
     * @param {Object} entry - New knowledge base entry
     */
    addKnowledgeEntry(entry) {
        if (entry && entry.question && entry.response) {
            this.knowledgeBase.push(entry);
        }
    }

    /**
     * Set custom fallback response
     * @param {string} response - New fallback response
     */
    setFallbackResponse(response) {
        if (response && typeof response === 'string') {
            this.fallbackResponse = response;
        }
    }

    /**
     * Get all available topics/keywords for help
     * @returns {Array} - Array of available topics
     */
    getAvailableTopics() {
        const topics = new Set();
        
        this.knowledgeBase.forEach(entry => {
            if (entry.keywords) {
                entry.keywords.split(',').forEach(keyword => {
                    topics.add(keyword.trim().toLowerCase());
                });
            }
            
            // Extract key terms from questions
            if (entry.question) {
                const words = this.cleanInput(entry.question).split(' ');
                words.forEach(word => {
                    if (word.length > 4) {
                        topics.add(word);
                    }
                });
            }
        });
        
        return Array.from(topics).sort();
    }

    /**
     * Search for multiple potential matches (for suggestions)
     * @param {string} userInput - User's input
     * @param {number} limit - Maximum number of suggestions
     * @returns {Array} - Array of potential matches
     */
    findSuggestions(userInput, limit = 3) {
        const cleanInput = this.cleanInput(userInput);
        const inputWords = cleanInput.split(' ').filter(word => word.length > 2);
        const suggestions = [];

        for (const entry of this.knowledgeBase) {
            const score = this.calculateKeywordScore(inputWords, entry);
            if (score > 0.2) { // Threshold for suggestions
                suggestions.push({
                    entry: entry,
                    score: score,
                    question: entry.question
                });
            }
        }

        return suggestions
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(item => item.question);
    }
    
    /**
     * Get query history statistics
     * @returns {Object} - Statistics object
     */
    getStats() {
        const total = this.queryHistory.length;
        const matched = this.queryHistory.filter(q => {
            const response = this.findMatch(q.query);
            return response !== this.fallbackResponse;
        }).length;
        
        return {
            total: total,
            matched: matched,
            fallback: total - matched
        };
    }
    
    /**
     * Export query history as JSON
     * @returns {string} - JSON string of query history
     */
    exportHistory() {
        return JSON.stringify(this.queryHistory, null, 2);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResponseMatcher;
}

// Browser environment - attach to window
if (typeof window !== 'undefined') {
    window.ResponseMatcher = ResponseMatcher;
}