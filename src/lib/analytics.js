import { base44 } from '@/api/base44Client';

// Allowed event types for analytics
const ALLOWED_EVENTS = ['page_view', 'project_view', 'contact_start', 'contact_submit', 'outbound_click'];

// Sanitize and validate page URL
const validatePage = (page) => {
  if (typeof page !== 'string' || page.length === 0 || page.length > 256) return null;
  try {
    // Only allow relative paths
    if (page.startsWith('/')) return page;
    return null;
  } catch {
    return null;
  }
};

// Sanitize metadata to prevent injection
const sanitizeMetadata = (metadata = {}) => {
  const safe = {};
  if (metadata.target && typeof metadata.target === 'string' && metadata.target.length < 128) {
    safe.target = metadata.target;
  }
  return safe;
};

export const trackEvent = async (eventType, page, metadata = {}) => {
  // Validate event type
  if (!ALLOWED_EVENTS.includes(eventType)) {
    console.debug('Invalid analytics event type', eventType);
    return;
  }

  // Validate page
  const validPage = validatePage(page);
  if (!validPage) {
    console.debug('Invalid analytics page', page);
    return;
  }

  try {
    await base44.entities.SiteAnalytics.create({
      eventType,
      page: validPage,
      referrer: document.referrer || null,
      timestamp: new Date().toISOString(),
      metadata: sanitizeMetadata(metadata),
    });
  } catch (e) {
    // Silently fail - don't break user experience
    console.debug('Analytics tracking failed silently');
  }
};

export const trackPageView = (page) => trackEvent('page_view', page);
export const trackCtaClick = (page, target) => trackEvent('outbound_click', page, { target });
export const trackProjectView = (slug) => trackEvent('project_view', `/systems/${slug}`);