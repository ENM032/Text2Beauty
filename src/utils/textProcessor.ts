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

/**
 * Main text processing function that transforms unformatted text into structured paragraphs
 */
export function formatText(input: string, options: TextProcessingOptions = DEFAULT_OPTIONS): ProcessingResult {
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
  let text = sanitizeInput(input);
  
  // Step 2: Detect and split sentences
  const sentences = detectSentences(text, options.minSentenceLength);
  
  // Step 3: Group sentences into paragraphs
  const paragraphs = groupIntoParagraphs(sentences);
  
  // Step 4: Apply formatting options
  const formattedParagraphs = paragraphs.map(paragraph => 
    formatParagraph(paragraph, options)
  );
  
  // Step 5: Join paragraphs with appropriate spacing
  const spacing = options.paragraphSpacing === 'double' ? '\n\n' : '\n';
  const formattedText = formattedParagraphs.join(spacing);
  
  const endTime = performance.now();
  
  return {
    formattedText,
    processingTime: Math.round(endTime - startTime),
    paragraphCount: formattedParagraphs.length,
    characterCount: formattedText.length,
    sentenceCount: sentences.length,
  };
}

/**
 * Sanitizes input text by removing excessive whitespace and normalizing line breaks
 */
function sanitizeInput(text: string): string {
  return text
    // Normalize line breaks
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Remove excessive whitespace but preserve intentional spacing
    .replace(/[ \t]+/g, ' ')
    // Remove excessive line breaks (more than 2 consecutive)
    .replace(/\n{3,}/g, '\n\n')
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
 */
function capitalizeSentence(sentence: string): string {
  if (!sentence) return sentence;
  
  // Capitalize first letter
  let result = sentence.charAt(0).toUpperCase() + sentence.slice(1);
  
  // Capitalize after sentence-ending punctuation followed by space
  result = result.replace(/([.!?]\s+)([a-z])/g, (match, punct, letter) => {
    return punct + letter.toUpperCase();
  });
  
  return result;
}

/**
 * Cleans up punctuation inconsistencies
 */
function cleanPunctuation(sentence: string): string {
  return sentence
    // Remove multiple consecutive punctuation marks
    .replace(/[.]{2,}/g, '...')
    .replace(/[!]{2,}/g, '!')
    .replace(/[?]{2,}/g, '?')
    // Fix spacing around punctuation
    .replace(/\s+([.!?])/g, '$1')
    .replace(/([.!?])([A-Za-z])/g, '$1 $2')
    // Remove spaces before commas and add after if missing
    .replace(/\s+,/g, ',')
    .replace(/,([A-Za-z])/g, ', $1')
    // Clean up multiple spaces
    .replace(/\s{2,}/g, ' ')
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