import { base44 } from '@/api/base44Client';

export const trackEvent = async (eventType, page, metadata = {}) => {
  try {
    await base44.entities.SiteAnalytics.create({
      eventType,
      page,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
      metadata,
    });
  } catch (e) {
    // Silently fail - don't break user experience
    console.debug('Analytics tracking skipped');
  }
};

export const trackPageView = (page) => trackEvent('page_view', page);
export const trackCtaClick = (page, target) => trackEvent('cta_click', page, { target });
export const trackProjectView = (slug) => trackEvent('project_view', '/systems/' + slug, { slug });