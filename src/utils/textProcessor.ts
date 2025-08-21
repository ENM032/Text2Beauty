// TextFlow - Core Text Processing Engine
// Implements paragraph detection, sentence formatting, and text beautification

export interface TextProcessingOptions {
  paragraphSpacing: 'single' | 'double';
  capitalizeSentences: boolean;
  cleanPunctuation: boolean;
  minSentenceLength: number;
}

export interface ProcessingResult {
  formattedText: string;
  processingTime: number;
  paragraphCount: number;
  characterCount: number;
  sentenceCount: number;
}

export const DEFAULT_OPTIONS: TextProcessingOptions = {
  paragraphSpacing: 'double',
  capitalizeSentences: true,
  cleanPunctuation: true,
  minSentenceLength: 10,
};

// Cache for expensive regex operations
const regexCache = new Map<string, RegExp>();
const abbreviationCache = new Map<string, string>();

// Memoization cache for processed results
const processCache = new Map<string, ProcessingResult>();
const MAX_CACHE_SIZE = 50;

// Pre-compiled regex patterns for better performance
const PATTERNS = {
  NORMALIZE_BREAKS: /\r\n/g,
  CARRIAGE_RETURN: /\r/g,
  EXCESSIVE_WHITESPACE: /[ \t]+/g,
  EXCESSIVE_BREAKS: /\n{3,}/g,
  MULTIPLE_DOTS: /[.]{2,}/g,
  MULTIPLE_EXCLAMATION: /[!]{2,}/g,
  MULTIPLE_QUESTION: /[?]{2,}/g,
  SPACE_BEFORE_PUNCT: /\s+([.!?])/g,
  PUNCT_NO_SPACE: /([.!?])([A-Za-z])/g,
  SPACE_BEFORE_COMMA: /\s+,/g,
  COMMA_NO_SPACE: /,([A-Za-z])/g,
  MULTIPLE_SPACES: /\s{2,}/g,
  SENTENCE_END: /[.!?]$/,
  SCRIPT_TAG: /<script[^>]*>.*?<\/script>/gi,
  CAPITALIZE_AFTER_PUNCT: /([.!?]\s+)([a-z])/g
} as const;

/**
 * Main text processing function that transforms unformatted text into structured paragraphs
 * Includes memoization for improved performance on repeated inputs
 */
export function formatText(input: string, options: TextProcessingOptions = DEFAULT_OPTIONS): ProcessingResult {
  // Create cache key from input and options
  const cacheKey = `${input.slice(0, 100)}:${JSON.stringify(options)}`;
  
  // Check cache first
  if (processCache.has(cacheKey)) {
    const cached = processCache.get(cacheKey)!;
    return { ...cached }; // Return copy to prevent mutation
  }
  
  const startTime = performance.now();
  
  if (!input || input.trim().length === 0) {
    return {
      formattedText: '',
      processingTime: 0,
      paragraphCount: 0,
      characterCount: 0,
      sentenceCount: 0,
    };
  }

  // Step 1: Sanitize input
  const text = sanitizeInput(input);
  
  // Step 2: Detect and split sentences
  const sentences = detectSentences(text, options.minSentenceLength);
  
  // Step 3: Group sentences into paragraphs
  const paragraphs = groupIntoParagraphs(sentences);
  
  // Step 4: Apply formatting options (optimized with batch processing)
  const formattedParagraphs = formatParagraphsBatch(paragraphs, options);
  
  // Step 5: Join paragraphs with appropriate spacing
  const spacing = options.paragraphSpacing === 'double' ? '\n\n' : '\n';
  const formattedText = formattedParagraphs.join(spacing);
  
  const endTime = performance.now();
  
  const result: ProcessingResult = {
    formattedText,
    processingTime: Math.round(endTime - startTime),
    paragraphCount: formattedParagraphs.length,
    characterCount: formattedText.length,
    sentenceCount: sentences.length,
  };
  
  // Cache result (with size limit)
  if (processCache.size >= MAX_CACHE_SIZE) {
    const firstKey = processCache.keys().next().value;
    processCache.delete(firstKey);
  }
  processCache.set(cacheKey, { ...result });
  
  return result;
}

/**
 * Sanitizes input text by removing excessive whitespace and normalizing line breaks
 * Optimized with pre-compiled regex patterns
 */
function sanitizeInput(text: string): string {
  return text
    // Normalize line breaks
    .replace(PATTERNS.NORMALIZE_BREAKS, '\n')
    .replace(PATTERNS.CARRIAGE_RETURN, '\n')
    // Remove excessive whitespace but preserve intentional spacing
    .replace(PATTERNS.EXCESSIVE_WHITESPACE, ' ')
    // Remove excessive line breaks (more than 2 consecutive)
    .replace(PATTERNS.EXCESSIVE_BREAKS, '\n\n')
    // Trim leading and trailing whitespace
    .trim();
}

/**
 * Detects sentence boundaries using sophisticated regex patterns
 */
function detectSentences(text: string, minLength: number): string[] {
  // Common abbreviations that shouldn't trigger sentence breaks
  const abbreviations = [
    'Mr', 'Mrs', 'Ms', 'Dr', 'Prof', 'Sr', 'Jr',
    'vs', 'etc', 'i.e', 'e.g', 'cf', 'al',
    'Inc', 'Ltd', 'Corp', 'Co',
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  // Create regex pattern for abbreviations
  const abbrevPattern = abbreviations.map(abbr => 
    abbr.replace(/\./g, '\\.')
  ).join('|');
  
  // Split on sentence-ending punctuation, but not after abbreviations
  const sentencePattern = new RegExp(
    `(?<!\\b(?:${abbrevPattern}))[\.!\?]+(?=\\s+[A-Z]|\\s*$)`,
    'g'
  );
  
  // Split text into potential sentences
  const potentialSentences = text.split(sentencePattern)
    .map(s => s.trim())
    .filter(s => s.length >= minLength);
  
  // Clean up and validate sentences
  return potentialSentences.map(sentence => {
    // Ensure sentence ends with proper punctuation
    if (!/[\.!\?]$/.test(sentence)) {
      sentence += '.';
    }
    return sentence;
  }).filter(s => s.length > 0);
}

/**
 * Groups sentences into logical paragraphs based on content analysis
 */
function groupIntoParagraphs(sentences: string[]): string[][] {
  if (sentences.length === 0) return [];
  if (sentences.length === 1) return [sentences];
  
  const paragraphs: string[][] = [];
  let currentParagraph: string[] = [sentences[0]];
  
  for (let i = 1; i < sentences.length; i++) {
    const currentSentence = sentences[i];
    const previousSentence = sentences[i - 1];
    
    // Determine if this sentence should start a new paragraph
    if (shouldStartNewParagraph(currentSentence, previousSentence, currentParagraph)) {
      paragraphs.push([...currentParagraph]);
      currentParagraph = [currentSentence];
    } else {
      currentParagraph.push(currentSentence);
    }
  }
  
  // Add the last paragraph
  if (currentParagraph.length > 0) {
    paragraphs.push(currentParagraph);
  }
  
  return paragraphs;
}

/**
 * Determines if a sentence should start a new paragraph
 */
function shouldStartNewParagraph(
  currentSentence: string,
  previousSentence: string,
  currentParagraph: string[]
): boolean {
  // Start new paragraph if current paragraph is getting too long
  if (currentParagraph.length >= 4) {
    return true;
  }
  
  // Topic change indicators
  const topicChangeWords = [
    'however', 'meanwhile', 'furthermore', 'moreover', 'additionally',
    'on the other hand', 'in contrast', 'nevertheless', 'nonetheless',
    'consequently', 'therefore', 'thus', 'hence', 'accordingly',
    'first', 'second', 'third', 'finally', 'lastly', 'in conclusion'
  ];
  
  const currentLower = currentSentence.toLowerCase();
  
  // Check for topic change indicators at the beginning of sentence
  for (const indicator of topicChangeWords) {
    if (currentLower.startsWith(indicator)) {
      return true;
    }
  }
  
  // Check for time/sequence indicators
  const timeIndicators = [
    'then', 'next', 'after', 'before', 'during', 'while',
    'later', 'earlier', 'subsequently', 'previously'
  ];
  
  for (const indicator of timeIndicators) {
    if (currentLower.startsWith(indicator)) {
      return currentParagraph.length >= 2;
    }
  }
  
  return false;
}

/**
 * Formats multiple paragraphs in batch for better performance
 */
function formatParagraphsBatch(paragraphs: string[][], options: TextProcessingOptions): string[] {
  return paragraphs.map(paragraph => formatParagraph(paragraph, options));
}

/**
 * Formats a paragraph by applying capitalization and punctuation rules
 */
function formatParagraph(sentences: string[], options: TextProcessingOptions): string {
  const formattedSentences = sentences.map(sentence => {
    let formatted = sentence;
    
    if (options.capitalizeSentences) {
      formatted = capitalizeSentence(formatted);
    }
    
    if (options.cleanPunctuation) {
      formatted = cleanPunctuation(formatted);
    }
    
    return formatted;
  });
  
  return formattedSentences.join(' ');
}

/**
 * Ensures proper sentence capitalization
 * Optimized with pre-compiled regex patterns
 */
function capitalizeSentence(sentence: string): string {
  if (!sentence) return sentence;
  
  // Capitalize first letter
  let result = sentence.charAt(0).toUpperCase() + sentence.slice(1);
  
  // Capitalize after sentence-ending punctuation followed by space
  result = result.replace(PATTERNS.CAPITALIZE_AFTER_PUNCT, (match, punct, letter) => {
    return punct + letter.toUpperCase();
  });
  
  return result;
}

/**
 * Cleans up punctuation inconsistencies
 * Optimized with pre-compiled regex patterns
 */
function cleanPunctuation(sentence: string): string {
  return sentence
    // Remove multiple consecutive punctuation marks
    .replace(PATTERNS.MULTIPLE_DOTS, '...')
    .replace(PATTERNS.MULTIPLE_EXCLAMATION, '!')
    .replace(PATTERNS.MULTIPLE_QUESTION, '?')
    // Fix spacing around punctuation
    .replace(PATTERNS.SPACE_BEFORE_PUNCT, '$1')
    .replace(PATTERNS.PUNCT_NO_SPACE, '$1 $2')
    // Remove spaces before commas and add after if missing
    .replace(PATTERNS.SPACE_BEFORE_COMMA, ',')
    .replace(PATTERNS.COMMA_NO_SPACE, ', $1')
    // Clean up multiple spaces
    .replace(PATTERNS.MULTIPLE_SPACES, ' ')
    .trim();
}

/**
 * Validates text input for security and performance
 */
export function validateInput(text: string): { isValid: boolean; error?: string } {
  if (!text) {
    return { isValid: true };
  }
  
  // Check length limits (10,000 characters as per requirements)
  if (text.length > 10000) {
    return {
      isValid: false,
      error: 'Text exceeds maximum length of 10,000 characters'
    };
  }
  
  // Basic XSS prevention - check for script tags
  if (/<script[^>]*>.*?<\/script>/gi.test(text)) {
    return {
      isValid: false,
      error: 'Invalid content detected'
    };
  }
  
  return { isValid: true };
}

/**
 * Estimates processing time for given text length
 */
export function estimateProcessingTime(textLength: number): number {
  // Rough estimate: 1ms per 100 characters
  return Math.max(1, Math.ceil(textLength / 100));
}