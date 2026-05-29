// Import and initialize Vercel Speed Insights
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Speed Insights with default configuration
// This will automatically track Web Vitals and other performance metrics
injectSpeedInsights({
  debug: false, // Set to true for development debugging
});
