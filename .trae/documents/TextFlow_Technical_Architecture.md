# TextFlow - Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Text Processing Engine]
  B --> D[Local Storage API]
  B --> E[Clipboard API]
  
  subgraph "Frontend Layer"
    B
    C
  end
  
  subgraph "Browser APIs"
    D
    E
  end
```

## 2. Technology Description

* Frontend: React\@18 + TypeScript + Tailwind CSS\@3 + Vite

* Text Processing: Custom JavaScript algorithms with regex patterns

* Storage: Browser LocalStorage for user preferences

* Deployment: Static hosting (Vercel/Netlify)

## 3. Route Definitions

| Route      | Purpose                                                   |
| ---------- | --------------------------------------------------------- |
| /          | Main editor page with text input, processing, and preview |
| /about     | About page with usage instructions and feature overview   |
| /share/:id | Shared formatted text view (future enhancement)           |

## 4. API Definitions

### 4.1 Core Text Processing Functions

**Text Formatting Engine**

```typescript
interface TextProcessingOptions {
  paragraphSpacing: 'single' | 'double';
  capitalizeSentences: boolean;
  cleanPunctuation: boolean;
  minSentenceLength: number;
}

interface ProcessingResult {
  formattedText: string;
  processingTime: number;
  paragraphCount: number;
  characterCount: number;
}

// Main processing function
function formatText(input: string, options: TextProcessingOptions): ProcessingResult
```

**Local Storage Interface**

```typescript
interface UserPreferences {
  defaultOptions: TextProcessingOptions;
  recentTexts: string[];
  theme: 'light' | 'dark';
}

// Storage functions
function savePreferences(prefs: UserPreferences): void
function loadPreferences(): UserPreferences | null
```

## 5. Data Model

### 5.1 Data Model Definition

```mermaid
erDiagram
  TEXT_SESSION {
    string id PK
    string originalText
    string formattedText
    object processingOptions
    timestamp createdAt
    number characterCount
  }
  
  USER_PREFERENCES {
    string userId PK
    object defaultOptions
    array recentTexts
    string theme
    timestamp updatedAt
  }
```

### 5.2 Text Processing Algorithm

**Core Processing Steps:**

1. **Input Sanitization**

   * Remove excessive whitespace

   * Normalize line breaks

   * Handle special characters safely

2. **Sentence Detection**

   * Use regex patterns to identify sentence boundaries

   * Handle abbreviations and edge cases

   * Minimum sentence length validation

3. **Paragraph Formation**

   * Group related sentences based on context clues

   * Apply semantic analysis for topic changes

   * Maintain logical flow and readability

4. **Formatting Application**

   * Apply capitalization rules

   * Clean up punctuation inconsistencies

   * Add appropriate spacing

**Security Considerations:**

* Input validation to prevent XSS attacks

* Text length limits to prevent DoS

* No server-side processing eliminates data exposure

* Client-side only operation ensures privacy

* Content Security Policy headers

* Sanitization of all user inputs before processing

**Performance Optimizations:**

* Debounced processing for real-time preview

* Web Workers for large text processing

* Efficient regex patterns with minimal backtracking

* Lazy loading of non-critical components

* Memoization of processing results

* Progressive text rendering for large outputs

**Browser Compatibility:**

* Modern browsers with ES2020+ support

* Clipboard API with fallback for older browsers

* Local Storage with graceful degradation

* Responsive design for mobile and desktop

