/**
 * Cognitive Curator - RAG API Endpoints
 * Project: Smart Test Automation / RAG System
 */

export const API_CONFIG = {
  BASE_URL: 'https://api.cognitive-curator.io/v1', // Replace with your VPS/Hostinger IP
  ENDPOINTS: {
    // Knowledge Base & Files
    FILES: {
      GET_ALL: '/files',               // GET: List files with pagination
      UPLOAD: '/files/upload',         // POST: Multi-part form data
      GET_BY_ID: (id: string) => `/files/${id}`,
      DELETE: (id: string) => `/files/${id}`,
      INDEX_STATUS: '/files/status'    // GET: Polling for indexing progress
    },

    // Collections & RAG Context
    COLLECTIONS: {
      LIST: '/collections',            // GET: Summary of all collections
      STATS: '/collections/stats'      // GET: Counts and diversity metrics
    },

    // Analytics & System
    SYSTEM: {
      STORAGE: '/system/storage',      // GET: Disk usage (84.2 GB / 250 GB)
      AI_TIPS: '/system/tips',         // GET: Dynamic AI suggestion for the UI
      HEALTH: '/health'                // GET: VPS/ChromaDB health check
    },

    // User & Session
    USER: {
      PROFILE: '/user/profile',        // GET: Fetch Julian Rossi's profile
      SETTINGS: '/user/settings'       // POST: Update UI preferences
    }
  }
};
