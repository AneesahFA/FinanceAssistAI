import { Injectable } from '@angular/core';
import { ChatMessage, KnowledgeEntry } from '../models/chat.model';
import {
  AI_KNOWLEDGE_BASE,
  OFF_TOPIC_RESPONSE,
  LOW_CONFIDENCE_RESPONSE,
} from '../data/ai-knowledge.data';

export interface SearchResult {
  entry: KnowledgeEntry;
  confidence: number; // 0–1
}

/** Minimum score ratio required to be considered a match (0–1). */
const CONFIDENCE_THRESHOLD = 0.15;

/** Non-accounting words that should not boost score. */
const STOP_WORDS = new Set([
  'a','an','the','is','it','in','on','at','to','for','of','and','or',
  'are','was','were','be','been','being','have','has','had','do','does',
  'did','will','would','could','should','may','might','can','what','how',
  'why','when','where','who','which','me','my','i','you','your','we',
  'our','they','their','this','that','these','those','with','from','by',
  'as','so','if','not','but','about','please','tell','explain','describe',
  'give','show','like','just','really','very','much','more','less',
]);

/** Off-topic signals — high confidence that user is asking something unrelated. */
const OFF_TOPIC_KEYWORDS = [
  'weather', 'recipe', 'food', 'sport', 'movie', 'game', 'music', 'song',
  'celebrity', 'politics', 'news', 'health', 'medicine', 'travel', 'vacation',
  'relationship', 'joke', 'code', 'programming', 'python', 'javascript',
  'html', 'css', 'machine learning', 'ai model', 'openai', 'chatgpt',
];

@Injectable({ providedIn: 'root' })
export class AiAssistantService {

  /** Primary entry point — process a user message and build a response. */
  processMessage(userText: string): Omit<ChatMessage, 'id' | 'role' | 'timestamp'> {
    const cleaned = userText.trim().toLowerCase();

    // Off-topic check
    if (this.isOffTopic(cleaned)) {
      return {
        content: OFF_TOPIC_RESPONSE,
        confidence: 0,
        suggestions: [
          'Explain journal entries.',
          'What is the General Ledger?',
          'How do debits and credits work?',
        ],
        relatedLessons: [],
        relatedTerms: [],
        showPracticeButton: false,
        showQuizButton: false,
      };
    }

    const result = this.search(cleaned);

    if (!result || result.confidence < CONFIDENCE_THRESHOLD) {
      return {
        content: LOW_CONFIDENCE_RESPONSE,
        confidence: result?.confidence ?? 0,
        suggestions: [
          'What is a General Ledger?',
          'Explain debits and credits.',
          'How does depreciation work?',
        ],
        relatedLessons: [],
        relatedTerms: [],
        showPracticeButton: false,
        showQuizButton: false,
        isError: true,
      };
    }

    const { entry } = result;
    return {
      content: entry.fullAnswer,
      confidence: result.confidence,
      suggestions: entry.suggestions,
      relatedLessons: entry.relatedLessons,
      relatedTerms: entry.relatedTerms,
      showPracticeButton: entry.showPracticeButton,
      showQuizButton: entry.showQuizButton,
    };
  }

  /** Search the knowledge base and return the best match with a confidence score. */
  search(query: string): SearchResult | null {
    const tokens = this.tokenize(query);
    if (tokens.length === 0) return null;

    let best: SearchResult | null = null;

    for (const entry of AI_KNOWLEDGE_BASE) {
      const score = this.scoreEntry(tokens, entry);
      if (score > 0 && (!best || score > best.confidence)) {
        best = { entry, confidence: score };
      }
    }

    return best;
  }

  /** Score a knowledge entry against the tokenized query. */
  private scoreEntry(tokens: string[], entry: KnowledgeEntry): number {
    const keywords = entry.keywords.map((k) => k.toLowerCase());
    const topicTokens = this.tokenize(entry.topic.toLowerCase());

    // Build a normalized raw query string (with stems) for phrase matching
    const raw = tokens.join(' ');
    const rawStemmed = tokens.map(t => this.stem(t)).join(' ');

    let matchedWeight = 0;
    let totalWeight = 0;

    for (const token of tokens) {
      const stemmed = this.stem(token);
      const weight = token.length > 3 ? 2 : 1;
      totalWeight += weight;

      // Exact / stem keyword match
      if (keywords.some((kw) => {
        const kwStem = this.stem(kw);
        return kw === token || kwStem === stemmed
          || kw.includes(token) || kw.includes(stemmed)
          || token.includes(kw) || stemmed.includes(kwStem);
      })) {
        matchedWeight += weight * 2;
        continue;
      }
      // Topic match (stem-aware)
      if (topicTokens.some(t => t === token || this.stem(t) === stemmed)) {
        matchedWeight += weight * 1.5;
        continue;
      }
      // Partial keyword match
      if (keywords.some((kw) => this.partialMatch(kw, token) || this.partialMatch(kw, stemmed))) {
        matchedWeight += weight;
        continue;
      }
      // Fuzzy match — catches typos like "accural" → "accrual"
      if (this.fuzzyKeywordMatch(keywords, token) || this.fuzzyKeywordMatch(keywords, stemmed)) {
        matchedWeight += weight * 0.8;
      }
    }

    // Multi-word phrase bonus — check both raw and stemmed query
    for (const kw of keywords) {
      if (kw.length > 4 && (raw.includes(kw) || rawStemmed.includes(this.stem(kw)))) {
        matchedWeight += 4;
      }
    }

    // Comparison-query bonus: if user uses "difference", "vs", "compare", "versus"
    // boost entries whose topic explicitly covers comparisons
    const isComparisonQuery = ['difference', 'vs', 'versus', 'compare', 'between'].some(w => raw.includes(w));
    if (isComparisonQuery && entry.id.includes('vs')) {
      matchedWeight += 5;
    }

    if (totalWeight === 0) return 0;
    return Math.min(matchedWeight / (totalWeight * 2), 1);
  }

  /** Simple English stemmer — removes common suffixes for better fuzzy matching. */
  private stem(word: string): string {
    if (word.length < 5) return word;
    if (word.endsWith('ables')) return word.slice(0, -5);
    if (word.endsWith('able')) return word.slice(0, -4);
    if (word.endsWith('ives')) return word.slice(0, -4);
    if (word.endsWith('ies')) return word.slice(0, -3) + 'y';
    if (word.endsWith('ves')) return word.slice(0, -3);
    if (word.endsWith('ing')) return word.slice(0, -3);
    if (word.endsWith('tion')) return word.slice(0, -3);
    if (word.endsWith('ed')) return word.slice(0, -2);
    if (word.endsWith('es')) return word.slice(0, -2);
    if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
    return word;
  }

  private partialMatch(keyword: string, token: string): boolean {
    if (token.length < 4) return false;
    return keyword.includes(token) || token.includes(keyword);
  }

  /**
   * Fuzzy match: returns true when a single keyword word is within
   * edit-distance 2 of the token (handles common typos like "accural" → "accrual").
   * Only applied to tokens ≥ 5 chars to avoid false positives on short words.
   */
  private fuzzyKeywordMatch(keywords: string[], token: string): boolean {
    if (token.length < 5) return false;
    const maxEdits = token.length <= 7 ? 1 : 2;
    for (const kw of keywords) {
      // Check each individual word inside multi-word keywords
      for (const kwWord of kw.split(' ')) {
        if (kwWord.length >= 5 && this.levenshtein(token, kwWord) <= maxEdits) {
          return true;
        }
      }
    }
    return false;
  }

  /** Standard Levenshtein edit distance. */
  private levenshtein(a: string, b: string): number {
    const m = a.length;
    const n = b.length;
    // Skip computation for very different lengths
    if (Math.abs(m - n) > 3) return Math.abs(m - n);
    const prev = Array.from({ length: n + 1 }, (_, j) => j);
    const curr = new Array(n + 1).fill(0);
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      for (let j = 1; j <= n; j++) {
        curr[j] = a[i - 1] === b[j - 1]
          ? prev[j - 1]
          : 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
      }
      prev.splice(0, prev.length, ...curr);
    }
    return prev[n];
  }

  private tokenize(text: string): string[] {
    return text
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  }

  private isOffTopic(query: string): boolean {
    return OFF_TOPIC_KEYWORDS.some((kw) => query.includes(kw));
  }

  /** Generate a unique message ID. */
  generateId(): string {
    return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }
}
