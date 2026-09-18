export type AnalyticsEventName = 'lead_form_success' | 'phone_click' | 'whatsapp_click';

type AnalyticsParams = {
 cta_location?: string;
 source?: string;
 service_context?: string;
 page_path?: string;
 page_title?: string;
 [key: string]: string | number | boolean | undefined;
};

declare global {
 interface Window {
 dataLayer?: Record<string, unknown>[];
 }
}

export function trackEvent(event: AnalyticsEventName, params: AnalyticsParams = {}) {
 if (typeof window === 'undefined') return;

 try {
 window.dataLayer = window.dataLayer || [];
 window.dataLayer.push({
 event,
 page_path: params.page_path || window.location.pathname,
 page_title: params.page_title || document.title,...params,
 });
 } catch {
 // Analytics must never block calls, WhatsApp clicks, or form submissions.
 }
}

export function trackPhoneClick(params: AnalyticsParams = {}) {
 trackEvent('phone_click', params);
}

export function trackWhatsappClick(params: AnalyticsParams = {}) {
 trackEvent('whatsapp_click', params);
}
