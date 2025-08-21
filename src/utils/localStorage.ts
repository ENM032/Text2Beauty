// TextFlow - Local Storage Utilities
// Handles persistent storage of user preferences and recent texts
// Optimized with caching and batch operations

import { TextProcessingOptions, DEFAULT_OPTIONS } from './textProcessor';

export interface UserPreferences {
  defaultOptions: TextProcessingOptions;
  recentTexts: string[];
  theme: 'light' | 'dark';
  lastUsed: number;
}

// Storage keys
const STORAGE_KEYS = {
  PREFERENCES: 'textflow_preferences',
  RECENT_TEXTS: 'textflow_recent_texts',
  DEFAULT_OPTIONS: 'textflow_default_options',
} as const;

// Configuration
const MAX_RECENT_TEXTS = 10;
const MAX_TEXT_LENGTH_FOR_STORAGE = 1000;

// In-memory cache for frequently accessed data
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const MAX_CACHE_SIZE = 20;

// Batch operations queue
let batchQueue: Array<{ key: string; value: any }> = [];
let batchTimeoutId: NodeJS.Timeout | null = null;
const BATCH_DELAY = 500; // 500ms

/**
 * Safely saves data to localStorage with error handling and caching
 */
function saveToStorage(key: string, data: any): boolean {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
    
    // Update cache
    updateCache(key, data);
    
    return true;
  } catch (error) {
    console.warn(`Failed to save to localStorage (${key}):`, error);
    return false;
  }
}

/**
 * Updates the in-memory cache with size management
 */
function updateCache(key: string, data: any): void {
  // Manage cache size
  if (cache.size >= MAX_CACHE_SIZE) {
    const oldestKey = cache.keys().next().value;
    cache.delete(oldestKey);
  }
  
  cache.set(key, {
    data: data,
    timestamp: Date.now()
  });
}

/**
 * Gets data from cache if valid, otherwise from localStorage
 */
function getCachedData(key: string): any | null {
  const cached = cache.get(key);
  
  if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }
  
  // Remove expired cache entry
  if (cached) {
    cache.delete(key);
  }
  
  return null;
}

/**
 * Safely loads data from localStorage with error handling and caching
 */
function loadFromStorage<T>(key: string, defaultValue: T): T {
  // Check cache first
  const cachedData = getCachedData(key);
  if (cachedData !== null) {
    return cachedData;
  }
  
  try {
    const stored = localStorage.getItem(key);
    if (stored === null) {
      return defaultValue;
    }
    
    const parsed = JSON.parse(stored) as T;
    
    // Update cache
    updateCache(key, parsed);
    
    return parsed;
  } catch (error) {
    console.warn(`Failed to load from localStorage (${key}):`, error);
    return defaultValue;
  }
}

/**
 * Saves user preferences to localStorage
 */
export function savePreferences(prefs: UserPreferences): void {
  try {
    const dataToSave = {
      ...prefs,
      lastUsed: Date.now(),
    };
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(dataToSave));
  } catch (error) {
    console.warn('Failed to save preferences to localStorage:', error);
  }
}

/**
 * Loads user preferences from localStorage
 */
export function loadPreferences(): UserPreferences | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    if (!stored) return null;
    
    const parsed = JSON.parse(stored) as UserPreferences;
    
    // Validate the loaded preferences
    if (!isValidPreferences(parsed)) {
      console.warn('Invalid preferences found in localStorage, using defaults');
      return null;
    }
    
    return parsed;
  } catch (error) {
    console.warn('Failed to load preferences from localStorage:', error);
    return null;
  }
}

/**
 * Gets user preferences with fallback to defaults
 */
export function getPreferences(): UserPreferences {
  const stored = loadPreferences();
  
  if (stored) {
    return stored;
  }
  
  // Return default preferences
  return {
    defaultOptions: DEFAULT_OPTIONS,
    recentTexts: [],
    theme: 'light',
    lastUsed: Date.now(),
  };
}

/**
 * Updates specific preference options
 */
export function updatePreferences(updates: Partial<UserPreferences>): void {
  const current = getPreferences();
  const updated = {
    ...current,
    ...updates,
    lastUsed: Date.now(),
  };
  
  savePreferences(updated);
}

/**
 * Adds a text to recent texts list with batching
 */
export function addToRecentTexts(text: string): void {
  if (!text || text.length > MAX_TEXT_LENGTH_FOR_STORAGE) {
    return;
  }
  
  // Add to batch queue instead of immediate save
  batchQueue.push({ key: 'recent_text', value: text });
  
  // Clear existing timeout
  if (batchTimeoutId) {
    clearTimeout(batchTimeoutId);
  }
  
  // Process batch after delay
  batchTimeoutId = setTimeout(() => {
    processBatchQueue();
  }, BATCH_DELAY);
}

/**
 * Processes the batch queue for recent texts
 */
function processBatchQueue(): void {
  if (batchQueue.length === 0) return;
  
  const recentTexts = getRecentTexts();
  let updated = [...recentTexts];
  
  // Process all queued texts
  batchQueue.forEach(({ value: text }) => {
    // Remove if already exists
    updated = updated.filter(t => t !== text);
    // Add to beginning
    updated.unshift(text);
  });
  
  // Limit to max size
  updated = updated.slice(0, MAX_RECENT_TEXTS);
  
  saveToStorage(STORAGE_KEYS.RECENT_TEXTS, updated);
  
  // Clear queue
  batchQueue = [];
  batchTimeoutId = null;
}

/**
 * Gets recent texts list
 */
export function getRecentTexts(): string[] {
  const prefs = getPreferences();
  return prefs.recentTexts || [];
}

/**
 * Clears all recent texts
 */
export function clearRecentTexts(): void {
  updatePreferences({ recentTexts: [] });
}

/**
 * Saves processing options as default
 */
export function saveDefaultOptions(options: TextProcessingOptions): void {
  updatePreferences({ defaultOptions: options });
}

/**
 * Gets default processing options
 */
export function getDefaultOptions(): TextProcessingOptions {
  const prefs = getPreferences();
  return prefs.defaultOptions || DEFAULT_OPTIONS;
}

/**
 * Validates preferences object structure
 */
function isValidPreferences(prefs: any): prefs is UserPreferences {
  if (!prefs || typeof prefs !== 'object') return false;
  
  // Check required properties
  if (!prefs.defaultOptions || typeof prefs.defaultOptions !== 'object') return false;
  if (!Array.isArray(prefs.recentTexts)) return false;
  if (!['light', 'dark'].includes(prefs.theme)) return false;
  
  // Validate defaultOptions structure
  const opts = prefs.defaultOptions;
  if (!['single', 'double'].includes(opts.paragraphSpacing)) return false;
  if (typeof opts.capitalizeSentences !== 'boolean') return false;
  if (typeof opts.cleanPunctuation !== 'boolean') return false;
  if (typeof opts.minSentenceLength !== 'number' || opts.minSentenceLength < 1) return false;
  
  return true;
}

/**
 * Clears all TextFlow data from localStorage
 */
export function clearAllData(): void {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.warn('Failed to clear localStorage data:', error);
  }
}

/**
 * Gets storage usage information
 */
export function getStorageInfo(): { used: number; available: boolean } {
  try {
    const testKey = 'textflow_storage_test';
    const testValue = 'test';
    
    localStorage.setItem(testKey, testValue);
    localStorage.removeItem(testKey);
    
    // Calculate approximate usage
    let used = 0;
    Object.values(STORAGE_KEYS).forEach(key => {
      const item = localStorage.getItem(key);
      if (item) {
        used += item.length;
      }
    });
    
    return {
      used,
      available: true,
    };
  } catch (error) {
    return {
      used: 0,
      available: false,
    };
  }
}

/**
 * Exports user data for backup
 */
export function exportUserData(): string {
  const prefs = getPreferences();
  return JSON.stringify(prefs, null, 2);
}

/**
 * Imports user data from backup
 */
export function importUserData(jsonData: string): boolean {
  try {
    const data = JSON.parse(jsonData) as UserPreferences;
    
    if (!isValidPreferences(data)) {
      throw new Error('Invalid data format');
    }
    
    savePreferences(data);
    return true;
  } catch (error) {
    console.error('Failed to import user data:', error);
    return false;
  }
}